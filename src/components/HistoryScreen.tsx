import { useState } from 'react';
import { playClickSound } from '../audio';
import { StudentRecord } from '../types';
import { ArrowLeft, Search, Filter, ShieldAlert, CheckCircle, Info, Calendar, User, Eye, X } from 'lucide-react';

interface HistoryScreenProps {
  onBack: () => void;
  records: StudentRecord[];
  selectedRecordId?: string | null;
  onClearSelectedId?: () => void;
}

export default function HistoryScreen({ 
  onBack, 
  records,
  selectedRecordId,
  onClearSelectedId
}: HistoryScreenProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [classFilter, setClassFilter] = useState('all');
  const [gradeFilter, setGradeFilter] = useState('all');
  const [activeDetail, setActiveDetail] = useState<StudentRecord | null>(
    selectedRecordId ? (records.find(r => r.id === selectedRecordId) || null) : null
  );

  const handleBack = () => {
    playClickSound();
    onBack();
  };

  const handleCloseDetail = () => {
    playClickSound();
    setActiveDetail(null);
    if (onClearSelectedId) {
      onClearSelectedId();
    }
  };

  const handleSelectDetail = (rec: StudentRecord) => {
    playClickSound();
    setActiveDetail(rec);
  };

  // Filter records
  const filteredRecords = records.filter(rec => {
    const matchesSearch = rec.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          rec.latinKey.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesClass = classFilter === 'all' || rec.classGroup === classFilter;
    
    let matchesGrade = true;
    if (gradeFilter === 'high') {
      matchesGrade = rec.score >= 90;
    } else if (gradeFilter === 'medium') {
      matchesGrade = rec.score >= 70 && rec.score < 90;
    } else if (gradeFilter === 'low') {
      matchesGrade = rec.score < 70;
    }

    return matchesSearch && matchesClass && matchesGrade;
  });

  return (
    <div className="space-y-6 font-sans relative">
      
      {/* Header section with back button */}
      <div className="flex items-center justify-between">
        <button 
          onClick={handleBack}
          className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl border border-slate-100 hover:border-amber-500/20 text-slate-600 hover:text-amber-900 transition-all text-xs font-semibold shadow-sm cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Beranda</span>
        </button>
        
        <span className="text-xs text-sky-800 font-bold bg-sky-50 border border-sky-100 px-3 py-1 rounded-full uppercase">
          Database Nilai Siswa
        </span>
      </div>

      {/* Main Grid: Left Side Table, Right Side Detail Card (flexible/responsive) */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Table + Filter Column (Takes 2 cols on wide screen) */}
        <div className="xl:col-span-2 space-y-4">
          
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
            <h2 className="text-xl font-bold text-slate-800 tracking-tight">Katalog Evaluasi Murid</h2>
            
            {/* Filter toolbelt */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
              
              {/* Search Bar */}
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  placeholder="Cari nama siswa atau kata sandi..."
                  className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-600 transition-all text-slate-700"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              {/* Class Selector Filter */}
              <div className="relative">
                <select
                  className="w-full pl-3 pr-8 py-2.5 bg-white border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-600 appearance-none text-slate-705"
                  value={classFilter}
                  onChange={(e) => setClassFilter(e.target.value)}
                >
                  <option value="all">Semua Kelompok Kelas</option>
                  <option value="4-A Melati">4-A Melati</option>
                  <option value="4-B Mawar">4-B Mawar</option>
                </select>
                <Filter className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-3.5 pointer-events-none" />
              </div>

              {/* Grade ranges Filter */}
              <div className="relative">
                <select
                  className="w-full pl-3 pr-8 py-2.5 bg-white border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-600 appearance-none text-slate-705"
                  value={gradeFilter}
                  onChange={(e) => setGradeFilter(e.target.value)}
                >
                  <option value="all">Semua Rentang Nilai</option>
                  <option value="high">Sempurna / Unggul (≥ 90)</option>
                  <option value="medium">Cukup Baik (70-89)</option>
                  <option value="low">Butuh Latihan Lebih (&lt; 70)</option>
                </select>
                <Filter className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-3.5 pointer-events-none" />
              </div>

            </div>
          </div>

          {/* Records list card container */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            {filteredRecords.length === 0 ? (
              <div className="text-center py-16 space-y-2">
                <span className="material-symbols-outlined text-4xl text-slate-300">search_off</span>
                <p className="text-xs text-slate-400 font-bold">Tidak ada kecocokan rekam data kelas</p>
                <p className="text-[11px] text-slate-400">Silakan sesuaikan filter pencarian atau masukan nama baru.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-100 text-slate-500 font-bold">
                      <th className="p-4">Murid / Kelas</th>
                      <th className="p-4">Tanggal Setor</th>
                      <th className="p-4">Tugas / Bacaan Pelajaran</th>
                      < th className="p-4">Koreksi Penilaian</th>
                      <th className="p-4 text-center">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {filteredRecords.map((rec) => {
                      const isActive = activeDetail?.id === rec.id;
                      return (
                        <tr 
                          key={rec.id}
                          className={`hover:bg-amber-50/20 transition-colors ${isActive ? 'bg-amber-50/50' : ''}`}
                        >
                          <td className="p-4">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-lg bg-amber-500 text-stone-900 font-extrabold text-xs flex items-center justify-center shrink-0">
                                {rec.avatar}
                              </div>
                              <div className="flex flex-col text-left">
                                <span className="font-bold text-slate-700">{rec.name}</span>
                                <span className="text-[10px] text-slate-400">{rec.classGroup}</span>
                              </div>
                            </div>
                          </td>
                          <td className="p-4 text-slate-500 whitespace-nowrap">
                            {rec.date}
                          </td>
                          <td className="p-4 text-left">
                            <div className="flex flex-col">
                              <span className="font-bold text-slate-700">{rec.latinKey}</span>
                              <span className="text-[10px] text-slate-400 font-mono italic">{rec.lessonName}</span>
                            </div>
                          </td>
                          <td className="p-4">
                            <div className="flex items-center gap-2">
                              <span className={`text-[12px] font-black ${
                                rec.score >= 90 ? 'text-emerald-700' : rec.score >= 70 ? 'text-amber-800' : 'text-rose-600'
                              }`}>
                                {rec.score} / 100
                              </span>
                              {rec.corrections.length > 0 ? (
                                <span className="flex items-center gap-0.5 text-[9px] bg-rose-50 text-rose-700 px-1.5 py-0.2 rounded border border-rose-100 font-semibold">
                                  {rec.corrections.length} Kesalahan
                                </span>
                              ) : (
                                <span className="flex items-center gap-0.5 text-[9px] bg-emerald-50 text-emerald-800 px-1.5 py-0.2 rounded border border-emerald-100 font-bold">
                                  Sempurna
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="p-4 text-center">
                            <button
                              onClick={() => handleSelectDetail(rec)}
                              className="px-3 py-1.5 bg-slate-50 hover:bg-amber-100 border border-slate-200 text-slate-700 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1 mx-auto"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              <span>Lihat</span>
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Detailed Examination Card Overlay or Right Panel */}
        <div className="space-y-4">
          {activeDetail ? (
            <div className="bg-white border border-slate-100 rounded-2xl shadow-md p-6 space-y-6 relative sticky top-6">
              
              {/* Card Header */}
              <div className="flex items-start justify-between pb-4 border-b border-slate-100">
                <div className="space-y-0.5 text-left">
                  <div className="text-[10px] text-amber-800 font-bold uppercase tracking-wider">DETAIL EVALUASI AKSARA</div>
                  <h3 className="text-base font-bold text-slate-800">{activeDetail.name}</h3>
                  <p className="text-[10px] text-slate-400">{activeDetail.classGroup} ● {activeDetail.date}</p>
                </div>
                <button
                  onClick={handleCloseDetail}
                  className="p-1.5 bg-slate-50 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-slate-700 border border-slate-100 transition-all cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Score indicators */}
              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                  <span className="text-[10px] text-slate-400 font-bold uppercase block">SKOR TOTAL</span>
                  <span className={`text-2xl font-black block mt-0.5 ${
                    activeDetail.score >= 90 ? 'text-emerald-700' : activeDetail.score >= 70 ? 'text-amber-800' : 'text-rose-600'
                  }`}>
                    {activeDetail.score}
                  </span>
                </div>
                
                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                  <span className="text-[10px] text-slate-400 font-bold uppercase block">AKURASI DETEKSI</span>
                  <span className="text-2xl font-black text-slate-800 block mt-0.5">
                    {activeDetail.score >= 95 ? '98%' : activeDetail.score >= 80 ? '91%' : '76%'}
                  </span>
                </div>
              </div>

              {/* Target Latin Keys vs Detected Tracing */}
              <div className="space-y-3 font-sans">
                <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-widest">Komersialisasi Aksara</p>
                
                <div className="p-4 bg-amber-50/30 rounded-xl border border-dashed border-amber-200/50 space-y-3 text-center">
                  <div className="text-slate-400 text-[10px]">Ekspektasi Standard:</div>
                  <span className="javanese-font text-3xl text-emerald-950 tracking-wide font-black block">
                    {activeDetail.id === 'rec_1' ? 'ꦱꦸꦒꦼꦁ​ꦫꦮꦸꦃ' : activeDetail.id === 'rec_2' ? 'ꦲꦏ꧀ꦱꦫ' : activeDetail.id === 'rec_3' ? 'ꦱꦸꦒꦼꦁ' : 'ꦏꦭ'}
                  </span>
                  
                  <div className="text-slate-400 text-[10px] pt-1.5 border-t border-dashed border-amber-100">
                    Hasil Goresan Siswa (Tersorot AI):
                  </div>
                  {activeDetail.studentImage ? (
                    <img 
                      src={activeDetail.studentImage} 
                      alt="Student Handwriting Workpiece" 
                      className="mx-auto my-1 border border-stone-200 max-h-[140px] rounded object-contain bg-white p-2"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="h-28 bg-slate-100 rounded-lg flex items-center justify-center border border-slate-200">
                      <span className="material-symbols-outlined text-3xl text-slate-400">draw</span>
                      <span className="text-[10px] text-slate-500 font-mono ml-2">Coretan Digital Kanvas</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Error logs analysis */}
              <div className="space-y-3 text-left">
                <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-widest">Temuan Kesalahan Penulisan</p>
                
                {activeDetail.corrections.length === 0 ? (
                  <div className="p-3.5 bg-emerald-50 text-emerald-950 rounded-xl border border-emerald-100 flex items-center gap-2 text-xs">
                    <CheckCircle className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span className="font-medium text-emerald-900">Tulisan mulus! Tidak ada cacat anatomi aksara terdeteksi.</span>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {activeDetail.corrections.map((corr, idx) => (
                      <div key={idx} className="p-3 bg-rose-50 text-rose-950 rounded-xl border border-rose-100 text-xs">
                        <div className="flex items-center gap-1.5 font-bold text-rose-900 mb-0.5">
                          <ShieldAlert className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                          <span>{corr.title}</span>
                        </div>
                        <p className="text-[11px] text-rose-800">{corr.description}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Pedagogical recommendation advice */}
              <div className="p-4 bg-slate-50 text-slate-600 rounded-xl border border-slate-100 space-y-1.5 text-xs text-left">
                <div className="flex items-center gap-1.5 font-bold text-slate-700">
                  <Info className="w-3.5 h-3.5 text-amber-800 shrink-0" />
                  <span>Saran Guru & Tindak Lanjut</span>
                </div>
                <p className="text-[11px] text-slate-500 leading-relaxed italic">
                  "{activeDetail.advice}"
                </p>
              </div>

            </div>
          ) : (
            <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl p-10 text-center text-slate-500 space-y-3 py-24">
              <span className="material-symbols-outlined text-4xl text-slate-300 block">info</span>
              <p className="text-xs font-bold text-slate-400 uppercase">Periksa Profil Siswa</p>
              <p className="text-[11px] text-slate-400 max-w-[200px] mx-auto leading-relaxed">
                Pilihlah salah satu siswa dari katalog tabel di sebelah kiri untuk me-review lembar koreksi tulisan tangan.
              </p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
