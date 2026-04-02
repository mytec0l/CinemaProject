const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USERNAME,
        pass: process.env.EMAIL_PASS,
    },
});

const sendVerificationEmail = async (email, firstName, token) => {
    const verificationUrl = `http://localhost:5000/api/auth/verify/${token}`;

    const mailOptions = {
        from: `"CinemaBook" <${process.env.EMAIL_USERNAME}>`,
        to: email,
        subject: 'Підтвердження реєстрації — CinemaBook',
        html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2>Вітаємо, ${firstName}!</h2>
        <p>Дякуємо за реєстрацію на <strong>CinemaBook</strong>.</p>
        <p>Натисніть кнопку нижче, щоб підтвердити вашу електронну адресу:</p>
        <a href="${verificationUrl}"
           style="display: inline-block; padding: 12px 24px; background-color: #e94560;
                  color: white; text-decoration: none; border-radius: 6px; margin: 16px 0;">
          Підтвердити email
        </a>
        <p style="color: #666; font-size: 14px;">
          Якщо ви не реєструвались — просто проігноруйте цей лист.
        </p>
      </div>
    `,
    };

    await transporter.sendMail(mailOptions);
};

module.exports = { sendVerificationEmail };