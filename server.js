require('dotenv').config();

const express = require('express');
const fs = require('fs');
const path = require('path');
const nodemailer = require('nodemailer');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const GMAIL_USER = (process.env.GMAIL_USER || 'rk1144900@gmail.com').trim();
const GMAIL_APP_PASSWORD = (process.env.GMAIL_APP_PASSWORD || '').replace(/\s+/g, '');
const MESSAGES_FILE = path.join(__dirname, 'messages.json');

app.use(express.json({ limit: '64kb' }));
app.use(express.static(__dirname));

function isMailConfigured() {
  return (
    Boolean(GMAIL_USER) &&
    Boolean(GMAIL_APP_PASSWORD) &&
    GMAIL_APP_PASSWORD !== 'your_16_char_gmail_app_password_here'
  );
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[ch]));
}

function saveLocalMessage(entry) {
  let list = [];
  try {
    if (fs.existsSync(MESSAGES_FILE)) {
      list = JSON.parse(fs.readFileSync(MESSAGES_FILE, 'utf8'));
      if (!Array.isArray(list)) list = [];
    }
  } catch {
    list = [];
  }
  list.push(entry);
  fs.writeFileSync(MESSAGES_FILE, JSON.stringify(list, null, 2), 'utf8');
}

app.get('/api/mail-status', (_req, res) => {
  res.json({
    configured: isMailConfigured(),
    recipient: GMAIL_USER,
  });
});

app.post('/api/contact', async (req, res) => {
  const name = String(req.body?.name || '').trim();
  const email = String(req.body?.email || '').trim();
  const subjectInput = String(req.body?.subject || '').trim();
  const message = String(req.body?.message || '').trim();

  if (!name || !email || !message) {
    return res.status(400).json({
      ok: false,
      message: 'Please provide your name, email, and message.',
    });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      ok: false,
      message: 'Please enter a valid email address.',
    });
  }

  if (name.length > 120 || subjectInput.length > 200 || message.length > 4000) {
    return res.status(400).json({
      ok: false,
      message: 'Input exceeds maximum allowed length.',
    });
  }

  const subject = subjectInput || `Portfolio Message from ${name}`;
  const timestamp = new Date().toISOString();

  saveLocalMessage({ timestamp, name, email, subject, message });

  if (!isMailConfigured()) {
    return res.status(503).json({
      ok: false,
      needsConfig: true,
      message: `Saved locally, but Gmail SMTP is not configured yet. Add GMAIL_APP_PASSWORD in .env to email ${GMAIL_USER} automatically.`,
    });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: GMAIL_USER,
        pass: GMAIL_APP_PASSWORD,
      },
    });

    await transporter.sendMail({
      from: `"Portfolio Contact" <${GMAIL_USER}>`,
      to: GMAIL_USER,
      replyTo: `"${name.replace(/"/g, '')}" <${email}>`,
      subject: `[Portfolio] ${subject}`,
      text: `New message from your portfolio:\n\nName: ${name}\nEmail: ${email}\nTime: ${timestamp}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111318;">
          <h2 style="margin: 0 0 12px;">New Portfolio Message</h2>
          <p style="margin: 4px 0;"><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p style="margin: 4px 0;"><strong>Reply-To Email:</strong> ${escapeHtml(email)}</p>
          <p style="margin: 4px 0;"><strong>Subject:</strong> ${escapeHtml(subject)}</p>
          <hr style="border: none; border-top: 1px solid #d8d5ca; margin: 16px 0;" />
          <p style="white-space: pre-wrap; margin: 0;">${escapeHtml(message)}</p>
        </div>
      `,
    });

    return res.json({
      ok: true,
      message: `Email delivered to ${GMAIL_USER}!`,
    });
  } catch (err) {
    console.error('Failed to send contact email:', err.message);
    return res.status(500).json({
      ok: false,
      message: 'Gmail SMTP rejected the login or send attempt. Check GMAIL_APP_PASSWORD in .env.',
    });
  }
});

app.listen(PORT, '127.0.0.1', () => {
  console.log(`Portfolio & Mail server running at http://127.0.0.1:${PORT}`);
  console.log(`Gmail target: ${GMAIL_USER} | SMTP configured: ${isMailConfigured()}`);
});
