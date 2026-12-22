const nodemailer = require('nodemailer');

const hasValidSmtp = Boolean(
  process.env.SMTP_USER &&
  process.env.SMTP_PASS &&
  !process.env.SMTP_USER.includes('email_nhom_cua_ban') &&
  !process.env.SMTP_PASS.includes('xxxx')
);

const transporter = hasValidSmtp
  ? nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    })
  : null;

async function verifySmtpConnection() {
  if (!transporter) {
    console.warn('[SMTP] Chưa điền App Password Gmail — mã OTP sẽ in trực tiếp ra Terminal.');
    return;
  }
  try {
    await transporter.verify();
    console.log(`[SMTP] Kết nối Gmail thành công (${process.env.SMTP_USER})`);
  } catch (error) {
    console.error('[SMTP] Lỗi xác thực Gmail:', error.message);
  }
}

async function sendOtpEmail(toEmail, otpCode, purpose) {
  if (!transporter) {
    console.log('\n========================================');
    console.log(`[OTP TERMINAL] Email: ${toEmail} | Mục đích: ${purpose}`);
    console.log(`[OTP TERMINAL] MÃ XÁC NHẬN: ${otpCode}`);
    console.log('========================================\n');
    return;
  }

  const isRegister = purpose === 'REGISTER';
  const subject = isRegister
    ? '[SMART FOOD] Mã xác nhận đăng ký tài khoản'
    : '[SMART FOOD] Mã xác nhận đặt lại mật khẩu';

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 480px; margin: auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
      <h2 style="color: #e11d48;">SMART FOOD - Hệ thống đặt món ăn</h2>
      <p>Mã xác nhận (OTP) của bạn cho yêu cầu <b>${isRegister ? 'đăng ký tài khoản' : 'đặt lại mật khẩu'}</b> là:</p>
      <div style="font-size: 28px; font-weight: bold; letter-spacing: 6px; text-align: center; padding: 14px; background: #f8fafc; border-radius: 8px; color: #0f172a;">
        ${otpCode}
      </div>
      <p style="color: #64748b; font-size: 13px; margin-top: 16px;">
        Mã có hiệu lực trong <b>5 phút</b>. Tuyệt đối không chia sẻ mã này cho người khác.
      </p>
    </div>
  `;

  await transporter.sendMail({
    from: `"SMART FOOD POS" <${process.env.SMTP_USER}>`,
    to: toEmail,
    subject,
    html,
  });
}

module.exports = { sendOtpEmail, verifySmtpConnection };