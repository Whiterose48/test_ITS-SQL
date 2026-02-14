import React from 'react';

export default function Dashboard({ onNavigate }) {
  // ข้อมูลจำลองรายวิชาที่ Enroll ไว้ (อ้างอิงจากรูป Screenshot)
  const enrolledCourses = [
    {
      id: '06070999',
      name: 'Introduction to SQL and Database Management',
      progress: 100,
      status: 'Complete',
      nextTopic: 'SQL ALIAS',
      lastAccess: 'Today',
      color: 'bg-emerald-400'
    },
    {
      id: '06071001',
      name: 'Advanced SQL Queries and Optimization',
      progress: 60,
      status: 'In Progress',
      nextTopic: 'Query Optimization Techniques',
      lastAccess: 'Yesterday',
      color: 'bg-blue-400'
    },
    {
      id: '06071002',
      name: 'Database Design and Normalization',
      progress: 30,
      status: 'In Progress',
      nextTopic: 'Third Normal Form (3NF)',
      lastAccess: '2 days ago',
      color: 'bg-amber-400'
    }
  ];

  const deadlines = [
    { title: 'SQL Quiz 1', course: 'Introduction to SQL', date: 'Dec 25', tag: 'Urgent', tagCol: 'bg-red-500' },
    { title: 'Database Assignment', course: 'Database Design', date: 'Dec 28', tag: 'In Coming', tagCol: 'bg-pink-500' },
    { title: 'Final Project', course: 'Advanced SQL', date: 'Jan 5', tag: 'Upcoming', tagCol: 'bg-blue-500' },
  ];

  return (
    <div className="max-w-[1200px] mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      
      {/* Welcome Header */}
      <div className="mt-6 text-left">
        <h1 className="text-5xl font-black text-slate-900 tracking-tighter uppercase drop-shadow-[4px_4px_0px_#cbd5e1]">
          IT66070126 Dashboard
        </h1>
        <p className="text-xl font-bold text-slate-500 mt-2 uppercase tracking-widest">
          Your enrolled courses and learning progress
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* Left Col: Enrolled Courses */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white border-[4px] border-slate-900 shadow-[10px_10px_0px_0px_#0f172a] rounded-2xl overflow-hidden">
            <div className="bg-[#000066] p-6 border-b-[4px] border-slate-900 flex items-center gap-4 text-white">
              <span className="text-3xl">📖</span>
              <h2 className="text-2xl font-black uppercase tracking-widest">Enrolled Courses</h2>
            </div>

            <div className="divide-y-[4px] divide-slate-900">
              {enrolledCourses.map((course) => (
                <div key={course.id} className="p-8 hover:bg-slate-50 transition-colors">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="bg-slate-100 text-slate-600 font-mono font-black text-xs px-2 py-1 border-2 border-slate-900 rounded shadow-[2px_2px_0px_0px_#000000]">
                          CODE: {course.id}
                        </span>
                        <span className={`px-3 py-1 font-black text-[10px] uppercase border-2 border-slate-900 rounded shadow-[2px_2px_0px_0px_#000000] ${
                          course.status === 'Complete' ? 'bg-emerald-400' : 'bg-blue-400'
                        }`}>
                          {course.status}
                        </span>
                      </div>
                      <h3 className="text-2xl font-black text-slate-900 leading-tight uppercase">{course.name}</h3>
                    </div>
                    <span className="text-2xl font-mono font-black text-slate-900">{course.progress}%</span>
                  </div>

                  {/* Progress Bar 2D */}
                  <div className="h-6 w-full bg-slate-100 border-[3px] border-slate-900 rounded-lg overflow-hidden mb-6 shadow-[inset_0px_4px_0px_0px_rgba(0,0,0,0.1)]">
                    <div 
                      className={`h-full border-r-[3px] border-slate-900 transition-all duration-1000 ${course.color}`}
                      style={{ width: `${course.progress}%` }}
                    ></div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-6 font-bold text-sm text-slate-500 uppercase tracking-tight">
                      <span>🕒 {course.lastAccess}</span>
                      <span>🎯 Next: {course.nextTopic}</span>
                    </div>
                    <button 
                      onClick={() => onNavigate('course_content')}
                      className="bg-white text-slate-900 font-black text-sm uppercase tracking-widest px-6 py-3 border-[3px] border-slate-900 shadow-[4px_4px_0px_0px_#000000] hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_#000000] active:translate-y-1 active:shadow-none transition-all"
                    >
                      Continue Learning
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-6 bg-slate-50 border-t-[4px] border-slate-900">
              <button 
                onClick={() => onNavigate('courses')}
                className="w-full bg-[#000066] text-white font-black py-4 border-[3px] border-slate-900 rounded-xl shadow-[6px_6px_0px_0px_#000000] hover:-translate-y-1 active:translate-y-1 active:shadow-none transition-all uppercase tracking-[0.2em]"
              >
                Browse All Courses
              </button>
            </div>
          </div>
        </div>

        {/* Right Col: Deadlines */}
        <div className="space-y-8">
          <div className="bg-blue-500 border-[4px] border-slate-900 shadow-[10px_10px_0px_0px_#0f172a] rounded-2xl p-6 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 p-2 opacity-20 text-6xl rotate-12">📅</div>
            <h2 className="text-2xl font-black uppercase tracking-widest mb-6 flex items-center gap-3">
              <span className="text-3xl">🗓️</span> Upcoming Deadlines
            </h2>
            
            <div className="space-y-4">
              {deadlines.map((item, idx) => (
                <div key={idx} className="bg-white text-slate-900 border-[3px] border-slate-900 p-4 rounded-xl shadow-[4px_4px_0px_0px_#000000] transform transition-transform hover:-rotate-1">
                  <div className="flex justify-between items-start mb-2">
                    <span className={`text-[10px] font-black text-white px-2 py-1 rounded border-2 border-slate-900 shadow-[1px_1px_0px_0px_#000000] uppercase ${item.tagCol}`}>
                      {item.tag}
                    </span>
                    <span className="font-mono font-black text-xs text-slate-400">{item.date}</span>
                  </div>
                  <h4 className="font-black text-lg uppercase tracking-tight">{item.title}</h4>
                  <p className="text-xs font-bold text-slate-500 uppercase">{item.course}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Stats Block */}
          <div className="bg-[#FF9900] border-[4px] border-slate-900 shadow-[10px_10px_0px_0px_#0f172a] rounded-2xl p-8">
            <h3 className="text-xl font-black text-[#000066] uppercase tracking-widest mb-4">Quick Stats</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white border-[3px] border-slate-900 p-4 rounded-lg text-center shadow-[3px_3px_0px_0px_#000000]">
                <p className="text-3xl font-black">02</p>
                <p className="text-[10px] font-black text-slate-400 uppercase">Active Courses</p>
              </div>
              <div className="bg-white border-[3px] border-slate-900 p-4 rounded-lg text-center shadow-[3px_3px_0px_0px_#000000]">
                <p className="text-3xl font-black">12</p>
                <p className="text-[10px] font-black text-slate-400 uppercase">Tasks Done</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}