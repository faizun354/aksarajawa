import { useState } from 'react';
import { PageType, StudentRecord } from './types';
import { INITIAL_RECORDS } from './data';
import { playClickSound } from './audio';
import LoginScreen from './components/LoginScreen';
import DashboardScreen from './components/DashboardScreen';
import MateriScreen from './components/MateriScreen';
import KuisScreen from './components/KuisScreen';
import CorrectionScreen from './components/CorrectionScreen';
import HistoryScreen from './components/HistoryScreen';
import HelpScreen from './components/HelpScreen';

import { 
  Home, 
  BookOpen, 
  FileEdit, 
  History as HistoryIcon, 
  HelpCircle, 
  GraduationCap,
  Sparkles,
  Menu,
  X
} from 'lucide-react';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [records, setRecords] = useState<StudentRecord[]>(INITIAL_RECORDS);
  const [selectedRecordId, setSelectedRecordId] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
    setCurrentPage('home');
  };

  const handleLogout = () => {
    playClickSound();
    setIsLoggedIn(false);
    setCurrentPage('login');
  };

  const navigateTo = (page: PageType) => {
    playClickSound();
    setCurrentPage(page);
    setMobileMenuOpen(false);
  };

  const handleSelectRecentRecord = (record: StudentRecord) => {
    setSelectedRecordId(record.id);
    navigateTo('riwayat');
  };

  const handleSaveCorrectionRecord = (newRecord: StudentRecord) => {
    setRecords((prev) => [newRecord, ...prev]);
    // Send routing back to history to let student review list instantly
    setSelectedRecordId(newRecord.id);
    setCurrentPage('riwayat');
  };

  if (!isLoggedIn) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  // Define sidebar navigation options
  const navItems = [
    { page: 'home' as PageType, label: 'Beranda Guru', icon: Home, color: 'text-amber-800' },
    { page: 'koreksi' as PageType, label: 'Koreksi Aksara AI', icon: FileEdit, color: 'text-rose-700' },
    { page: 'materi' as PageType, label: 'Materi Belajar', icon: BookOpen, color: 'text-amber-600' },
    { page: 'kuis' as PageType, label: 'Uji Pemahaman', icon: GraduationCap, color: 'text-emerald-700' },
    { page: 'riwayat' as PageType, label: 'Riwayat Kelas', icon: HistoryIcon, color: 'text-sky-600' },
    { page: 'bantuan' as PageType, label: 'Pusat Bantuan', icon: HelpCircle, color: 'text-purple-650' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row relative text-slate-800 font-sans">
      
      {/* Background batik overlay */}
      <div className="absolute inset-0 batik-pattern opacity-10 pointer-events-none z-0"></div>

      {/* Mobile Header Bar */}
      <header className="md:hidden bg-slate-900 text-white px-4 py-3.5 flex items-center justify-between border-b border-white/5 z-20">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-amber-200" />
          <span className="font-bold text-sm tracking-tight">BELAJAR AKSARA</span>
        </div>
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-1 rounded bg-white/10 hover:bg-white/20 transition-all text-white cursor-pointer"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </header>

      {/* Sidebar - Desktop */}
      <aside className={`
        fixed inset-y-0 left-0 bg-slate-950 text-slate-300 w-64 p-6 border-r border-white/5 flex flex-col justify-between z-30 transition-all duration-300
        md:sticky md:top-0 md:h-screen md:translate-x-0
        ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="space-y-8">
          {/* Logo brand */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-amber-800 text-white rounded-lg flex items-center justify-center font-bold">
              <Sparkles className="w-5 h-5 text-amber-200" />
            </div>
            <div className="text-left leading-none">
              <span className="font-extrabold text-white text-sm tracking-tight block">BELAJAR AKSARA</span>
              <span className="text-[9px] text-amber-500 font-medium tracking-widest mt-1 block">PORTAL PENGAJAR</span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1.5 text-xs font-semibold">
            {navItems.map((item) => {
              const isActive = currentPage === item.page;
              const IconComp = item.icon;
              return (
                <button
                  key={item.page}
                  onClick={() => navigateTo(item.page)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-left cursor-pointer ${
                    isActive 
                      ? 'bg-amber-800 text-white shadow-md' 
                      : 'hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <IconComp className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : item.color}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* User context footer */}
        <div className="pt-4 border-t border-white/5 space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-900 border border-emerald-500/20 flex items-center justify-center text-[10px] font-bold text-emerald-300">
              ZF
            </div>
            <div className="text-left overflow-hidden">
              <p className="text-[11px] font-bold text-white truncate">Pak Zulfikar</p>
              <p className="text-[9px] text-slate-500 truncate">zulfikar@aksara.sch.id</p>
            </div>
          </div>
          
          <button 
            onClick={handleLogout}
            className="w-full py-2.5 bg-white/5 hover:bg-rose-955 hover:bg-rose-950/20 border border-white/5 text-slate-400 hover:text-stone-300 rounded-xl transition-all cursor-pointer text-xs font-bold"
          >
            Sistem Keluar
          </button>
        </div>
      </aside>

      {/* Main Container screen panel */}
      <main className="flex-1 p-4 md:p-8 relative z-10 max-w-7xl mx-auto w-full">
        {currentPage === 'home' && (
          <DashboardScreen 
            onNavigate={navigateTo} 
            recentRecords={records}
            onSelectRecord={handleSelectRecentRecord}
            onLogout={handleLogout}
          />
        )}
        {currentPage === 'materi' && (
          <MateriScreen onBack={() => navigateTo('home')} />
        )}
        {currentPage === 'kuis' && (
          <KuisScreen onBack={() => navigateTo('home')} />
        )}
        {currentPage === 'koreksi' && (
          <CorrectionScreen 
            onBack={() => navigateTo('home')} 
            onSaveRecord={handleSaveCorrectionRecord}
          />
        )}
        {currentPage === 'riwayat' && (
          <HistoryScreen 
            onBack={() => navigateTo('home')} 
            records={records}
            selectedRecordId={selectedRecordId}
            onClearSelectedId={() => setSelectedRecordId(null)}
          />
        )}
        {currentPage === 'bantuan' && (
          <HelpScreen onBack={() => navigateTo('home')} />
        )}
      </main>

    </div>
  );
}
