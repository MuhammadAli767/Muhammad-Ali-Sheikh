import { connectLambda, getStore } from '@netlify/blobs';
import nodemailer from 'nodemailer';

const sender = 'muhammadalisheikh767@gmail.com';
const portfolioSources = new Set([
  'https://muhammad-ali-sheikh-portfolio.netlify.app',
  'https://muhammadali767.github.io/Muhammad-Ali-Sheikh/',
]);
const singleEmail = /^[a-z\d.!#$%&'*+/=?^_`{|}~-]+@[a-z\d](?:[a-z\d.-]*[a-z\d])?\.[a-z\d]{2,63}$/i;
const noContent = { statusCode: 204 };

const confirmationHeading = 'Thanks for getting in touch.';
const confirmationMessage = 'I received the message you sent through my portfolio. I’ll be in touch by email.';
const followUp = 'If you have anything to add, you can reply directly to this email.';
const confirmationHtml = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Your message to Muhammad Ali Sheikh</title>
  </head>
  <body style="margin:0;background-color:#f8f9fc;color:#172844;font:16px/1.6 Arial,sans-serif;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f8f9fc;">
      <tr>
        <td align="center" style="padding:32px 12px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;background-color:#ffffff;border:1px solid #cbd8e8;border-radius:12px;">
            <tr>
              <td style="padding:18px 24px;background-color:#e7eef8;border-bottom:1px solid #cbd8e8;border-radius:12px 12px 0 0;color:#244778;font-size:15px;font-weight:bold;">
                Muhammad Ali Sheikh
              </td>
            </tr>
            <tr>
              <td style="padding:28px 24px 32px;">
                <h1 style="margin:0 0 12px;font-size:26px;line-height:1.25;color:#172844;">${confirmationHeading}</h1>
                <p style="margin:0 0 12px;">${confirmationMessage}</p>
                <p style="margin:0;color:#415473;">${followUp}</p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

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
      subject: 'Your message to Muhammad Ali Sheikh',
      text: [confirmationHeading, confirmationMessage, followUp, 'Muhammad Ali Sheikh'].join('\n\n'),
      html: confirmationHtml,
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
