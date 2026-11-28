import nodemailer from 'nodemailer';

export const createEmailTransporter = () => {
  if (process.env.SMTP_USER && process.env.SMTP_PASS) {
    return nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: Number(process.env.SMTP_PORT) || 587,
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  }

  // Graceful simulated transport when SMTP is not configured
  return {
    sendMail: async (mailOptions) => {
      console.log('----------------------------------------------------');
      console.log('[Email Simulation] An automated email would be sent:');
      console.log(`  To: ${mailOptions.to}`);
      console.log(`  Subject: ${mailOptions.subject}`);
      console.log(`  Preview: ${mailOptions.text || 'HTML Content'}`);
      console.log('----------------------------------------------------');
      return { messageId: `mock-${Date.now()}` };
    }
  };
};
