import { PageType, StudentRecord } from '../types';
import { playClickSound } from '../audio';
import { 
  Users, 
  Award, 
  FileCheck, 
  BookOpen, 
  HelpCircle, 
  History, 
  Plus, 
  ArrowRight, 
  ChevronRight,
  TrendingUp,
  School
} from 'lucide-react';

interface DashboardScreenProps {
  onNavigate: (page: PageType) => void;
  recentRecords: StudentRecord[];
  onSelectRecord: (record: StudentRecord) => void;
  onLogout: () => void;
}

export default function DashboardScreen({ 
  onNavigate, 
  recentRecords, 
  onSelectRecord,
  onLogout 
}: DashboardScreenProps) {
  
  // Calculate stats dynamically
  const totalStudents = 68;
  const averageScore = Math.round(
    recentRecords.reduce((acc, curr) => acc + curr.score, 0) / (recentRecords.length || 1)
  );

  const handleNav = (page: PageType) => {
    playClickSound();
    onNavigate(page);
  };

  return (
    <div className="space-y-8 font-sans">
      
      {/* Top Welcome Title Grid */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 bg-amber-50 text-amber-800 text-[11px] font-semibold tracking-wide rounded-full uppercase border border-amber-200">
              Pengajar Utama
            </span>
            <span className="text-xs text-slate-400">● Tahun Ajaran 2026/2027</span>
          </div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">
            Sugeng Rawuh kembali, Pak Zulfikar! 👋
          </h2>
          <p className="text-xs text-slate-500">
            Berikut ringkasan performa kelas menulis Anda hari ini, Jum'at 22 Mei 2026.
          </p>
        </div>
        
        {/* Profile / Logout section */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3 bg-slate-50 pl-3 pr-4 py-2 rounded-xl border border-slate-100">
            <div className="w-10 h-10 bg-amber-700 text-amber-100 font-bold text-sm rounded-lg flex items-center justify-center">
              ZF
            </div>
            <div className="text-left">
              <p className="text-xs font-bold text-slate-700">Pak Zulfikar</p>
              <p className="text-[10px] text-amber-800 font-medium">Bhs. Jawa SD</p>
            </div>
          </div>
          <button 
            onClick={onLogout}
            className="p-2.5 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-100 rounded-xl transition-all cursor-pointer title-hint"
            title="Keluar Akun"
          >
            <span className="material-symbols-outlined text-lg block">logout</span>
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Card 1 */}
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm relative overflow-hidden flex flex-col justify-between min-h-[140px] group hover:border-amber-500/20 transition-all">
          <div className="flex items-start justify-between">
            <div className="p-2 bg-amber-50 text-amber-800 rounded-lg group-hover:scale-110 transition-transform">
              <School className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full flex items-center gap-0.5">
              <TrendingUp className="w-3 h-3" />
              <span>3 Kelas</span>
            </span>
          </div>
          <div>
            <p className="text-[28px] font-extrabold text-slate-800 leading-tight">SDN 1 Jawi</p>
            <p className="text-xs text-slate-500 mt-1">Kelas Tingkat IV</p>
          </div>
          <div className="absolute right-0 bottom-0 translate-x-2 translate-y-2 opacity-[0.03] text-stone-900 text-7xl font-sans font-black select-none pointer-events-none">
            IV
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm relative overflow-hidden flex flex-col justify-between min-h-[140px] group hover:border-amber-500/20 transition-all">
          <div className="flex items-start justify-between">
            <div className="p-2 bg-emerald-50 text-emerald-800 rounded-lg group-hover:scale-110 transition-transform">
              <Users className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-medium text-slate-400">Aktif</span>
          </div>
          <div>
            <p className="text-3xl font-extrabold text-slate-800 leading-tight">{totalStudents} Siswa</p>
            <p className="text-xs text-slate-500 mt-1">Siswa Terdaftar</p>
          </div>
          <div className="absolute right-0 bottom-0 translate-x-2 translate-y-2 opacity-[0.03] text-stone-900 text-7xl font-sans font-black select-none pointer-events-none">
            ꦯ
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm relative overflow-hidden flex flex-col justify-between min-h-[140px] group hover:border-amber-500/20 transition-all">
          <div className="flex items-start justify-between">
            <div className="p-2 bg-sky-50 text-sky-800 rounded-lg group-hover:scale-110 transition-transform">
              <Award className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-medium text-sky-600 bg-sky-50 px-2 py-0.5 rounded-full">
              Koreksi AI
            </span>
          </div>
          <div>
            <p className="text-3xl font-extrabold text-slate-800 leading-tight">{averageScore}%</p>
            <p className="text-xs text-slate-500 mt-1">Rerata Nilai Menulis</p>
          </div>
          <div className="absolute right-0 bottom-0 translate-x-2 translate-y-2 opacity-[0.03] text-stone-900 text-7xl font-sans font-black select-none pointer-events-none">
            ꦲ
          </div>
        </div>
      </div>

      {/* Main Grid: Bento Cards Left, Recent Activities Right */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Bento Board Navigation (2 cols equivalent) */}
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-sm font-bold text-slate-500 tracking-wider uppercase">Menu & Fitur Pembelajaran</h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Primary Bento: Koreksi Tulisan */}
            <button 
              onClick={() => handleNav('koreksi')}
              className="sm:col-span-2 bg-gradient-to-br from-amber-800 via-amber-900 to-emerald-950 text-white p-6 rounded-2xl border border-amber-900/10 shadow-md hover:shadow-lg transition-all group relative overflow-hidden text-left cursor-pointer"
            >
              <div className="absolute right-0 bottom-0 translate-x-4 translate-y-4 opacity-10 font-black javanese-font text-9xl select-none pointer-events-none">
                ꦲꦏ꧀ꦱꦫ
              </div>
              
              <div className="relative z-10 space-y-4 h-full flex flex-col justify-between">
                <div className="flex justify-between items-center">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center border border-white/15">
                    <span className="material-symbols-outlined text-amber-300 text-2xl">draw</span>
                  </div>
                  <span className="px-3 py-1 bg-amber-500 text-stone-950 font-bold text-[10px] tracking-wider rounded-full uppercase">
                    KOREKSI AI AKTIF
                  </span>
                </div>
                
                <div className="space-y-1">
                  <h4 className="text-xl font-extrabold text-white">Korektor Aksara Jawa AI</h4>
                  <p className="text-xs text-stone-200 leading-relaxed max-w-md">
                    Evaluasi otomatis tulisan tangan siswa dengan memfoto rekap kertas tugas, 
                    atau menggunakan kanvas coretan digital langsung di layar!
                  </p>
                </div>
                
                <div className="flex items-center gap-1.5 text-xs text-amber-300 font-semibold group-hover:gap-2.5 transition-all mt-4 pt-4 border-t border-white/5">
                  <span>Mulai Koreksi Sekarang</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </button>

            {/* Sub Bento 1: Materi Carakan */}
            <button 
              onClick={() => handleNav('materi')}
              className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:border-amber-500/20 transition-all text-left group cursor-pointer flex flex-col justify-between min-h-[180px]"
            >
              <div className="flex items-start justify-between">
                <div className="p-3 bg-amber-50 text-amber-800 rounded-xl group-hover:scale-110 transition-transform">
                  <BookOpen className="w-5 h-5" />
                </div>
                <span className="text-[10px] bg-slate-50 text-slate-500 font-bold px-2 py-0.5 rounded-full">Carakan</span>
              </div>
              <div className="space-y-1 mt-4">
                <h4 className="text-sm font-bold text-slate-800">Materi & Flashcard</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Audio & visual huruf Carakan lengkap, contoh kosakata, dan pedoman pelafalan.
                </p>
              </div>
              <div className="flex items-center gap-1 text-xs text-amber-800 font-bold mt-4 pt-3 border-t border-slate-50">
                <span>Pelajari Buku</span>
                <ChevronRight className="w-4 h-4 text-amber-700" />
              </div>
            </button>

            {/* Sub Bento 2: Latihan Soal */}
            <button 
              onClick={() => handleNav('kuis')}
              className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:border-amber-500/20 transition-all text-left group cursor-pointer flex flex-col justify-between min-h-[180px]"
            >
              <div className="flex items-start justify-between">
                <div className="p-3 bg-emerald-50 text-emerald-800 rounded-xl group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-xl">extension</span>
                </div>
                <span className="text-[10px] bg-emerald-50 text-emerald-700 font-bold px-2 py-0.5 rounded-full">Kuis Mini</span>
              </div>
              <div className="space-y-1 mt-4">
                <h4 className="text-sm font-bold text-slate-800">Uji Pemahaman Siswa</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Latihan soal tebak aksara dengan feed musik gamelan interaktif untuk siswa belajar di rumah.
                </p>
              </div>
              <div className="flex items-center gap-1 text-xs text-emerald-800 font-bold mt-4 pt-3 border-t border-slate-50">
                <span>Main Kuis</span>
                <ChevronRight className="w-4 h-4 text-emerald-600" />
              </div>
            </button>

            {/* Sub Bento 3: Riwayat Kelas */}
            <button 
              onClick={() => handleNav('riwayat')}
              className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:border-amber-500/20 transition-all text-left group cursor-pointer flex flex-col justify-between min-h-[180px]"
            >
              <div className="flex items-start justify-between">
                <div className="p-3 bg-sky-50 text-sky-800 rounded-xl group-hover:scale-110 transition-transform">
                  <History className="w-5 h-5" />
                </div>
                <span className="text-[10px] bg-slate-50 text-slate-500 font-bold px-2 py-0.5 rounded-full">Database</span>
              </div>
              <div className="space-y-1 mt-4">
                <h4 className="text-sm font-bold text-slate-800">Arsip Hasil Koreksi</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Mencari dan memfilter evaluasi tulisan tangan murid serta mengunduh hasil ulasan.
                </p>
              </div>
              <div className="flex items-center gap-1 text-xs text-sky-800 font-bold mt-4 pt-3 border-t border-slate-50">
                <span>Cari Riwayat</span>
                <ChevronRight className="w-4 h-4 text-sky-600" />
              </div>
            </button>

            {/* Sub Bento 4: Pusat Bantuan */}
            <button 
              onClick={() => handleNav('bantuan')}
              className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:border-amber-500/20 transition-all text-left group cursor-pointer flex flex-col justify-between min-h-[180px]"
            >
              <div className="flex items-start justify-between">
                <div className="p-3 bg-purple-50 text-purple-800 rounded-xl group-hover:scale-110 transition-transform">
                  <HelpCircle className="w-5 h-5" />
                </div>
                <span className="text-[10px] bg-slate-50 text-slate-500 font-bold px-2 py-0.5 rounded-full">Informasi</span>
              </div>
              <div className="space-y-1 mt-4">
                <h4 className="text-sm font-bold text-slate-800">Panduan Mengajar</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Kamus cepat pengajar, instruksi modul, dan jalur pengaduan langsung tim teknis.
                </p>
              </div>
              <div className="flex items-center gap-1 text-xs text-purple-800 font-bold mt-4 pt-3 border-t border-slate-50">
                <span>Baca Panduan</span>
                <ChevronRight className="w-4 h-4 text-purple-600" />
              </div>
            </button>

          </div>
        </div>

        {/* Right Panel: Pending Class Activity Feed */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-500 tracking-wider uppercase">Setoran Terakhir Siswa</h3>
            <button 
              onClick={() => handleNav('riwayat')} 
              className="text-xs text-amber-800 hover:underline font-semibold flex items-center gap-0.5"
            >
              <span>Semua</span>
              <span className="material-symbols-outlined text-[10px]">arrow_outward</span>
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 space-y-4">
            
            {recentRecords.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-xs text-slate-400">Belum ada riwayat pengerjaan murid.</p>
              </div>
            ) : (
              recentRecords.map((item) => (
                <div 
                  key={item.id}
                  onClick={() => onSelectRecord(item)}
                  className="flex items-center justify-between p-3.5 bg-slate-50 hover:bg-amber-50/50 rounded-xl border border-slate-100 hover:border-amber-200/50 cursor-pointer transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-amber-100 text-amber-800 text-xs font-bold flex items-center justify-center">
                      {item.avatar}
                    </div>
                    <div className="text-left space-y-0.5">
                      <h4 className="text-xs font-bold text-slate-700 leading-none group-hover:text-amber-900">{item.name}</h4>
                      <p className="text-[10px] text-slate-400 leading-none">{item.classGroup}</p>
                      <div className="flex items-center gap-1.5 mt-1.5">
                        <span className="text-[9px] text-amber-800 font-semibold bg-amber-50 px-1.5 py-0.2 rounded border border-amber-100">
                          {item.latinKey}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right space-y-1">
                    <div className={`text-xs font-extrabold ${item.score >= 85 ? 'text-emerald-700' : item.score >= 70 ? 'text-amber-700' : 'text-red-600'}`}>
                      {item.score} / 100
                    </div>
                    <div className="text-[9px] text-slate-400 font-mono italic">
                      {item.date}
                    </div>
                  </div>
                </div>
              ))
            )}

            <div className="relative pt-4 border-t border-dashed border-slate-200">
              <div className="bg-gradient-to-r from-amber-50 to-amber-100 p-4 rounded-xl border border-amber-100 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-amber-900 text-lg">lightbulb</span>
                  <p className="text-xs font-bold text-amber-900">Tips Mengajar Hari ini</p>
                </div>
                <p className="text-[11px] text-amber-800/95 leading-relaxed">
                  Ketika siswa menghadapi kesulitan menulis lekukan aksara 'Ja' (ꦗ), cobalah memvisualisasikannya sebagai tumpukan daun bergelombang.
                </p>
              </div>
            </div>
            
          </div>
        </div>

      </div>

    </div>
  );
}
