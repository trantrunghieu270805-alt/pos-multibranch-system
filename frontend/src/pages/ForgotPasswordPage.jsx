import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { passwordPattern } from '../constants';

function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [countdown, setCountdown] = useState(0);
  const [sendingOtp, setSendingOtp] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (countdown <= 0) return undefined;
    const timer = setInterval(() => setCountdown((c) => c - 1), 1000);
    return () => clearInterval(timer);
  }, [countdown]);

  const handleSendOtp = async () => {
    setError('');
    setNotice('');
    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setError('Vui lòng nhập email gắn với tài khoản của bạn.');
      return;
    }

    setSendingOtp(true);
    try {
      const { data } = await api.post('/auth/send-otp', {
        email: trimmedEmail,
        purpose: 'RESET_PASSWORD',
      });
      setNotice(data.message || 'Đã gửi mã xác nhận 6 số đến email của bạn.');
      setCountdown(60);
    } catch (requestError) {
      setError(requestError.response?.data?.error || 'Không thể gửi mã xác nhận.');
    } finally {
      setSendingOtp(false);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setNotice('');

    if (!passwordPattern.test(newPassword)) {
      setError('Mật khẩu mới cần ít nhất 8 ký tự, gồm chữ hoa, chữ số và ký tự đặc biệt (@$!%*?&).');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('Mật khẩu xác nhận không khớp.');
      return;
    }

    setSubmitting(true);
    try {
      const { data } = await api.post('/auth/reset-password', {
        email: email.trim(),
        otpCode: otpCode.trim(),
        newPassword,
      });
      navigate('/login', {
        replace: true,
        state: { message: data.message || 'Đặt lại mật khẩu thành công. Hãy đăng nhập.' },
      });
    } catch (requestError) {
      setError(requestError.response?.data?.error || 'Không thể đặt lại mật khẩu.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-10">
      <section className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl sm:p-10">
        <p className="text-sm font-bold text-indigo-600">OmniPOS Chain</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">Quên mật khẩu</h1>
        <p className="mt-2 text-sm text-slate-500">
          Nhập email đã đăng ký để nhận mã xác nhận OTP và thiết lập mật khẩu mới.
        </p>

        <form className="mt-7 space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-1.5 text-sm font-medium text-slate-700">
            <label htmlFor="reset-email">Email tài khoản</label>
            <div className="flex gap-2">
              <input
                id="reset-email"
                type="email"
                required
                placeholder="example@gmail.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="flex-1 rounded-xl border border-slate-300 px-3 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
              <button
                type="button"
                onClick={handleSendOtp}
                disabled={sendingOtp || countdown > 0}
                className="rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-50"
              >
                {countdown > 0 ? `Gửi lại (${countdown}s)` : sendingOtp ? 'Đang gửi...' : 'Gửi mã OTP'}
              </button>
            </div>
            {notice && <p className="text-xs text-emerald-700">{notice}</p>}
          </div>

          <label className="block space-y-1.5 text-sm font-medium text-slate-700">
            Mã xác nhận OTP (6 số)
            <input
              required
              maxLength={6}
              inputMode="numeric"
              placeholder="123456"
              value={otpCode}
              onChange={(event) => setOtpCode(event.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
          </label>

          <label className="block space-y-1.5 text-sm font-medium text-slate-700">
            Mật khẩu mới
            <input
              type="password"
              required
              autoComplete="new-password"
              value={newPassword}
              onChange={(event) => setNewPassword(event.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
          </label>

          <label className="block space-y-1.5 text-sm font-medium text-slate-700">
            Xác nhận mật khẩu mới
            <input
              type="password"
              required
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
          </label>

          {error && <p className="text-sm text-rose-600" role="alert">{error}</p>}

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-xl bg-indigo-600 py-3 font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
          >
            {submitting ? 'Đang cập nhật...' : 'Đặt lại mật khẩu'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600">
          <Link to="/login" className="font-semibold text-indigo-600 hover:text-indigo-700">
            ← Quay lại đăng nhập
          </Link>
        </p>
      </section>
    </main>
  );
}

export default ForgotPasswordPage;