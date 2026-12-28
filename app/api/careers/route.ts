import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MAX_RESUME_BYTES = 10 * 1024 * 1024; // 10 MB
const ALLOWED_EXTENSIONS = new Set(['.pdf', '.doc', '.docx']);
const DEFAULT_RECIPIENTS = [
  'hr@theimpulsedigital.com',
  'tushar@theimpulsedigital.com',
];

const POSITION_LABELS: Record<string, string> = {
  'account-manager': 'Account Manager',
  'digital-marketing-manager': 'Digital Marketing Manager',
  'hr-executive': 'HR Executive',
  'social-media-intern': 'Social Media Intern',
  'seo-executive': 'SEO Executive',
  'general-application': 'General Application',
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getFileExtension(filename: string): string {
  const dotIndex = filename.lastIndexOf('.');
  if (dotIndex === -1) return '';
  return filename.slice(dotIndex).toLowerCase();
}

function sanitizeFilename(filename: string): string {
  return filename.replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 120) || 'resume.pdf';
}

function isValidEmail(email: string): boolean {
  return /^[^\s@<>",;()]+@[^\s@<>",;()]+\.[^\s@<>",;()]+$/.test(email);
}

function sanitizeHeaderText(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();

    // Honeypot check to quietly drop automated bot submissions
    const honeypot = String(formData.get('website') ?? '').trim();
    if (honeypot) {
      return NextResponse.json({
        success: true,
        message: 'Application submitted successfully.',
      });
    }

    const name = String(formData.get('name') ?? '').trim();
    const email = String(formData.get('email') ?? '').trim();
    const phone = String(formData.get('phone') ?? '').trim();
    const positionRaw = String(formData.get('position') ?? '').trim();
    const message = String(formData.get('message') ?? '').trim();
    const sourcePath = String(formData.get('sourcePath') ?? '/careers/').trim();
    const resumeEntry = formData.get('resume');

    if (!name || !email || !phone || !positionRaw) {
      return NextResponse.json(
        { error: 'Please fill in all required fields.' },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    if (!(resumeEntry instanceof File) || resumeEntry.size === 0) {
      return NextResponse.json(
        { error: 'Please attach your resume (PDF, DOC, or DOCX).' },
        { status: 400 }
      );
    }

    const ext = getFileExtension(resumeEntry.name);
    if (!ALLOWED_EXTENSIONS.has(ext)) {
      return NextResponse.json(
        { error: 'Unsupported file format. Please upload a PDF, DOC, or DOCX resume.' },
        { status: 400 }
      );
    }

    if (resumeEntry.size > MAX_RESUME_BYTES) {
      return NextResponse.json(
        { error: 'Resume file size must be 10 MB or less.' },
        { status: 400 }
      );
    }

    const smtpHost = process.env.SMTP_HOST?.trim();
    const smtpPort = Number.parseInt(process.env.SMTP_PORT || '465', 10);
    const smtpUser = process.env.SMTP_USER?.trim();
    const smtpPass = process.env.SMTP_PASS?.trim();
    const smtpSecureEnv = process.env.SMTP_SECURE?.trim().toLowerCase();
    // Port 587 uses STARTTLS (secure: false); implicit TLS (secure: true) is for port 465.
    const smtpSecure =
      smtpPort === 587
        ? false
        : smtpSecureEnv === 'true'
          ? true
          : smtpSecureEnv === 'false'
            ? false
            : smtpPort === 465;

    if (!smtpHost || !smtpUser || !smtpPass || Number.isNaN(smtpPort)) {
      console.error(
        'Careers SMTP configuration is incomplete. Required: SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS.'
      );
      return NextResponse.json(
        {
          error:
            'The application email service is not configured yet. Please email your resume directly to hr@theimpulsedigital.com.',
        },
        { status: 503 }
      );
    }

    const recipients = (process.env.CAREERS_TO_EMAILS || '')
      .split(',')
      .map((addr) => addr.trim())
      .filter(Boolean);
    const toList = recipients.length > 0 ? recipients : DEFAULT_RECIPIENTS;

    const fromAddress =
      process.env.SMTP_FROM?.trim() || `"Impulse Digital Careers" <${smtpUser}>`;

    const positionLabel = POSITION_LABELS[positionRaw] || positionRaw;
    const submittedAt =
      new Date().toLocaleString('en-IN', {
        timeZone: 'Asia/Kolkata',
        dateStyle: 'medium',
        timeStyle: 'short',
      }) + ' (IST)';

    const resumeBuffer = Buffer.from(await resumeEntry.arrayBuffer());
    const safeFilename = sanitizeFilename(resumeEntry.name);

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      requireTLS: !smtpSecure && smtpPort === 587,
      disableFileAccess: true,
      disableUrlAccess: true,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8" />
        <title>New Career Application</title>
      </head>
      <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f9fafb; margin: 0; padding: 20px; color: #111827;">
        <table align="center" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 620px; background-color: #ffffff; border-radius: 12px; overflow: hidden; border: 1px solid #e5e7eb;">
          <tr>
            <td style="background: linear-gradient(135deg, #543d98 0%, #8a5cf6 100%); padding: 24px; text-align: center;">
              <h1 style="color: #ffffff; margin: 0; font-size: 20px; font-weight: 700;">New Career Application</h1>
              <p style="color: rgba(255, 255, 255, 0.88); margin: 6px 0 0 0; font-size: 13px;">${escapeHtml(positionLabel)}</p>
            </td>
          </tr>
          <tr>
            <td style="padding: 24px;">
              <table width="100%" cellpadding="8" cellspacing="0" style="font-size: 14px; color: #374151; border-collapse: collapse;">
                <tr style="border-bottom: 1px solid #f3f4f6;">
                  <td width="34%" style="font-weight: 600; color: #111827;">Candidate Name</td>
                  <td>${escapeHtml(name)}</td>
                </tr>
                <tr style="border-bottom: 1px solid #f3f4f6;">
                  <td style="font-weight: 600; color: #111827;">Email</td>
                  <td><a href="mailto:${escapeHtml(email)}" style="color: #543d98; text-decoration: none;">${escapeHtml(email)}</a></td>
                </tr>
                <tr style="border-bottom: 1px solid #f3f4f6;">
                  <td style="font-weight: 600; color: #111827;">Phone Number</td>
                  <td><a href="tel:${escapeHtml(phone)}" style="color: #543d98; text-decoration: none;">${escapeHtml(phone)}</a></td>
                </tr>
                <tr style="border-bottom: 1px solid #f3f4f6;">
                  <td style="font-weight: 600; color: #111827;">Position Applied</td>
                  <td>${escapeHtml(positionLabel)}</td>
                </tr>
                <tr style="border-bottom: 1px solid #f3f4f6;">
                  <td style="font-weight: 600; color: #111827;">Resume Attached</td>
                  <td>${escapeHtml(safeFilename)} (${(resumeEntry.size / 1024).toFixed(1)} KB)</td>
                </tr>
                <tr style="border-bottom: 1px solid #f3f4f6;">
                  <td style="font-weight: 600; color: #111827;">Page Source</td>
                  <td>${escapeHtml(sourcePath)}</td>
                </tr>
                <tr>
                  <td style="font-weight: 600; color: #111827;">Submitted At</td>
                  <td>${escapeHtml(submittedAt)}</td>
                </tr>
              </table>
              ${
                message
                  ? `
              <div style="margin-top: 20px;">
                <h2 style="font-size: 14px; font-weight: 600; margin: 0 0 8px 0; color: #111827;">Candidate Note / Message</h2>
                <div style="font-size: 14px; line-height: 1.6; color: #374151; background-color: #f9fafb; padding: 14px; border-radius: 8px; border: 1px solid #e5e7eb; white-space: pre-wrap;">${escapeHtml(message)}</div>
              </div>
              `
                  : ''
              }
            </td>
          </tr>
          <tr>
            <td style="background-color: #f3f4f6; padding: 14px; text-align: center; font-size: 12px; color: #6b7280; border-top: 1px solid #e5e7eb;">
              Submitted via Impulse Digital Careers Form. Reply directly to this email to reach the candidate.
            </td>
          </tr>
        </table>
      </body>
      </html>
    `;

    const textContent = [
      `New Career Application - ${positionLabel}`,
      '',
      `Candidate Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Position: ${positionLabel}`,
      `Resume: ${safeFilename}`,
      `Source Page: ${sourcePath}`,
      `Submitted At: ${submittedAt}`,
      message ? `\nMessage:\n${message}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const safeHeaderName = sanitizeHeaderText(name);
    const safeHeaderPosition = sanitizeHeaderText(positionLabel);

    await transporter.sendMail({
      from: fromAddress,
      to: toList,
      replyTo: { name: safeHeaderName, address: email },
      subject: `New Career Application: ${safeHeaderPosition} — ${safeHeaderName}`,
      text: textContent,
      html: htmlContent,
      attachments: [
        {
          filename: safeFilename,
          content: resumeBuffer,
          contentType: resumeEntry.type || undefined,
        },
      ],
    });

    return NextResponse.json({
      success: true,
      message: 'Thank you! Your application has been sent to our HR team.',
    });
  } catch (error: unknown) {
    console.error('Error submitting careers application:', error);
    return NextResponse.json(
      {
        error:
          'We could not send your application right now. Please try again or email your resume directly to hr@theimpulsedigital.com.',
      },
      { status: 500 }
    );
  }
}
