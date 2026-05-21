"use client";

import { userSignup } from '@/redux/features/auth/authAction';
import { Eye, EyeOff, Check, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useDispatch, useSelector } from 'react-redux';

 
export default function SignupForm() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '', username: '' });
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [touched, setTouched] = useState({ name: false, email: false, username: false, password: false });
  const dispatch = useDispatch()
  const { loading }= useSelector((state)=>state.auth)
 
  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 50);
    return () => clearTimeout(t);
  }, []);
 
  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleBlur = (field) => setTouched((prev) => ({ ...prev, [field]: true }));
 
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await dispatch(userSignup(formData)).unwrap();
      toast.success(res.message)
      router.push('/login')
    } catch (error) {
      toast.error(error)
    }
  };
 
  const isValid = (field) => touched[field] && formData[field].trim().length > 2;
 
  const inputClass = (field) =>
    `w-full px-4 py-3 border rounded-full text-gray-600 bg-gray-50 focus:outline-none focus:bg-white text-sm placeholder-gray-400 transition-all duration-200 ${
      isValid(field)
        ? 'border-green-400 ring-2 ring-green-100 focus:border-green-500'
        : 'border-gray-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-100'
    }`;
 
  const animStyle = (delay) => ({
    opacity: mounted ? 1 : 0,
    transform: mounted ? 'translateY(0)' : 'translateY(20px)',
    transition: `opacity 0.5s cubic-bezier(0.22,1,0.36,1) ${delay}s, transform 0.5s cubic-bezier(0.22,1,0.36,1) ${delay}s`,
  });
 

 
  return (
    <>
      <style>{`
        @keyframes logoFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }
        @keyframes dotPulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.7; transform: scale(0.85); }
        }
        @keyframes blobFloat {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(20px, 20px) scale(1.05); }
        }
        @keyframes checkPop {
          0% { transform: scale(0); opacity: 0; }
          70% { transform: scale(1.3); opacity: 1; }
          100% { transform: scale(1); opacity: 1; }
        }
        .check-pop { animation: checkPop 0.2s cubic-bezier(0.34,1.56,0.64,1) both; }
        .logo-float { animation: logoFloat 3s ease-in-out infinite; }
        .dot-pulse { animation: dotPulse 2s ease-in-out infinite; }
        .blob { animation: blobFloat 8s ease-in-out infinite; }
        .blob-rev { animation: blobFloat 10s ease-in-out infinite reverse; }
        .submit-btn-hover:hover { background-color: #c2410c !important; }
        .submit-btn-hover:active { transform: scale(0.98); }
        .google-btn:hover { background-color: #f9fafb; border-color: #d1d5db; }
        .google-btn:active { transform: scale(0.98); }
      `}</style>
 
      {/* Background blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div
          className="blob absolute -top-32 -left-32 w-80 h-80 rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, #fb923c, transparent)' }}
        />
        <div
          className="blob-rev absolute -bottom-32 -right-32 w-96 h-96 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #f97316, transparent)' }}
        />
      </div>
 
      <div className="w-full max-w-md mx-auto mt-15">
        <div
          className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm relative"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'translateY(0)' : 'translateY(28px)',
            transition: 'opacity 0.55s cubic-bezier(0.22,1,0.36,1), transform 0.55s cubic-bezier(0.22,1,0.36,1)',
          }}
        >
          {/* Animated Logo */}
          <div className="logo-float mb-5">
            <div className="flex items-center gap-2">
              <span className="dot-pulse w-2.5 h-2.5 rounded-full bg-orange-600 inline-block" />
              <span className="text-lg font-medium tracking-tight text-gray-900">Nexora</span>
            </div>
          </div>
 
          {/* Header */}
          <div className="mb-7" style={animStyle(0.08)}>
            <h1 className="text-xl font-semibold mb-2 text-gray-900">Sign Up</h1>
            <p className="text-sm text-gray-500 leading-relaxed">
              By continuing, you agree to our{' '}
              <a href="#" className="text-blue-600 hover:underline">User Agreement</a>{' '}
              and acknowledge that you understand the{' '}
              <a href="#" className="text-blue-600 hover:underline">Privacy Policy</a>.
            </p>
          </div>
 
          {/* Google Button */}
          <div style={animStyle(0.14)}>
            <button
              type="button"
              className="google-btn w-full py-3 px-4 border border-gray-200 rounded-full font-medium text-sm text-gray-700 transition-all duration-200 flex items-center justify-center gap-2"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              Continue with Google
            </button>
          </div>
 
          {/* Divider */}
          <div className="relative my-6" style={animStyle(0.2)}>
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="px-4 bg-white text-gray-400 tracking-widest uppercase">or</span>
            </div>
          </div>
 
          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-3">
 
            {/* Name */}
            <div style={animStyle(0.26)}>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                onBlur={() => handleBlur('name')}
                placeholder="Full name"
                className={inputClass('name')}
                required
              />
            </div>
 
            {/* Email */}
            <div style={animStyle(0.31)}>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                onBlur={() => handleBlur('email')}
                placeholder="Email"
                className={inputClass('email')}
                required
              />
            </div>
 
            {/* Username */}
            <div style={animStyle(0.36)}>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                onBlur={() => handleBlur('username')}
                placeholder="Username"
                className={inputClass('username')}
                required
              />
            </div>
 
            {/* Password */}
            <div className="relative" style={animStyle(0.41)}>
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleChange}
                onBlur={() => handleBlur('password')}
                placeholder="Password"
                className={`${inputClass('password')} pr-12`}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 transition-colors"
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
 
            {/* Terms Checkbox */}
            <div className="flex items-start gap-2 pt-1" style={animStyle(0.46)}>
              <div className="relative mt-0.5">
                <input
                  type="checkbox"
                  id="terms"
                  checked={agreeToTerms}
                  onChange={(e) => setAgreeToTerms(e.target.checked)}
                  className="sr-only"
                  required
                />
                <div
                  onClick={() => setAgreeToTerms(!agreeToTerms)}
                  className="w-4 h-4 rounded border-2 flex items-center justify-center transition-all duration-200 cursor-pointer"
                  style={{
                    borderColor: agreeToTerms ? '#ea580c' : '#d1d5db',
                    background: agreeToTerms ? '#ea580c' : 'white',
                  }}
                >
                  {agreeToTerms && (
                    <Check className="check-pop w-2.5 h-2.5 text-white" strokeWidth={3} />
                  )}
                </div>
              </div>
              <label htmlFor="terms" className="text-sm text-gray-500 leading-relaxed cursor-pointer select-none">
                I agree to get emails about cool stuff on Nexora and acknowledge the{' '}
                <a href="#" className="text-blue-600 hover:underline">Privacy Policy</a>.
              </label>
            </div>
 
            {/* Submit Button */}
            <div style={animStyle(0.52)}>
              <button
                type="submit"
                disabled={loading}
                className="submit-btn-hover w-full py-3 px-4 text-white font-semibold rounded-full text-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 flex items-center justify-center gap-2"
                style={{ background: '#ea580c' }}
              >
                {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>{loading ? 'Creating account…' : 'Sign Up'}</span>
              </button>
            </div>
          </form>
 
          {/* Login Link */}
          <div className="mt-5 text-center text-sm" style={animStyle(0.58)}>
            <span className="text-gray-500">Already a member? </span>
            <a href="/login" className="text-blue-600 hover:underline font-medium">Log In</a>
          </div>
        </div>
      </div>
    </>
  );
}