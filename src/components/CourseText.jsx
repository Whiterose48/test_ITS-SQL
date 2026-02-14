import React, { useState } from 'react';

// ปรับปรุงข้อมูลเริ่มต้น: ให้ทุกบทเรียนยังไม่เสร็จ (ไม่มีสีเขียวในตอนแรก)
const INITIAL_LESSONS = [
  { id: '01', title: 'DATABASE FUNDAMENTALS', type: 'DOCUMENT', status: 'PENDING', desc: 'พื้นฐานระบบฐานข้อมูลและความสัมพันธ์ของข้อมูล' },
  { id: '02', title: 'SELECT STATEMENT', type: 'VIDEO', status: 'PENDING', desc: 'การดึงข้อมูลพื้นฐานด้วยคำสั่ง SELECT และ DISTINCT' },
  { id: '03', title: 'WHERE CLAUSE & OPERATORS', type: 'PRACTICE', status: 'IN_PROGRESS', desc: 'การกรองข้อมูลอย่างละเอียดด้วยเงื่อนไขต่างๆ' },
  { id: '04', title: 'ORDER BY & LIMIT', type: 'PRACTICE', status: 'LOCKED', desc: 'การจัดเรียงลำดับผลลัพธ์และการจำกัดจำนวนข้อมูล' },
  { id: '05', title: 'JOINS & RELATIONSHIPS', type: 'VIDEO', status: 'LOCKED', desc: 'การรวมตารางหลายใบเข้าด้วยกันเพื่อดึงข้อมูลที่ซับซ้อน' },
];

export default function CourseText({ onNavigate }) {
  const [activeTab, setActiveTab] = useState('COURSE');
  const [expandedId, setExpandedId] = useState('01'); // เริ่มต้นที่บทแรก
  
  // ใช้ State เพื่อควบคุมการเปลี่ยนแปลงสถานะปุ่มเขียวแบบเรียลไทม์
  const [lessons, setLessons] = useState(INITIAL_LESSONS);

  // ฟังก์ชันสำหรับเปลี่ยนสถานะเป็น COMPLETED เมื่อกดปุ่ม
  const handleMarkComplete = (id) => {
    setLessons(prevLessons => 
      prevLessons.map(lesson => 
        lesson.id === id ? { ...lesson, status: 'COMPLETED' } : lesson
      )
    );
  };

  return (
    <div className="max-w-[1150px] mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-6 duration-700 pb-32 pt-10 px-4">
      
      {/* 1. Header: The Tech Pass Style */}
      <div className="relative group text-left">
        <div className="absolute inset-0 bg-slate-900 rounded-3xl translate-x-3 translate-y-3 transition-transform duration-300"></div>
        <div className="bg-[#000066] border-[4px] border-slate-900 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden ring-4 ring-white/10">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
          
          <div className="relative z-10 space-y-8">
            <button 
              onClick={() => onNavigate('courses')}
              className="bg-white text-[#000066] font-black text-xs uppercase tracking-widest px-6 py-3 border-[3px] border-slate-900 shadow-[4px_4px_0px_0px_#000] hover:-translate-y-1 active:translate-y-1 transition-all rounded-lg"
            >
              ← BACK TO OVERVIEW
            </button>

            <div className="space-y-4">
              <div className="inline-flex items-center gap-3">
                <div className="h-2 w-12 bg-[#FF9900] border-2 border-slate-900 shadow-[2px_2px_0px_0px_#000]"></div>
                <p className="font-mono text-sm font-black text-[#FF9900] tracking-widest uppercase">ID: 06070999</p>
              </div>
              <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-[0.95] max-w-3xl drop-shadow-[4px_4px_0px_rgba(0,0,0,0.5)]">
                Introduction to <span className="text-[#FF9900]">SQL</span> <br/> & Database
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Navigation Tabs */}
      <div className="flex flex-wrap gap-4 md:gap-6 bg-slate-100 p-3 border-[4px] border-slate-900 rounded-2xl shadow-[6px_6px_0px_0px_#000]">
        {['COURSE', 'ASSIGNMENT', 'EXAM'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 min-w-[120px] py-4 font-black uppercase tracking-[0.2em] border-[3px] rounded-xl transition-all duration-300 ${
              activeTab === tab 
              ? 'bg-[#FF9900] text-[#000066] border-slate-900 shadow-[4px_4px_0px_0px_#000] -translate-y-1 translate-x-[-2px]' 
              : 'bg-transparent text-slate-500 border-transparent hover:text-slate-900 hover:bg-white/50'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* 3. Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 text-left">
        {/* Faculty Mentors */}
        <div className="lg:col-span-1 space-y-8">
          <div className="bg-white border-[4px] border-slate-900 shadow-[8px_8px_0px_0px_#000] rounded-2xl p-6">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6 border-b-2 border-slate-50 pb-2">Faculty Mentors</p>
            <div className="space-y-6">
              {[
                { name: 'Srinual Nalintipwong', initial: 'SN', role: 'PROFESSOR', color: 'bg-blue-600' },
                { name: 'Kanokwan Atchariya', initial: 'KA', role: 'ASSISTANT', color: 'bg-purple-600' }
              ].map((prof, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className={`w-12 h-12 ${prof.color} border-[3px] border-slate-900 rounded-xl flex items-center justify-center text-white font-black shadow-[3px_3px_0px_0px_#000] shrink-0 text-sm`}>
                    {prof.initial}
                  </div>
                  <div className="overflow-hidden">
                    <p className="font-black text-slate-900 text-[13px] uppercase truncate">{prof.name}</p>
                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{prof.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Lesson List */}
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white border-[4px] border-slate-900 shadow-[8px_8px_0px_0px_#000] rounded-2xl overflow-hidden">
            <div className="bg-slate-900 p-6 border-b-[4px] border-slate-900 flex items-center">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-red-500 rounded-full border-2 border-slate-900"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full border-2 border-slate-900"></div>
                <div className="w-3 h-3 bg-emerald-500 rounded-full border-2 border-slate-900"></div>
                <h2 className="text-lg font-black uppercase tracking-widest text-white ml-2">Curriculum Modules</h2>
              </div>
            </div>

            <div className="divide-y-[3px] divide-slate-900 bg-white">
              {lessons.map((lesson) => (
                <div key={lesson.id} className="relative group">
                  <div 
                    onClick={() => setExpandedId(expandedId === lesson.id ? null : lesson.id)}
                    className={`flex items-center justify-between p-8 cursor-pointer transition-all duration-300 ${
                      expandedId === lesson.id ? 'bg-slate-50' : 'hover:bg-blue-50/50'
                    }`}
                  >
                    <div className="flex items-center gap-8">
                      <div className={`w-12 h-12 border-[3px] border-slate-900 rounded-xl flex items-center justify-center font-black text-lg shadow-[3px_3px_0px_0px_#000] transition-colors duration-500 ${
                        lesson.status === 'COMPLETED' ? 'bg-emerald-400' : 'bg-white'
                      }`}>
                        {lesson.id}
                      </div>
                      <div className="text-left space-y-1">
                        <h4 className={`font-black uppercase tracking-tight text-xl transition-colors ${
                          expandedId === lesson.id ? 'text-blue-700' : 'text-slate-800'
                        }`}>
                          {lesson.title}
                        </h4>
                        <div className="flex items-center gap-3">
                           <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-2 border-slate-200 px-2 rounded-md bg-slate-50">
                             MOD: {lesson.type}
                           </span>
                           <p className="text-[11px] font-bold text-slate-500 line-clamp-1 max-w-md">{lesson.desc}</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-6 font-black text-[10px]">
                      {lesson.status === 'COMPLETED' && (
                        <div className="flex items-center gap-1 text-emerald-600 bg-emerald-50 border-2 border-emerald-500 px-3 py-1 rounded-full">
                           <span className="text-xs">✓</span> DONE
                        </div>
                      )}
                      <div className={`w-10 h-10 border-[3px] border-slate-900 rounded-full flex items-center justify-center transition-all duration-300 ${
                        expandedId === lesson.id ? 'bg-slate-900 text-white rotate-180' : 'bg-white text-slate-900'
                      }`}>
                        ▼
                      </div>
                    </div>
                  </div>

                  {expandedId === lesson.id && (
                    <div className="p-8 md:p-12 bg-slate-100/50 border-t-[3px] border-slate-900 animate-in slide-in-from-top-6 duration-500 overflow-hidden relative">
                      <div className="absolute inset-0 opacity-[0.03] bg-[size:20px_20px] bg-[radial-gradient(#000_1px,transparent_1px)]"></div>
                      
                      <div className="bg-white border-[4px] border-slate-900 p-8 md:p-10 rounded-2xl shadow-[8px_8px_0px_0px_#000] text-left relative z-10">
                        <div className="max-w-2xl space-y-4 mb-10">
                          <h5 className="text-sm font-black text-blue-600 uppercase tracking-[0.2em]">Module Objectives</h5>
                          <p className="text-slate-700 font-bold text-lg leading-relaxed italic border-l-4 border-[#FF9900] pl-6 py-2 bg-[#FF9900]/5 rounded-r-xl">
                            "{lesson.desc}. เรียนรู้ผ่านตัวอย่างจริงพร้อมแบบฝึกหัดทบทวนที่ออกแบบมาเพื่อความเข้าใจในระดับลึก"
                          </p>
                        </div>

                        <div className="flex flex-wrap gap-5">
                          <button className="bg-slate-900 text-white px-8 py-4 border-[3px] border-slate-900 font-black uppercase text-xs tracking-widest shadow-[4px_4px_0px_0px_#FF9900] hover:-translate-y-1 active:translate-y-1 transition-all rounded-xl flex items-center gap-2">
                            <span>📄</span> VIEW RESOURCES
                          </button>
                          
                          {lesson.type === 'PRACTICE' && (
                            <button 
                              /* แก้ไขตรงนี้: เปลี่ยนจาก 'dashboard' เป็น 'workspace' */
                              onClick={() => onNavigate('workspace')}
                              className="bg-[#FF9900] text-[#000066] px-8 py-4 border-[4px] border-slate-900 font-black uppercase text-xs tracking-widest shadow-[4px_4px_0px_0px_#000] hover:-translate-y-1 active:translate-y-1 transition-all rounded-xl flex items-center gap-2 group"
                            >
                              <span>⚡</span> 
                              <span>OPEN SQL TERMINAL</span>
                              <span className="group-hover:translate-x-1 transition-transform">→</span>
                            </button>
                          )}
                          
                          <button 
                            onClick={() => handleMarkComplete(lesson.id)}
                            disabled={lesson.status === 'COMPLETED'}
                            className={`px-8 py-4 border-[3px] font-black uppercase text-xs tracking-widest shadow-[4px_4px_0px_0px_#000] hover:-translate-y-1 active:translate-y-1 transition-all rounded-xl ${
                              lesson.status === 'COMPLETED' 
                              ? 'bg-slate-100 text-slate-400 border-slate-200 shadow-none cursor-not-allowed translate-y-1' 
                              : 'bg-white text-emerald-600 border-emerald-500 shadow-[#10B981]'
                            }`}
                          >
                            {lesson.status === 'COMPLETED' ? 'LESSON COMPLETED' : 'MARK COMPLETED'}
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}