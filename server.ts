import 'dotenv/config';
import express, {type Request, type Response} from 'express';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = __dirname.endsWith('dist-server') ? path.resolve(__dirname, '..') : __dirname;

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const DATA_DIR = path.join(projectRoot, 'data');
const INQUIRIES_FILE = path.join(DATA_DIR, 'inquiries.json');

const ALLOWED_LOAN_TYPES = new Set([
  'Home Loan',
  'Personal Loan',
  'Business or MSME Loan',
  'Loan Against Property',
  'Vehicle Loan',
  'Gold Loan',
  'General Guidance',
]);

interface InquiryRecord {
  referenceId: string;
  name: string;
  phone: string;
  email: string;
  loanType: string;
  city: string;
  message: string;
  consent: boolean;
  receivedAt: string;
  forwarded: boolean;
}

function normalizePhone(raw: string): string {
  return raw.replace(/[\s\-()]/g, '');
}

function isValidIndianPhone(raw: string): boolean {
  const cleaned = normalizePhone(raw);
  return /^(\+91|91|0)?[6-9]\d{9}$/.test(cleaned);
}

function isValidEmail(raw: string): boolean {
  if (!raw) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(raw);
}

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\s+/g, ' ').trim().slice(0, maxLen);
}

function appendInquiry(record: InquiryRecord): void {
  fs.mkdirSync(DATA_DIR, {recursive: true});
  let existing: InquiryRecord[] = [];
  if (fs.existsSync(INQUIRIES_FILE)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(INQUIRIES_FILE, 'utf-8'));
      if (Array.isArray(parsed)) {
        existing = parsed;
      }
    } catch {
      existing = [];
    }
  }
  existing.unshift(record);
  const tmpFile = `${INQUIRIES_FILE}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(existing.slice(0, 500), null, 2), 'utf-8');
  fs.renameSync(tmpFile, INQUIRIES_FILE);
}

function buildReferenceId(): string {
  const year = new Date().getFullYear();
  const token = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `LEI-${year}-${token}`;
}

async function forwardToWebhook(record: InquiryRecord): Promise<boolean> {
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
  if (!webhookUrl) return false;

  try {
    const parsedUrl = new URL(webhookUrl);
    if (parsedUrl.protocol !== 'https:' && parsedUrl.protocol !== 'http:') {
      return false;
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6000);
    const response = await fetch(parsedUrl.toString(), {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({
        recipient: process.env.CONTACT_RECIPIENT_EMAIL || 'loanexpertindiaa@gmail.com',
        source: 'loanexpertindia.com',
        ...record,
      }),
      signal: controller.signal,
    });
    clearTimeout(timer);
    return response.ok;
  } catch {
    return false;
  }
}

async function createApp(): Promise<void> {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({limit: '32kb'}));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      ok: true,
      webhookConfigured: Boolean(process.env.CONTACT_WEBHOOK_URL?.trim()),
    });
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    const body = req.body ?? {};
    const name = sanitizeText(body.name, 100);
    const phone = sanitizeText(body.phone, 20);
    const email = sanitizeText(body.email, 120);
    const loanType = sanitizeText(body.loanType, 60);
    const city = sanitizeText(body.city, 80);
    const message = sanitizeText(body.message, 1500);
    const consent = body.consent === true;

    const fieldErrors: Record<string, string> = {};

    if (name.length < 2) {
      fieldErrors.name = 'Please enter your full name.';
    }
    if (!isValidIndianPhone(phone)) {
      fieldErrors.phone = 'Please enter a valid 10-digit Indian mobile number.';
    }
    if (!isValidEmail(email)) {
      fieldErrors.email = 'Please enter a valid email address or leave it blank.';
    }
    if (!ALLOWED_LOAN_TYPES.has(loanType)) {
      fieldErrors.loanType = 'Please choose a loan category.';
    }
    if (message.length < 10) {
      fieldErrors.message = 'Please share a brief note (at least 10 characters) about your requirement.';
    }
    if (!consent) {
      fieldErrors.consent = 'Please confirm that you have read the Privacy Policy and understand we are a consultancy, not a lender.';
    }

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({
        ok: false,
        error: 'Please review the highlighted fields and try again.',
        fieldErrors,
      });
      return;
    }

    const record: InquiryRecord = {
      referenceId: buildReferenceId(),
      name,
      phone: normalizePhone(phone),
      email,
      loanType,
      city: city || 'Greater Noida',
      message,
      consent,
      receivedAt: new Date().toISOString(),
      forwarded: false,
    };

    try {
      record.forwarded = await forwardToWebhook(record);
      appendInquiry(record);
    } catch {
      res.status(500).json({
        ok: false,
        error: 'We could not record your inquiry right now. Please call +91 97189 51505 or message us on WhatsApp.',
      });
      return;
    }

    res.status(201).json({
      ok: true,
      referenceId: record.referenceId,
      receivedAt: record.receivedAt,
      forwarded: record.forwarded,
      deliveryNote: record.forwarded
        ? 'Your inquiry has been logged and forwarded to the consultancy team.'
        : 'Your inquiry has been logged with a reference ID. For immediate follow-up, you may also call +91 97189 51505 or send your reference ID on WhatsApp.',
    });
  });

  if (IS_PROD) {
    const distDir = path.join(projectRoot, 'dist');
    app.use(express.static(distDir));
    app.get(/^(?!\/api\/).*/, (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const {createServer: createViteServer} = await import('vite');
    app.use(express.static(path.join(projectRoot, 'public')));
    const vite = await createViteServer({
      root: projectRoot,
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
    app.use(/^(?!\/api\/).*/, async (req: Request, res: Response, next) => {
      try {
        const indexPath = path.join(projectRoot, 'index.html');
        let html = fs.readFileSync(indexPath, 'utf-8');
        html = await vite.transformIndexHtml(req.originalUrl, html);
        res.status(200).set({'Content-Type': 'text/html'}).end(html);
      } catch (err) {
        next(err);
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Loan Experts India server running on http://localhost:${PORT}`);
  });
}

createApp();
