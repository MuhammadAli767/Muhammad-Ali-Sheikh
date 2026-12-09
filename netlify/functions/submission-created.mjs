import { connectLambda, getStore } from '@netlify/blobs';
import nodemailer from 'nodemailer';

const sender = 'muhammadalisheikh767@gmail.com';
const portfolioSources = new Set([
  'https://muhammad-ali-sheikh-portfolio.netlify.app',
  'https://muhammadali767.github.io/Muhammad-Ali-Sheikh/',
]);
const singleEmail = /^[a-z\d.!#$%&'*+/=?^_`{|}~-]+@[a-z\d](?:[a-z\d.-]*[a-z\d])?\.[a-z\d]{2,63}$/i;
const noContent = { statusCode: 204 };

// Netlify invokes this event function after a form submission is verified.
export async function handler(event) {
  const { payload } = JSON.parse(event.body);
  const recipient = payload?.data?.email?.trim();
  if (payload?.form_name !== 'portfolio-contact' || !portfolioSources.has(payload.data?.source) ||
      !/^[a-z\d-]{16,64}$/i.test(payload.id) || !recipient || recipient.length > 254 || !singleEmail.test(recipient)) {
    return noContent;
  }

  const password = process.env.CONTACT_GMAIL_APP_PASSWORD?.replace(/\s/g, '');
  if (!password) {
    console.warn('Contact confirmation sender is not configured.');
    return noContent;
  }
  if (!/^[a-z0-9]{16}$/i.test(password)) {
    console.warn('The Gmail App Password is not in the expected 16-character format.');
    return noContent;
  }

  connectLambda(event);
  const confirmations = getStore('portfolio-contact-confirmations');
  const { modified } = await confirmations.set(payload.id, 'sending', { onlyIfNew: true });
  if (!modified) return noContent;

  const transport = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: { user: sender, pass: password },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 8000,
  });

  try {
    await transport.sendMail({
      from: { name: 'Muhammad Ali Sheikh', address: sender },
      to: { address: recipient },
      subject: 'I received your portfolio message',
      text: 'Thank you for reaching out through my portfolio. I received your message and will get back to you as soon as I can.\n\nMuhammad Ali Sheikh',
      headers: { 'Auto-Submitted': 'auto-replied', 'X-Auto-Response-Suppress': 'All' },
    });
  } catch (error) {
    // Release the claim only when SMTP explicitly refused the message.
    if (error?.responseCode >= 400 || error?.code === 'EAUTH' || error?.code === 'EENVELOPE') {
      await confirmations.delete(payload.id);
    }
    const code = typeof error?.code === 'string' && /^[A-Z_]{2,32}$/.test(error.code) ? error.code : 'UNKNOWN';
    const smtpStatus = Number.isInteger(error?.responseCode) ? error.responseCode : null;
    console.error('Gmail could not confirm acceptance of a portfolio reply.', { code, smtpStatus });
    return { statusCode: 502 };
  }

  await confirmations.set(payload.id, 'accepted');
  return noContent;
}
