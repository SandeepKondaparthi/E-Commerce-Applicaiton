import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function ForgotPasswordPage() {
  const [step, setStep] = useState('email'); // email | otp
  const [email, setEmail] = useState('');

  const handleSendOtp = (e) => {
    e.preventDefault();
    setStep('otp');
  };

  const handleVerify = (e) => {
    e.preventDefault();
    alert('Password reset successful (mock). You can now sign in.');
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-surface rounded-xl border border-outline shadow-sm p-6 md:p-8">
        <div className="text-center mb-6">
          <Link to="/" className="inline-flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[32px] text-secondary">shopping_bag</span>
            <span className="text-2xl font-bold text-primary">
              One<span className="text-secondary">Store</span>
            </span>
          </Link>
        </div>

        <h1 className="text-lg font-bold text-primary mb-1">
          {step === 'email' ? 'Forgot Password' : 'Enter OTP'}
        </h1>
        <p className="text-sm text-on-surface-variant mb-6">
          {step === 'email'
            ? 'Enter your email or phone to receive a verification code.'
            : `We sent a 6-digit code to ${email || 'your email'}.`}
        </p>

        {step === 'email' ? (
          <form onSubmit={handleSendOtp} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-primary mb-1">Email or Phone</label>
              <input
                type="text"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email or mobile number"
                className="w-full px-3 py-2.5 rounded border border-outline text-sm focus:border-primary outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2.5 rounded bg-secondary text-on-secondary font-semibold hover:opacity-90 transition"
            >
              Send OTP
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerify} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-primary mb-1">OTP Code</label>
              <input
                type="text"
                required
                maxLength={6}
                placeholder="Enter 6-digit OTP"
                className="w-full px-3 py-2.5 rounded border border-outline text-sm font-mono tracking-widest focus:border-primary outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-primary mb-1">New Password</label>
              <input
                type="password"
                required
                placeholder="At least 6 characters"
                className="w-full px-3 py-2.5 rounded border border-outline text-sm focus:border-primary outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2.5 rounded bg-secondary text-on-secondary font-semibold hover:opacity-90 transition"
            >
              Reset Password
            </button>
          </form>
        )}

        <p className="text-center mt-6">
          <Link to="/auth" className="text-sm font-semibold text-secondary hover:underline">
            Back to Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
