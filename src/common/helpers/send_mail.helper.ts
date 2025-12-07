import * as nodemailer from 'nodemailer';

export const sendMail = async (mailOptions: nodemailer.SendMailOptions) => {
  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: {
      user: process.env.EMAIL_USER, 
      pass: process.env.EMAIL_PASSWORD, 
    },
  });

  await transporter.sendMail(mailOptions);
};
