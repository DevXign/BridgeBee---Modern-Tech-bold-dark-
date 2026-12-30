import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import multer from 'multer';
import { env } from '../config/env';

const ALLOWED_EXT = new Set(['.pdf', '.docx']);
const ALLOWED_MIME = new Set([
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
]);

export function ensureUploadDir(): void {
  fs.mkdirSync(env.uploadDir, { recursive: true });
}

// Store in memory first so we can verify magic bytes before persisting outside public webroot
export const resumeUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: env.maxResumeBytes, files: 1 },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (!ALLOWED_EXT.has(ext) || !ALLOWED_MIME.has(file.mimetype)) {
      cb(new Error('Only PDF or DOCX resume files are allowed.'));
      return;
    }
    cb(null, true);
  },
});

function isPdfBuffer(buf: Buffer): boolean {
  return buf.length >= 5 && buf.subarray(0, 5).toString('ascii') === '%PDF-';
}

function isDocxBuffer(buf: Buffer): boolean {
  // DOCX is a ZIP container starting with PK\x03\x04 and containing [Content_Types].xml & word/
  if (buf.length < 30) return false;
  const isZip = buf[0] === 0x50 && buf[1] === 0x4b && buf[2] === 0x03 && buf[3] === 0x04;
  if (!isZip) return false;
  const preview = buf.subarray(0, Math.min(buf.length, 64 * 1024)).toString('latin1');
  return preview.includes('[Content_Types].xml') || preview.includes('word/');
}

function sanitizeOriginalName(name: string): string {
  const base = path.basename(name).replace(/[^\w.\- ()]/g, '_');
  return base.slice(0, 120) || 'resume.pdf';
}

export async function saveValidatedResume(file: Express.Multer.File) {
  const ext = path.extname(file.originalname).toLowerCase();
  const validPdf = ext === '.pdf' && isPdfBuffer(file.buffer);
  const validDocx = ext === '.docx' && isDocxBuffer(file.buffer);

  if (!validPdf && !validDocx) {
    throw new Error('File content does not match a valid PDF or DOCX document.');
  }

  ensureUploadDir();
  const storedName = `${Date.now()}-${crypto.randomUUID()}${ext}`;
  const fullPath = path.join(env.uploadDir, storedName);
  await fs.promises.writeFile(fullPath, file.buffer, { mode: 0o600 });

  return {
    storedName,
    originalName: sanitizeOriginalName(file.originalname),
    mimeType: validPdf
      ? 'application/pdf'
      : 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    sizeBytes: file.size,
  };
}

export function resolveSafeResumePath(storedName: string): string | null {
  if (!/^[\w-]+\.(pdf|docx)$/.test(storedName)) return null;
  const resolved = path.resolve(env.uploadDir, storedName);
  if (!resolved.startsWith(path.resolve(env.uploadDir) + path.sep)) return null;
  return resolved;
}
