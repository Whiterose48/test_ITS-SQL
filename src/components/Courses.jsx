import React, { useState } from 'react';

// ข้อมูลจำลองสำหรับ 2 รายวิชา
const courseData = [
  {
    id: '06070999',
    term: '2/2568',
    name: 'INTRODUCTION TO SQL AND DATABASE',
    releaseDate: '24 Nov 2025',
    owner: 'Srinual Nalintipwong',
    status: 'ENROLLED',
    theme: 'bg-blue-800', 
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white opacity-90">
        <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path>
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>
      </svg>
    )
  },
  {
    id: '06071001',
    term: '2/2568',
    name: 'ADVANCED SQL QUERIES AND OPTIMIZATION',
    releaseDate: '25 Nov 2025',
    owner: 'Srinual Nalintipwong',
    status: 'NOT ENROLLED',
    theme: 'bg-slate-700', 
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white opacity-90">
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
        <line x1="12" y1="8" x2="12" y2="16"></line>
        <line x1="8" y1="12" x2="8" y2="16"></line>
        <line x1="16" y1="10" x2="16" y2="16"></line>
      </svg>
    )
  }
];

export default function Courses({ onNavigate }) {
  // State สำหรับควบคุมหน้าต่างกรอกรหัส
  const [unlockModal, setUnlockModal] = useState({ isOpen: false, course: null });
  const [enrollCode, setEnrollCode] = useState('');

  // ฟังก์ชันเปิด-ปิดหน้าต่าง
  const handleOpenUnlock = (course) => {
    setUnlockModal({ isOpen: true, course });
    setEnrollCode(''); // ล้างช่องกรอกเมื่อเปิดใหม่
  };

  const handleCloseUnlock = () => {
    setUnlockModal({ isOpen: false, course: null });
    setEnrollCode('');
  };

  // ฟังก์ชันจำลองการส่งรหัส
  const handleUnlockSubmit = (e) => {
    e.preventDefault();
    if (!enrollCode.trim()) return;
    
    // จำลองการโหลดหรือเช็ครหัส (เชื่อม API จริงตรงนี้)
    alert(`Checking enrollment code "${enrollCode}" for ${unlockModal.course.id}...`);
    handleCloseUnlock();
  };

  return (
    <div className="max-w-[1000px] mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500 mt-6 pb-20 relative">
      
      {/* Header Section */}
      <div className="mb-8 text-left">
        <h1 className="text-4xl font-black text-slate-800 tracking-tighter uppercase drop-shadow-[2px_2px_0px_#cbd5e1] mb-2">
          Overview Courses
        </h1>
      </div>

      {/* Course List */}
      <div className="flex flex-col gap-6">
        {courseData.map((course, idx) => (
          <div 
            key={idx} 
            className="flex flex-col md:flex-row bg-white border-[3px] border-slate-900 shadow-[6px_6px_0px_0px_#0f172a] rounded-xl overflow-hidden relative group hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_#0f172a] transition-all duration-300"
          >
            
            {/* โซนซ้าย: ไอคอนและรหัสวิชา */}
            <div className={`${course.theme} w-full md:w-56 p-6 flex flex-col items-center justify-center border-b-[3px] md:border-b-0 md:border-r-[3px] border-slate-900 relative z-10`}>
              <div className="absolute top-4 left-4 flex gap-1.5 opacity-40">
                <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
                <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
                <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
              </div>

              <div className="mb-4 mt-2">
                {course.icon}
              </div>
              
              <span className="font-bold text-white/90 text-xs uppercase tracking-widest mb-2">
                TERM {course.term}
              </span>
              
              <div className="bg-white text-slate-900 font-black font-mono px-4 py-1.5 border-[3px] border-slate-900 shadow-[3px_3px_0px_0px_#000000]">
                {course.id}
              </div>
            </div>

            {/* โซนกลาง: รายละเอียดวิชา */}
            <div className="flex-1 p-6 md:p-8 flex flex-col justify-center bg-[radial-gradient(#cbd5e1_1.5px,transparent_1.5px)] [background-size:24px_24px]">
              
              <div className="bg-white px-5 py-4 border-[3px] border-slate-900 shadow-[4px_4px_0px_0px_#cbd5e1] mb-5 inline-block self-start">
                <h2 className="text-xl md:text-2xl font-black text-slate-800 uppercase tracking-tight leading-tight">
                  {course.name}
                </h2>
              </div>
              
              <div className="flex flex-wrap gap-3">
                <div className="bg-white px-3 py-1.5 border-[2px] border-slate-300 rounded text-slate-600 font-bold text-sm flex items-center gap-2">
                  <span className="text-slate-400 font-black">Instructor:</span> {course.owner}
                </div>
                <div className="bg-white px-3 py-1.5 border-[2px] border-slate-300 rounded text-slate-600 font-bold font-mono text-sm">
                  {course.releaseDate}
                </div>
              </div>

            </div>

            {/* โซนขวา: แอคชันและสถานะ */}
            <div className="w-full md:w-56 bg-slate-50 p-6 flex flex-col justify-center items-center border-t-[3px] md:border-t-0 md:border-l-[3px] border-slate-900 z-10">
              
              <div className="text-center w-full mb-6">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <div className="h-[2px] w-8 bg-slate-200"></div>
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">STATUS</span>
                  <div className="h-[2px] w-8 bg-slate-200"></div>
                </div>
                
                <p className={`font-black uppercase tracking-widest text-[13px] ${course.status === 'ENROLLED' ? 'text-emerald-500' : 'text-slate-500'}`}>
                  {course.status}
                </p>
              </div>

              {course.status === 'ENROLLED' ? (
                // ปุ่ม ENTER COURSE
                <button 
                  onClick={() => onNavigate('coursetext')}
                  className="w-full bg-[#F5A623] text-slate-900 font-black text-xs uppercase tracking-widest py-3 border-[3px] border-slate-900 rounded shadow-[4px_4px_0px_0px_#000000] hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_0px_#000000] active:translate-y-[2px] active:shadow-none transition-all"
                >
                  ENTER COURSE
                </button>
              ) : (
                // ปุ่ม UNLOCK COURSE ที่กดได้
                <button 
                  onClick={() => handleOpenUnlock(course)}
                  className="w-full bg-white text-slate-700 font-black text-xs uppercase tracking-widest py-3 border-[3px] border-slate-900 rounded shadow-[4px_4px_0px_0px_#cbd5e1] hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_0px_#cbd5e1] active:translate-y-[2px] active:shadow-none transition-all flex items-center justify-center gap-2"
                >
                  UNLOCK COURSE
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                  </svg>
                </button>
              )}
            </div>

          </div>
        ))}
      </div>

      {/* --- Overlay Modal สำหรับกรอกรหัส (2D Style) --- */}
      {unlockModal.isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8">
          {/* พื้นหลังเบลอ (กดเพื่อปิดได้) */}
          <div 
            className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm cursor-pointer" 
            onClick={handleCloseUnlock}
          ></div>
          
          {/* กล่อง Modal แบบ 2D */}
          <div className="relative w-full max-w-md bg-white border-[4px] border-slate-900 shadow-[10px_10px_0px_0px_#000000] rounded-xl flex flex-col animate-in zoom-in-95 duration-200">
            
            {/* Header Modal (สีเหลือง/ส้ม) */}
            <div className="flex items-center justify-between p-4 border-b-[4px] border-slate-900 bg-[#F5A623] rounded-t-lg">
              <h3 className="text-xl font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                <span className="text-2xl">🔑</span> Course Access
              </h3>
              
              {/* ปุ่มปิด [X] แบบเหลี่ยม */}
              <button 
                onClick={handleCloseUnlock}
                className="w-8 h-8 bg-red-500 border-[3px] border-slate-900 rounded flex items-center justify-center text-white font-black text-lg shadow-[2px_2px_0px_0px_#000000] hover:-translate-y-0.5 active:translate-y-[2px] active:shadow-none transition-all"
              >
                X
              </button>
            </div>

            {/* ส่วนกรอกรหัส */}
            <div className="p-6">
              <div className="mb-6">
                <p className="font-bold text-slate-500 text-sm uppercase tracking-widest mb-1">Enter Code For:</p>
                <p className="font-black text-slate-800 text-lg leading-tight border-l-[4px] border-blue-600 pl-3 bg-slate-50 py-2 rounded-r">
                  {unlockModal.course?.name}
                </p>
              </div>

              <form onSubmit={handleUnlockSubmit} className="flex flex-col gap-4">
                <input
                  type="text"
                  placeholder="Enter enrollment code..."
                  value={enrollCode}
                  onChange={(e) => setEnrollCode(e.target.value)}
                  className="w-full bg-slate-50 border-[3px] border-slate-900 rounded-lg p-3 font-mono text-lg font-bold text-slate-800 outline-none focus:ring-4 focus:ring-[#F5A623]/40 transition-all shadow-[inset_0px_3px_0px_0px_rgba(0,0,0,0.05)] placeholder-slate-400"
                  autoFocus
                />
                
                <button 
                  type="submit" 
                  disabled={!enrollCode.trim()}
                  className="w-full bg-[#000066] text-white font-black uppercase tracking-widest py-3.5 border-[3px] border-slate-900 rounded-lg shadow-[4px_4px_0px_0px_#000000] hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_#000000] active:translate-y-[2px] active:shadow-none disabled:opacity-50 disabled:active:translate-y-0 disabled:shadow-[4px_4px_0px_0px_#000000] transition-all flex items-center justify-center gap-2"
                >
                  Unlock <span className="text-xl">🔓</span>
                </button>
              </form>
            </div>

          </div>
        </div>
      )}
      
    </div>
  );
}