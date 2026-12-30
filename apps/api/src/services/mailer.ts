import nodemailer from 'nodemailer';
import { env } from '../config/env';

let cachedTransporter: nodemailer.Transporter | null = null;

function getTransporter(): nodemailer.Transporter | null {
  if (!env.smtp.host || !env.smtp.user || !env.smtp.pass) {
    return null;
  }
  if (!cachedTransporter) {
    cachedTransporter = nodemailer.createTransport({
      host: env.smtp.host,
      port: env.smtp.port,
      secure: env.smtp.secure,
      auth: {
        user: env.smtp.user,
        pass: env.smtp.pass,
      },
    });
  }
  return cachedTransporter;
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function sendLeadAlert(subject: string, lines: Record<string, string | undefined>) {
  const cleanEntries = Object.entries(lines).filter(
    ([, val]) => val !== undefined && val !== '',
  ) as [string, string][];

  const text = cleanEntries.map(([k, v]) => `${k}: ${v}`).join('\n');
  const html = `
    <div style="font-family:Inter,Arial,sans-serif;background:#0b0b14;color:#f1f5f9;padding:24px;border-radius:12px;">
      <h2 style="margin:0 0 12px;color:#22d3ee;">${escapeHtml(subject)}</h2>
      <table style="border-collapse:collapse;width:100%;max-width:600px;">
        ${cleanEntries
          .map(
            ([k, v]) =>
              `<tr><td style="padding:6px 12px 6px 0;color:#94a3b8;font-size:13px;vertical-align:top;">${escapeHtml(k)}</td><td style="padding:6px 0;color:#f8fafc;font-size:13px;">${escapeHtml(v)}</td></tr>`,
          )
          .join('')}
      </table>
      <p style="margin-top:16px;font-size:12px;color:#64748b;">Sent from BridgeBee platform. View full details in the Admin dashboard.</p>
    </div>
  `;

  const transporter = getTransporter();
  if (!transporter) {
    console.log(`[mailer:stub] ${subject}\n${text}`);
    return;
  }

  try {
    await transporter.sendMail({
      from: env.smtp.from,
      to: env.smtp.alertTo,
      subject,
      text,
      html,
    });
  } catch (err) {
    console.error('[mailer] Failed to send alert email:', (err as Error).message);
  }
}
