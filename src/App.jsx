import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import Home from './components/Home';
import Courses from './components/Courses';
import CourseText from './components/CourseText';
import Dashboard from './components/Dashboard'; 
import Login from './components/Login'; 
import StepIndicator from './components/StepIndicator';
import LeftPanel from './components/LeftPanel';
import RightPanel from './components/RightPanel';
import MySubmissions from './components/MySubmissions';
import Tabs from './components/Tabs';
import FeedbackOverlay from './components/FeedbackOverlay';
import { dbManager } from './lib/db-manager';
import { problems } from './lib/problems';
import { Verifier } from './lib/verifier';
import { HintEngine } from './lib/hint-engine';
import botIcon from './assets/bot.png'; 

export default function App() {
  // --- 1. System & Auth States ---
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem('isLoggedIn') === 'true';
  });
  
  const [showLoginModal, setShowLoginModal] = useState(false);
  
  const [currentPage, setCurrentPage] = useState(() => {
    const auth = localStorage.getItem('isLoggedIn') === 'true';
    if (!auth) return 'home';
    return localStorage.getItem('currentPage') || 'home';
  });

  // --- 2. Learning & UI States ---
  const [currentProblem, setCurrentProblem] = useState(() => parseInt(localStorage.getItem('currentProblem')) || 1);
  const [selectedTab, setSelectedTab] = useState(() => localStorage.getItem('selectedTab') || 'description');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [problemData, setProblemData] = useState(null);
  const [submissions, setSubmissions] = useState([]);
  const [overlay, setOverlay] = useState({ visible: false, status: 'loading', message: '' });

  // ✨ เพิ่ม State สำหรับเก็บสถานะแต่ละข้อ (passed, failed, skipped, null)
  const [problemStatuses, setProblemStatuses] = useState(() => {
    const saved = localStorage.getItem('problemStatuses');
    return saved ? JSON.parse(saved) : Array(5).fill(null);
  });
  
  const [currentHints, setCurrentHints] = useState([]);
  const [hintIndex, setHintIndex] = useState(0);
  const [isHintOpen, setIsHintOpen] = useState(false);
  const hintRef = useRef(null);

  // --- 3. Persistence & Sync Effects ---
  useEffect(() => { localStorage.setItem('isLoggedIn', isLoggedIn); }, [isLoggedIn]);
  useEffect(() => { localStorage.setItem('currentPage', currentPage); }, [currentPage]);
  useEffect(() => { localStorage.setItem('currentProblem', currentProblem); }, [currentProblem]);
  useEffect(() => { localStorage.setItem('selectedTab', selectedTab); }, [selectedTab]);
  // บันทึกสถานะข้อลง LocalStorage
  useEffect(() => { localStorage.setItem('problemStatuses', JSON.stringify(problemStatuses)); }, [problemStatuses]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]); 

  useEffect(() => {
    const initializeApp = async () => {
      try {
        setIsLoading(true);
        await dbManager.initialize();
        if (problems[currentProblem - 1]) setProblemData(problems[currentProblem - 1]);
        setIsLoading(false);
      } catch (err) {
        setError(err.message);
        setIsLoading(false);
      }
    };
    initializeApp();
  }, []);

  useEffect(() => {
    if (problems[currentProblem - 1]) {
      setProblemData(problems[currentProblem - 1]);
      setSelectedTab('description'); 
    }
  }, [currentProblem]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (hintRef.current && !hintRef.current.contains(event.target)) {
        setIsHintOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // --- 4. Event Handlers ---
  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentPage('home'); 
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('currentPage');
    localStorage.removeItem('problemStatuses'); // ล้างสถานะเมื่อ Logout
  };

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    setShowLoginModal(false);
    setCurrentPage('home'); 
  };

  // ฟังก์ชันช่วยอัปเดตสถานะข้อ
  const updateProblemStatus = (index, status) => {
    setProblemStatuses(prev => {
      const next = [...prev];
      next[index] = status;
      return next;
    });
  };

  const handleSubmit = async (code, language) => {
    setOverlay({ visible: true, status: 'loading', message: 'Validating...' });
    try {
      const verifier = new Verifier();
      const result = await verifier.verify(code, problemData.goldenQuery);
      
      // ✨ อัปเดตสถานะ: ถ้าถูกให้เป็น 'passed' ถ้าผิดให้เป็น 'failed'
      updateProblemStatus(currentProblem - 1, result.success ? 'passed' : 'failed');

      let hints = [];
      if (!result.success) {
        const hintEngine = new HintEngine();
        hints = hintEngine.generateHints(code, result, problemData);
        setCurrentHints(hints);
        setHintIndex(0);
        setIsHintOpen(true);
      }
      
      const newSubmission = {
        code, language, timestamp: new Date().toLocaleString('th-TH'),
        passed: result.success, passedCount: result.success ? 5 : 0, totalTests: 5,
        queryResult: result.studentResult || { columns: [], rows: [] }, hints: hints,
      };
      
      setSubmissions([newSubmission, ...submissions]);
      setOverlay({ visible: true, status: result.success ? 'success' : 'error' });
      
      setTimeout(() => { 
        setOverlay({ visible: false, status: 'loading', message: '' }); 
        if (result.success) {
          const nextStep = Math.min(currentProblem + 1, problems.length);
          setCurrentProblem(nextStep);
        } else {
          setSelectedTab('submissions'); 
        }
      }, 1500);
    } catch (err) {
      setOverlay({ visible: true, status: 'error', message: err.message });
      setTimeout(() => setOverlay({ visible: false }), 2000);
    }
  };

  // ✨ จัดการการเปลี่ยนข้อและตรวจสอบการ "ข้าม"
  const handleStepChange = (newStep) => {
    // ถ้าผู้ใช้กดไปข้อที่ไกลกว่าข้อปัจจุบัน โดยที่ข้อปัจจุบันยังไม่ผ่าน ให้ทำเป็นสีเหลือง (skipped)
    if (newStep > currentProblem) {
      if (problemStatuses[currentProblem - 1] !== 'passed') {
        updateProblemStatus(currentProblem - 1, 'skipped');
      }
    }
    setCurrentProblem(newStep);
  };

  // --- 5. Render Logic ---
  if (isLoading) return <FeedbackOverlay status="loading" isVisible={true} message="Initializing DBLearn..." />;
  if (error) return <div className="p-10 text-red-500 font-black text-center uppercase tracking-widest">Error: {error}</div>;

  return (
    <div className="min-h-screen bg-[#F8FAFC] relative font-sans text-left text-slate-900">
      <div className="absolute inset-0 opacity-[0.02] bg-[size:24px_24px] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] pointer-events-none fixed"></div>

      {overlay.visible && (
        <FeedbackOverlay 
          status={overlay.status} 
          isVisible={overlay.visible} 
          onNextStep={() => setOverlay({ visible: false })} 
        />
      )}

      {showLoginModal && !isLoggedIn && (
        <Login onLogin={handleLoginSuccess} onClose={() => setShowLoginModal(false)} />
      )}
      
      <Header currentPage={currentPage} onNavigate={setCurrentPage} isLoggedIn={isLoggedIn} onLogout={handleLogout} onLoginClick={() => setShowLoginModal(true)} />

      <main className="container mx-auto px-4 py-8 relative z-10">
        {currentPage === 'home' && <Home onNavigate={setCurrentPage} onShowLogin={() => setShowLoginModal(true)} isLoggedIn={isLoggedIn} />}

        {(currentPage === 'courses' || currentPage === 'coursetext' || currentPage === 'dashboard' || currentPage === 'workspace') && !isLoggedIn ? (
          <Home onNavigate={setCurrentPage} onShowLogin={() => setShowLoginModal(true)} isLoggedIn={isLoggedIn} />
        ) : (
          <>
            {currentPage === 'courses' && <Courses onNavigate={setCurrentPage} />}
            {currentPage === 'coursetext' && <CourseText onNavigate={setCurrentPage} />}
            {currentPage === 'dashboard' && <Dashboard onNavigate={setCurrentPage} />}
            
            {currentPage === 'workspace' && (
              <div className="animate-in fade-in zoom-in-95 duration-300 pb-32">
                <div className="mb-10 flex items-center justify-between">
                  <h1 className="text-5xl font-black tracking-tighter uppercase drop-shadow-[4px_4px_0px_#cbd5e1]">SQL Assignment</h1>
                  <button onClick={() => setCurrentPage('coursetext')} className="bg-white border-[3px] border-slate-900 px-5 py-2.5 rounded-lg font-black uppercase text-xs shadow-[4px_4px_0px_0px_#0f172a] hover:-translate-y-1 transition-all flex items-center gap-2">← Back to Lesson</button>
                </div>

                {/* ส่ง statuses ไปให้ StepIndicator */}
                <StepIndicator 
                   totalSteps={5} 
                   currentStep={currentProblem} 
                   onStepChange={handleStepChange} 
                   statuses={problemStatuses}
                />

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
                  <LeftPanel problemData={problemData} currentStep={currentProblem} />
                  <div className="lg:col-span-2">
                    <Tabs selectedTab={selectedTab} onTabChange={setSelectedTab} />
                    {selectedTab === 'description' ? <RightPanel problemData={problemData} currentStep={currentProblem} onSubmit={handleSubmit} /> : <MySubmissions submissions={submissions} problemData={problemData} />}
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </main>

      {/* AI Bot Widget */}
      {currentPage === 'workspace' && isLoggedIn && (
        <div className="fixed bottom-10 right-10 z-50 flex items-end gap-6" ref={hintRef}>
          <div className={`transition-all duration-300 transform origin-bottom-right ${isHintOpen ? 'scale-100 opacity-100' : 'scale-75 opacity-0 pointer-events-none translate-y-10'}`}>
            <div className="bg-white border-[4px] border-slate-900 shadow-[8px_8px_0px_0px_#0f172a] rounded-2xl p-8 w-[400px] mb-6 relative">
              <h4 className="font-black text-2xl uppercase tracking-widest border-b-[3px] border-slate-900 pb-4 mb-6 text-left">AI Assistant</h4>
              <div className="p-6 bg-slate-800 border-[3px] border-slate-900 rounded-xl text-white shadow-[inset_0px_4px_0px_0px_rgba(0,0,0,0.3)] min-h-[140px] text-left">
                <p className="text-emerald-400 text-[10px] font-black uppercase mb-2 tracking-widest">{currentHints.length > 0 ? `> Hint ${hintIndex + 1}/${currentHints.length}` : '> Bot Suggestion'}</p>
                <p className="text-[16px] font-bold font-mono leading-relaxed">{currentHints.length > 0 ? currentHints[hintIndex]?.message : 'Check your syntax and try again!'}</p>
              </div>
              <div className="absolute -bottom-[14px] right-[60px] w-6 h-6 bg-white border-r-[4px] border-b-[4px] border-slate-900 rotate-[45deg]"></div>
            </div>
          </div>
          <button onClick={() => setIsHintOpen(!isHintOpen)} className={`w-28 h-28 bg-white rounded-2xl border-[4px] border-slate-900 flex items-center justify-center transition-all ${isHintOpen ? 'translate-y-1 shadow-none bg-slate-50' : 'shadow-[6px_6px_0px_0px_#0f172a]'}`}>
            <img src={botIcon} alt="Bot" className={`w-20 h-20 object-contain ${isHintOpen ? 'opacity-40 grayscale' : ''}`} />
          </button>
        </div>
      )}
    </div>
  );
}