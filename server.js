require('dotenv').config();
const path = require('path');
const express = require('express');
const nodemailer = require('nodemailer');
const QUESTIONS = require('./public/questions');

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '1mb' }));
app.use(express.static(path.join(__dirname, 'public')));

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function createTransporter() {
  const host = process.env.SMTP_HOST || 'smtp.gmail.com';
  const port = Number(process.env.SMTP_PORT) || 465;
  const secure = process.env.SMTP_SECURE
    ? process.env.SMTP_SECURE.toLowerCase() === 'true'
    : port === 465;

  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!user || !pass || user === 'your-email@gmail.com' || pass === 'your-gmail-app-password') {
    throw new Error(
      'SMTP credentials are not configured. Please update SMTP_USER and SMTP_PASS in your .env file.'
    );
  }

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass }
  });
}

function buildEmailContent(payload) {
  const {
    ownerName,
    designation,
    email,
    phone,
    answers,
    finalInput,
    submittedAt
  } = payload;

  const formattedDate = new Date(submittedAt || Date.now()).toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short'
  });

  const textLines = [
    'AGRIONA INDUSTRIES · OWNER DISCOVERY FORM SUBMISSION',
    '======================================================',
    `Submitted At: ${formattedDate}`,
    '',
    'RESPONDENT DETAILS',
    '------------------',
    `Owner / Respondent Name: ${ownerName || 'Not provided'}`,
    `Designation: ${designation || 'Not provided'}`,
    `Email: ${email || 'Not provided'}`,
    `Phone / WhatsApp: ${phone || 'Not provided'}`,
    '',
    'STRATEGIC ASSESSMENT ANSWERS',
    '----------------------------'
  ];

  const questionRowsHtml = QUESTIONS.map((q) => {
    const selectedKey = answers[`q${q.id}`];
    const selectedText = selectedKey && q.options[selectedKey]
      ? q.options[selectedKey]
      : 'Not answered';

    textLines.push(
      `Q${q.number} [${q.category}]: ${q.question}`,
      `Answer: ${selectedKey ? `${selectedKey} — ${selectedText}` : 'Not answered'}`,
      ''
    );

    return `
      <tr>
        <td style="padding: 14px 16px; border-bottom: 1px solid #e5e9e2; vertical-align: top;">
          <div style="font-size: 11px; font-weight: 700; letter-spacing: 0.06em; color: #52735f; text-transform: uppercase; margin-bottom: 4px;">
            Question ${escapeHtml(q.number)} &middot; ${escapeHtml(q.category)}
          </div>
          <div style="font-size: 14px; font-weight: 600; color: #16241b; margin-bottom: 8px;">
            ${escapeHtml(q.question)}
          </div>
          <div style="display: inline-block; background: #eef4f0; border: 1px solid #cde0d3; border-radius: 6px; padding: 8px 12px; font-size: 13px; color: #163a24;">
            <strong>${escapeHtml(selectedKey || '-')}</strong> &mdash; ${escapeHtml(selectedText)}
          </div>
        </td>
      </tr>
    `;
  }).join('');

  textLines.push(
    'FINAL BUSINESS INPUT',
    '--------------------',
    '“This website has significantly improved our business because of this”:',
    finalInput || 'Not provided'
  );

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif; background-color: #f4f6f2; padding: 24px; color: #16241b;">
      <div style="max-width: 720px; margin: 0 auto; background: #ffffff; border-radius: 12px; overflow: hidden; border: 1px solid #dfe5dc;">
        <div style="background: #163a24; color: #ffffff; padding: 24px 28px;">
          <div style="font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase; color: #d49b35; font-weight: 700; margin-bottom: 6px;">
            Agriona Industries &middot; Owner Discovery Form
          </div>
          <h1 style="margin: 0; font-size: 22px; font-weight: 700;">Website Vision &amp; Digital Strategy Assessment</h1>
          <p style="margin: 6px 0 0; font-size: 13px; color: #cfe0d5;">Submitted on ${escapeHtml(formattedDate)}</p>
        </div>

        <div style="padding: 24px 28px;">
          <h2 style="margin: 0 0 12px; font-size: 15px; text-transform: uppercase; letter-spacing: 0.05em; color: #52735f;">
            Respondent Details
          </h2>
          <table style="width: 100%; border-collapse: collapse; background: #f8faf7; border: 1px solid #e5e9e2; border-radius: 8px; margin-bottom: 24px;">
            <tr>
              <td style="padding: 10px 14px; font-size: 13px; color: #526358; width: 180px; border-bottom: 1px solid #e5e9e2;">Owner / Respondent Name</td>
              <td style="padding: 10px 14px; font-size: 14px; font-weight: 600; color: #16241b; border-bottom: 1px solid #e5e9e2;">${escapeHtml(ownerName || 'Not provided')}</td>
            </tr>
            <tr>
              <td style="padding: 10px 14px; font-size: 13px; color: #526358; border-bottom: 1px solid #e5e9e2;">Designation</td>
              <td style="padding: 10px 14px; font-size: 14px; color: #16241b; border-bottom: 1px solid #e5e9e2;">${escapeHtml(designation || 'Not provided')}</td>
            </tr>
            <tr>
              <td style="padding: 10px 14px; font-size: 13px; color: #526358; border-bottom: 1px solid #e5e9e2;">Email</td>
              <td style="padding: 10px 14px; font-size: 14px; color: #16241b; border-bottom: 1px solid #e5e9e2;">${escapeHtml(email || 'Not provided')}</td>
            </tr>
            <tr>
              <td style="padding: 10px 14px; font-size: 13px; color: #526358;">Phone / WhatsApp</td>
              <td style="padding: 10px 14px; font-size: 14px; color: #16241b;">${escapeHtml(phone || 'Not provided')}</td>
            </tr>
          </table>

          <h2 style="margin: 0 0 12px; font-size: 15px; text-transform: uppercase; letter-spacing: 0.05em; color: #52735f;">
            Assessment Responses (20 Questions)
          </h2>
          <table style="width: 100%; border-collapse: collapse; border: 1px solid #e5e9e2; border-radius: 8px; margin-bottom: 24px;">
            ${questionRowsHtml}
          </table>

          <h2 style="margin: 0 0 10px; font-size: 15px; text-transform: uppercase; letter-spacing: 0.05em; color: #52735f;">
            Final Business Input
          </h2>
          <div style="background: #fdf9f0; border: 1px solid #eddcb5; border-left: 4px solid #d49b35; border-radius: 8px; padding: 14px 16px;">
            <div style="font-size: 12px; color: #7a5c20; margin-bottom: 6px; font-weight: 600;">
              “This website has significantly improved our business because of this”:
            </div>
            <div style="font-size: 14px; color: #16241b; white-space: pre-wrap;">${escapeHtml(finalInput || 'Not provided')}</div>
          </div>
        </div>
      </div>
    </div>
  `;

  return {
    text: textLines.join('\n'),
    html
  };
}

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.post('/api/submit', async (req, res) => {
  try {
    const {
      ownerName = '',
      designation = '',
      email = '',
      phone = '',
      answers = {},
      finalInput = ''
    } = req.body || {};

    const trimmedName = String(ownerName).trim();
    const trimmedEmail = String(email).trim();

    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      return res.status(400).json({ error: 'Please enter a valid Email address or leave it blank.' });
    }

    const missingQuestions = QUESTIONS.filter((q) => {
      const val = answers[`q${q.id}`];
      return !val || !['A', 'B', 'C', 'D'].includes(val);
    });

    if (missingQuestions.length > 0) {
      return res.status(400).json({
        error: `Please answer all 20 questions. Missing Question ${missingQuestions[0].number}.`,
        missingQuestionId: missingQuestions[0].id
      });
    }

    const transporter = createTransporter();
    const recipient = process.env.RECIPIENT_EMAIL || process.env.SMTP_USER;
    const fromName = process.env.SMTP_FROM_NAME || 'Agriona Discovery Form';
    const fromAddress = process.env.EMAIL_FROM || `"${fromName}" <${process.env.SMTP_USER}>`;

    const { text, html } = buildEmailContent({
      ownerName: trimmedName,
      designation: String(designation).trim(),
      email: trimmedEmail,
      phone: String(phone).trim(),
      answers,
      finalInput: String(finalInput).trim(),
      submittedAt: new Date().toISOString()
    });

    await transporter.sendMail({
      from: fromAddress,
      to: recipient,
      ...(trimmedEmail ? { replyTo: trimmedEmail } : {}),
      subject: trimmedName
        ? `Agriona Discovery Form Submission — ${trimmedName}`
        : 'Agriona Discovery Form Submission',
      text,
      html
    });

    return res.json({
      success: true,
      message: 'Thanks for sharing your requirements, Agriona! Have a great Day'
    });
  } catch (err) {
    console.error('Error submitting discovery form:', err);
    return res.status(500).json({
      error: err.message || 'Failed to send your submission. Please check SMTP configuration and try again.'
    });
  }
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Agriona Discovery Form server running at http://localhost:${PORT}`);
  });
}

module.exports = app;
