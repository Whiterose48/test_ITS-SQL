import React, { useState } from 'react';

// เพิ่ม Props onGoogleLogin เพื่อรองรับการต่อกับระบบ Google
export default function Login({ onLogin, onGoogleLogin, onClose }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onLogin) onLogin(username, password);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center z-[100] p-4 animate-in fade-in duration-300">
      
      {/* Login Card - 2D Neo-Brutalism Style */}
      <div className="bg-white border-[4px] border-slate-900 shadow-[12px_12px_0px_0px_#000000] max-w-md w-full relative animate-in zoom-in-95 duration-200 rounded-none">
        
        {/* Header Bar - สีส้มเอกลักษณ์ของ DBLearn */}
        <div className="bg-[#FF9900] border-b-[4px] border-slate-900 p-4 flex justify-between items-center">
          <h3 className="text-xl font-black text-slate-900 uppercase tracking-widest">User Login</h3>
          
          {/* Close Button - สีแดงเด่นชัด สไตล์ 2D */}
          <button 
            onClick={onClose}
            className="bg-red-500 hover:bg-red-600 text-white border-[3px] border-slate-900 w-10 h-10 flex items-center justify-center shadow-[4px_4px_0px_0px_#000000] transition-all hover:-translate-y-0.5 hover:-translate-x-0.5 active:translate-y-1 active:translate-x-1 active:shadow-none"
          >
            <span className="text-2xl font-black">✕</span>
          </button>
        </div>

        <div className="p-8">
          {/* Welcome Text */}
          <div className="mb-6 text-left">
            <h2 className="text-4xl font-black text-slate-900 tracking-tighter uppercase mb-1">Welcome Back!</h2>
            <div className="h-2 w-20 bg-[#000066] border-2 border-slate-900 mb-4"></div>
            <p className="text-sm font-bold text-slate-500 uppercase tracking-tight">Enter your credentials to continue learning.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Username Field */}
            <div className="space-y-2 text-left">
              <label className="text-sm font-black text-slate-900 uppercase tracking-widest block ml-1">Username</label>
              <input 
                type="text" 
                placeholder="YOUR_ID"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-slate-50 border-[3px] border-slate-900 p-4 font-black text-slate-900 placeholder:text-slate-300 focus:outline-none focus:bg-white focus:shadow-[5px_5px_0px_0px_#FF9900] transition-all"
                required
              />
            </div>

            {/* Password Field */}
            <div className="space-y-2 text-left">
              <label className="text-sm font-black text-slate-900 uppercase tracking-widest block ml-1">Password</label>
              <input 
                type="password" 
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-50 border-[3px] border-slate-900 p-4 font-black text-slate-900 placeholder:text-slate-300 focus:outline-none focus:bg-white focus:shadow-[5px_5px_0px_0px_#FF9900] transition-all"
                required
              />
            </div>

            {/* Standard Sign In Button */}
            <button 
              type="submit"
              className="w-full bg-[#000066] text-white border-[4px] border-slate-900 py-4 font-black uppercase tracking-[0.2em] shadow-[6px_6px_0px_0px_#FF9900] hover:-translate-y-1 hover:-translate-x-1 hover:shadow-[10px_10px_0px_0px_#FF9900] active:translate-y-1 active:translate-x-1 active:shadow-none transition-all flex items-center justify-center gap-3 group mt-4"
            >
              Sign In 
              <span className="text-xl transition-transform group-hover:translate-x-2">→</span>
            </button>
          </form>

          {/* Separator - เส้นคั่น Or Continue With */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t-[3px] border-slate-200"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-4 font-black text-slate-400 tracking-widest">Or Continue With</span>
            </div>
          </div>

          {/* Google Login Button - สไตล์ 2D Neo-Brutalism */}
          <button 
            onClick={onGoogleLogin}
            type="button"
            className="w-full bg-white text-slate-900 border-[3px] border-slate-900 py-4 font-black uppercase tracking-widest shadow-[6px_6px_0px_0px_#000000] hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_#000000] active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-4"
          >
            {/* Google Logo SVG */}
            <svg width="24" height="24" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Continue with Google
          </button>

          {/* Footer Info */}
          <p className="mt-8 text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] text-center">
            School of IT, KMITL • 2026
          </p>
        </div>

        {/* Decorative Grid Background */}
        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none"></div>
      </div>
    </div>
  );
}