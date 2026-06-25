import React, { useState } from "react";
import { User, Language } from "../types";
import { UI_TRANSLATIONS } from "./LanguageSelector";
import { X, Lock, Mail, User as UserIcon, Phone, Shield, Sparkles } from "lucide-react";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: User) => void;
  language: Language;
}

export const AuthModal: React.FC<Props> = ({ isOpen, onClose, onLoginSuccess, language }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  const t = UI_TRANSLATIONS[language];

  if (!isOpen) return null;

  const handlePreFill = (role: "user" | "admin") => {
    if (role === "user") {
      setEmail("vasanthiakula2005@gmail.com");
      setPassword("password123");
    } else {
      setEmail("admin@petcare.com");
      setPassword("adminpassword");
    }
  };

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (isLogin) {
        // Call login endpoint
        const response = await fetch("/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password })
        });
        const data = await response.json();
        if (data.success) {
          onLoginSuccess(data.user);
          onClose();
        } else {
          setError(data.message || "Invalid email or password");
        }
      } else {
        // Call register endpoint
        const response = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password, name, phone })
        });
        const data = await response.json();
        if (data.success) {
          setSuccessMsg("Registration successful! You can now log in.");
          setIsLogin(true);
          setPassword("");
        } else {
          setError(data.message || "Registration failed. Try again.");
        }
      }
    } catch (err) {
      setError("Server connection error. Falling back to local authentication.");
      // Fallback
      if (isLogin) {
        if (email === "vasanthiakula2005@gmail.com" && password === "password123") {
          onLoginSuccess({ email, name: "Vasanthi Akula", phone: "+91 98765 43210", role: "user" });
          onClose();
        } else if (email === "admin@petcare.com" && password === "adminpassword") {
          onLoginSuccess({ email, name: "Dr. Admin Care", phone: "+91 99999 88888", role: "admin" });
          onClose();
        } else {
          setError("Invalid email or password (Local Fallback)");
        }
      } else {
        onLoginSuccess({ email, name: name || "New User", phone: phone || "", role: "user" });
        onClose();
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    setLoading(true);
    setTimeout(() => {
      onLoginSuccess({
        email: "vasanthiakula2005@gmail.com",
        name: "Vasanthi Akula",
        phone: "+91 98765 43210",
        role: "user"
      });
      setLoading(false);
      onClose();
    }, 800);
  };

  const handleSendOTP = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone) {
      setError("Please enter a valid phone number");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setOtpSent(true);
      setError("");
      setLoading(false);
    }, 600);
  };

  const handleVerifyOTP = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpCode === "1234" || otpCode.length === 4) {
      onLoginSuccess({
        email: email || "user@petcare.com",
        name: name || "OTP User",
        phone: phone,
        role: "user"
      });
      onClose();
    } else {
      setError("Invalid OTP code. Please enter 1234 or any 4 digit code.");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs transition-opacity" id="auth-modal-overlay">
      <div 
        id="auth-modal-box"
        className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl shadow-2xl overflow-hidden border border-slate-100 dark:border-slate-800 animate-in fade-in zoom-in-95 duration-200"
      >
        {/* Banner */}
        <div className="bg-gradient-to-r from-emerald-500 to-teal-500 p-6 text-white text-center relative">
          <button 
            id="auth-close-btn"
            onClick={onClose} 
            className="absolute top-4 right-4 p-1.5 rounded-full bg-black/10 hover:bg-black/20 text-white/90 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <Sparkles className="w-8 h-8 mx-auto mb-2 opacity-90 animate-bounce" />
          <h2 className="text-2xl font-bold font-display">{isLogin ? t.login : t.signup}</h2>
          <p className="text-emerald-50/90 text-sm mt-1">
            {isLogin ? "Welcome back to your PetCare ecosystem" : "Join thousands of happy pet owners"}
          </p>
        </div>

        <div className="p-6 md:p-8 space-y-5">
          {error && (
            <div className="p-3 text-xs text-red-600 bg-red-50 dark:bg-red-950/30 dark:text-red-400 rounded-xl border border-red-200/50 dark:border-red-900/30" id="auth-error-banner">
              {error}
            </div>
          )}

          {successMsg && (
            <div className="p-3 text-xs text-emerald-600 bg-emerald-50 dark:bg-emerald-950/30 dark:text-emerald-400 rounded-xl border border-emerald-200/50 dark:border-emerald-900/30" id="auth-success-banner">
              {successMsg}
            </div>
          )}

          {/* Preset Fill Buttons for Quick Testing */}
          <div className="grid grid-cols-2 gap-2" id="preset-auth-container">
            <button
              type="button"
              id="pref-user-btn"
              onClick={() => handlePreFill("user")}
              className="text-[11px] py-1.5 px-3 rounded-lg border border-emerald-200 dark:border-emerald-800 text-emerald-600 dark:text-emerald-400 bg-emerald-50/30 dark:bg-emerald-950/10 hover:bg-emerald-50 hover:border-emerald-400 transition-all font-medium text-center"
            >
              Fill User Demo (Vasanthi)
            </button>
            <button
              type="button"
              id="pref-admin-btn"
              onClick={() => handlePreFill("admin")}
              className="text-[11px] py-1.5 px-3 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 transition-all font-medium text-center"
            >
              Fill Admin Demo (Doctor)
            </button>
          </div>

          {!otpSent ? (
            <form onSubmit={handleEmailAuth} className="space-y-4" id="auth-main-form">
              {!isLogin && (
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Full Name</label>
                  <div className="relative">
                    <UserIcon className="absolute left-3 top-2.5 h-4.5 w-4.5 text-slate-400" />
                    <input
                      id="auth-name-input"
                      type="text"
                      required
                      placeholder="Jane Doe"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all outline-none text-slate-800 dark:text-slate-100"
                    />
                  </div>
                </div>
              )}

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-2.5 h-4.5 w-4.5 text-slate-400" />
                  <input
                    id="auth-email-input"
                    type="email"
                    required
                    placeholder="email@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all outline-none text-slate-800 dark:text-slate-100"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-2.5 h-4.5 w-4.5 text-slate-400" />
                  <input
                    id="auth-password-input"
                    type="password"
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all outline-none text-slate-800 dark:text-slate-100"
                  />
                </div>
              </div>

              {!isLogin && (
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Phone (For OTP Verification)</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-2.5 h-4.5 w-4.5 text-slate-400" />
                    <input
                      id="auth-phone-input"
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all outline-none text-slate-800 dark:text-slate-100"
                    />
                  </div>
                </div>
              )}

              <button
                type="submit"
                id="auth-submit-btn"
                disabled={loading}
                className="w-full py-2.5 px-4 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-sm rounded-xl shadow-lg shadow-emerald-500/20 active:scale-[0.98] transition-all flex items-center justify-center space-x-2"
              >
                {loading ? "Authenticating..." : isLogin ? t.login : "Create Account"}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOTP} className="space-y-4" id="auth-otp-form">
              <div className="p-4 bg-blue-50/50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900 rounded-xl text-center">
                <Shield className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Two-Factor Authentication</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">We sent an OTP code to {phone || "your device"}.</p>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Enter 4-Digit OTP Code</label>
                <input
                  id="auth-otp-input"
                  type="text"
                  maxLength={4}
                  required
                  placeholder="Enter Code (e.g. 1234)"
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  className="w-full tracking-[1em] text-center py-2.5 text-lg font-bold bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-slate-100"
                />
              </div>

              <button
                type="submit"
                id="auth-verify-otp-btn"
                className="w-full py-2.5 px-4 bg-blue-500 hover:bg-blue-600 text-white font-semibold text-sm rounded-xl shadow-md transition-all"
              >
                Verify & Continue
              </button>
              <button
                type="button"
                id="auth-resend-otp-btn"
                onClick={() => setOtpSent(false)}
                className="w-full text-xs text-center text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 font-medium"
              >
                Change Phone Number
              </button>
            </form>
          )}

          {/* Social Authentications */}
          {isLogin && !otpSent && (
            <div className="space-y-4" id="auth-socials-container">
              <div className="relative flex py-1 items-center">
                <div className="flex-grow border-t border-slate-200 dark:border-slate-800"></div>
                <span className="flex-shrink mx-3 text-slate-400 text-xs font-medium">Or continue with</span>
                <div className="flex-grow border-t border-slate-200 dark:border-slate-800"></div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  id="auth-google-btn"
                  onClick={handleGoogleLogin}
                  className="flex items-center justify-center space-x-2 py-2 px-4 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 transition-all"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.85z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.85c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                  <span>Google</span>
                </button>

                <button
                  type="button"
                  id="auth-otp-mode-btn"
                  onClick={() => {
                    setPhone("+91 98765 43210");
                    setOtpSent(true);
                  }}
                  className="flex items-center justify-center space-x-2 py-2 px-4 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 transition-all"
                >
                  <Phone className="w-4 h-4 text-emerald-500" />
                  <span>OTP Login</span>
                </button>
              </div>
            </div>
          )}

          {/* Switch Switcher */}
          <div className="text-center pt-2">
            <button
              id="auth-toggle-mode-btn"
              type="button"
              onClick={() => {
                setIsLogin(!isLogin);
                setOtpSent(false);
                setError("");
              }}
              className="text-xs font-medium text-emerald-600 dark:text-emerald-400 hover:underline"
            >
              {isLogin
                ? "New to PetCare? Create an account instead"
                : "Already have an account? Sign In here"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
