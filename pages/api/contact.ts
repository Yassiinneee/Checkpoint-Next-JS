// pages/api/contact.ts
// Next.js API Route — server-side handler for contact form
import type { NextApiRequest, NextApiResponse } from 'next';

interface ContactBody {
  name: string;
  email: string;
  message: string;
}

interface ApiResponse {
  success: boolean;
  message: string;
}

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<ApiResponse>
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  const { name, email, message } = req.body as ContactBody;

  // Validate
  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return res.status(400).json({ success: false, message: 'All fields are required.' });
  }

  const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRx.test(email)) {
    return res.status(400).json({ success: false, message: 'Invalid email address.' });
  }

  // Here you would integrate with:
  // - Nodemailer (SMTP)
  // - Resend / SendGrid API
  // - A Zapier webhook
  console.log('Contact form submission:', { name, email, message });

  return res.status(200).json({ success: true, message: 'Message received!' });
}
