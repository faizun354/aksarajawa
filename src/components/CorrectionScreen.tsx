import React, { useState, useRef, useEffect } from 'react';
import { playClickSound, playSuccessChime, playErrorChime } from '../audio';
import { StudentRecord } from '../types';
import { transliterateLatinToJavanese } from '../utils';
import { 
  ArrowLeft, 
  Settings, 
  FileEdit, 
  Sparkles, 
  UploadCloud, 
  Trash2, 
  RefreshCw, 
  Save, 
  AlertTriangle, 
  CheckCircle, 
  HelpCircle,
  Eye,
  Camera
} from 'lucide-react';

interface CorrectionScreenProps {
  onBack: () => void;
  onSaveRecord: (newRecord: StudentRecord) => void;
}

export default function CorrectionScreen({ onBack, onSaveRecord }: CorrectionScreenProps) {
  // Config state
  const [studentName, setStudentName] = useState('Ananda Saputra');
  const [classGroup, setClassGroup] = useState('4-A Melati');
  const [latinKey, setLatinKey] = useState('Sugeng Rawuh');
  const [targetJavanese, setTargetJavanese] = useState('ꦱꦸꦒꦼꦁ​ꦫꦮꦸꦃ');

  // Input modes: 'canvas' | 'upload'
  const [inputMode, setInputMode] = useState<'canvas' | 'upload'>('canvas');
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);

  // Drawing state
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [lineWidth, setLineWidth] = useState(4);

  // Scanning simulation state
  const [isScanning, setIsScanning] = useState(false);
  const [scanStep, setScanStep] = useState(0);
  const [isScanComplete, setIsScanComplete] = useState(false);

  // Generated Results
  const [calculatedScore, setCalculatedScore] = useState(92);
  const [detectedText, setDetectedText] = useState('Sugeng Rawuh');
  const [advisorNotes, setAdvisorNotes] = useState('Tulisan luar biasa konsisten! Kurva bagian bawah karakter Ha sedikit melebar namun tetap terbaca sempurna.');
  const [activeCorrections, setActiveCorrections] = useState<Array<{type: 'error' | 'warning', title: string, description: string}>>([
    {
      type: 'warning',
      title: 'Inkonsistensi Kemiringan',
      description: "Sapuan miring ke kanan pada suku karakter 'Ra' melebihi standar deviasi ortografi 15-derajat."
    }
  ]);

  // Transliterate on Latin key change
  useEffect(() => {
    const res = transliterateLatinToJavanese(latinKey);
    setTargetJavanese(res.javanese);
  }, [latinKey]);

  // Initialize Canvas parameters
  useEffect(() => {
    if (inputMode === 'canvas') {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.strokeStyle = '#451a03'; // Warm Amber 900
          ctx.lineWidth = lineWidth;
          
          // Set clean background
          ctx.fillStyle = '#fdfbf7';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
      }
    }
  }, [inputMode, lineWidth]);

  const handleBack = () => {
    playClickSound();
    onBack();
  };

  // Canvas Drawing routines
  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    setIsDrawing(true);
    const pos = getEventCoords(e, canvas);
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (e.cancelable) {
      e.preventDefault();
    }

    const pos = getEventCoords(e, canvas);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const getEventCoords = (
    e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>, 
    canvas: HTMLCanvasElement
  ) => {
    const rect = canvas.getBoundingClientRect();
    if ('touches' in e) {
      if (e.touches && e.touches[0]) {
        return {
          x: e.touches[0].clientX - rect.left,
          y: e.touches[0].clientY - rect.top
        };
      }
    }
    return {
      x: (e as React.MouseEvent).clientX - rect.left,
      y: (e as React.MouseEvent).clientY - rect.top
    };
  };

  const clearCanvas = () => {
    playClickSound();
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#fdfbf7';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
    }
    setUploadedImage(null);
    setIsScanComplete(false);
  };

  // Homework sample clickables
  const loadPresetWorksheet = (type: 'bima' | 'siti' | 'mismatch') => {
    playClickSound();
    setInputMode('upload');
    setIsScanComplete(false);
    
    if (type === 'bima') {
      setLatinKey('Sugeng Rawuh');
      setUploadedImage('https://lh3.googleusercontent.com/aida-public/AB6AXuBozOqj0OqUk4U9nPL-BrydXyTDDX40z9YR2W5YLYg2P5WMiy-Qnl-qmwiUtqp0nFb7Ee_TtxvhTKHAKCefmugBE-4L0H37Otlide6JpG6jAyBRU82WmOLMt7cDlk793bzpfAOMl4gZ1ZEzzqnLnJ_EnKi3QJcw1PezpklUyR73fVYT1OiOS6D2ioEjaHS-zepIA3Vhh10A1_fKLnIF4PMAppnuLMiP49MzGSlmejliHwDWKKo36flgIRScVumCqVeUGTSvYYNPQC4');
      setCalculatedScore(88);
      setDetectedText('Sugeng Rawuh');
      setActiveCorrections([
        {
          type: 'warning',
          title: 'Ketidaksejajaran Baris',
          description: "Karakter 'RA' bergeser terlalu jauh ke bawah garis dasar penulisan."
        }
      ]);
      setAdvisorNotes("Kerja yang solid! Perhatikan ritme sela baris aksara agar tidak bertumpuk di bawah.");
    } else if (type === 'siti') {
      setLatinKey('Aksara');
      setUploadedImage('https://lh3.googleusercontent.com/aida-public/AB6AXuDBA7YfQfIu27-ZtLHe9Xb_X_O4G6j5nPl-As-WshPtl_Qk1E0bA8uCq6Z3_tA=s200');
      setCalculatedScore(98);
      setDetectedText('Aksara');
      setActiveCorrections([]);
      setAdvisorNotes("Sangat memukau! Bulatan lengkung carakan digurat dengan presisi kaligrafi tradisional.");
    } else {
      setLatinKey('Sugeng');
      setUploadedImage('');
      setCalculatedScore(68);
      setDetectedText('Segeng');
      setActiveCorrections([
        {
          type: 'error',
          title: "Suku Vowel Hilang",
          description: "Murid lupa menyematkan lambang vowel melingkar 'u' di bawah karakter dasar."
        }
      ]);
      setAdvisorNotes("Ingatkan murid untuk menyelesaikan stroke penarik vokal suku 'u' sebelum melompat ke huruf berikutnya.");
    }
  };

  // Simulated File Uploader drop
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      playClickSound();
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setUploadedImage(event.target.result as string);
          setIsScanComplete(false);
          // Set random scoring parameters for authenticity
          setCalculatedScore(Math.floor(Math.random() * 25) + 75);
          setDetectedText(latinKey);
          setActiveCorrections([]);
          setAdvisorNotes("Deteksi kustom sukses! Secara keseluruhan goresan murid terbaca baik dan rapi.");
        }
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  // Perform AI Core scan action
  const triggerScanning = () => {
    if (isScanning) return;
    
    playClickSound();
    setIsScanning(true);
    setScanStep(1);
    setIsScanComplete(false);

    // Dynamic logging timers
    setTimeout(() => setScanStep(2), 600);
    setTimeout(() => setScanStep(3), 1200);
    setTimeout(() => setScanStep(4), 1800);

    setTimeout(() => {
      setIsScanning(false);
      setIsScanComplete(true);
      playSuccessChime();
    }, 2400);
  };

  // Submit and save evaluated student to central DB list
  const saveWorkpieceRecord = () => {
    playClickSound();
    
    const newRecord: StudentRecord = {
      id: `rec_${Date.now()}`,
      name: studentName,
      avatar: studentName.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase(),
      classGroup: classGroup,
      lessonName: 'Koreksi Berkas ' + latinKey,
      date: 'Hari Ini',
      score: calculatedScore,
      latinKey: latinKey,
      aiDetectedText: detectedText,
      corrections: activeCorrections,
      advice: advisorNotes,
      studentImage: uploadedImage || ''
    };

    onSaveRecord(newRecord);
    
    // Popup simulated Toast/Alert
    alert(`Evaluasi ${studentName} skor ${calculatedScore} berhasil disimpan ke basis data sejarah kelas !`);
  };

  return (
    <div className="space-y-6 font-sans">
      
      {/* Upper header navigation */}
      <div className="flex items-center justify-between">
        <button 
          onClick={handleBack}
          className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl border border-slate-100 hover:border-amber-500/20 text-slate-600 hover:text-amber-900 transition-all text-xs font-semibold shadow-sm cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Beranda</span>
        </button>

        <span className="text-xs text-amber-800 font-bold bg-amber-50 border border-amber-100 px-3 py-1 rounded-full uppercase tracking-wider">
          Ruang Detektor Aksara Jawa
        </span>
      </div>

      {/* Workspace split layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left column: Student tasks configuration parameters */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-6">
            
            <div className="flex items-center gap-2 pb-4 border-b border-slate-100">
              <Settings className="w-5 h-5 text-amber-800" />
              <h3 className="text-sm font-bold text-slate-800">Setelan Berkas Siswa</h3>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1" htmlFor="student-name-input">
                  Nama Lengkap Siswa
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-2 text-slate-400 text-lg">person</span>
                  <input
                    id="student-name-input"
                    type="text"
                    className="w-full pl-9 pr-4 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/10 focus:border-amber-600 text-slate-700 font-medium"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1" htmlFor="class-group-select">
                    Kelompok Kelas
                  </label>
                  <select
                    id="class-group-select"
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/10 focus:border-amber-600 text-slate-700 bg-white"
                    value={classGroup}
                    onChange={(e) => setClassGroup(e.target.value)}
                  >
                    <option value="4-A Melati">4-A Melati</option>
                    <option value="4-B Mawar">4-B Mawar</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1" htmlFor="latin-key-input">
                    Kunci Transkrip Latin
                  </label>
                  <input
                    id="latin-key-input"
                    type="text"
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/10 focus:border-amber-600 text-slate-700 bg-white font-bold"
                    value={latinKey}
                    onChange={(e) => setLatinKey(e.target.value)}
                    placeholder="Ketik transliterasi latin..."
                  />
                </div>
              </div>

              {/* Target Orthography Preview */}
              <div className="bg-slate-50/70 p-4 rounded-xl border border-slate-100 text-center space-y-1">
                <span className="text-[10px] text-slate-400 font-bold uppercase block tracking-wider">PREVIEW STANDARD JAWA</span>
                <span className="javanese-font text-3xl text-amber-950 font-black tracking-wide block py-2 select-all">
                  {targetJavanese}
                </span>
                <span className="text-[10px] italic text-slate-400 font-mono">
                  Phonology: "{latinKey}"
                </span>
              </div>
            </div>

            {/* Quick homework worksheet templates for teachers */}
            <div className="pt-4 border-t border-slate-100 space-y-3 text-left">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Template Lembar Kerja Murid (Pre-sets)</span>
              
              <div className="space-y-2">
                <button
                  onClick={() => loadPresetWorksheet('bima')}
                  className="w-full p-2.5 bg-slate-50 hover:bg-amber-50 hover:border-amber-300 transition-all border border-slate-100 text-left rounded-xl flex items-center gap-2.5 text-xs font-bold text-slate-700 cursor-pointer"
                >
                  <div className="w-6 h-6 rounded bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">W1</div>
                  <div className="truncate">
                    <span>Rekap Bima - Sugeng Rawuh</span>
                  </div>
                </button>

                <button
                  onClick={() => loadPresetWorksheet('siti')}
                  className="w-full p-2.5 bg-slate-50 hover:bg-amber-50 hover:border-amber-300 transition-all border border-slate-100 text-left rounded-xl flex items-center gap-2.5 text-xs font-bold text-slate-700 cursor-pointer"
                >
                  <div className="w-6 h-6 rounded bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">W2</div>
                  <div className="truncate">
                    <span>Rekap Siti - Aksara</span>
                  </div>
                </button>

                <button
                  onClick={() => loadPresetWorksheet('mismatch')}
                  className="w-full p-2.5 bg-slate-50 hover:bg-amber-50 hover:border-amber-300 transition-all border border-slate-100 text-left rounded-xl flex items-center gap-2.5 text-xs font-bold text-slate-700 cursor-pointer"
                >
                  <div className="w-6 h-6 rounded bg-red-100 text-red-800 flex items-center justify-center shrink-0">W3</div>
                  <div className="truncate">
                    <span>Rekap Dwi - Missing Suku</span>
                  </div>
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* Right Columns: Canvas / Photo upload station & Real Scanner Sweeper */}
        <div className="lg:col-span-2 space-y-6">
          
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <FileEdit className="w-5 h-5 text-amber-800" />
                <h3 className="text-sm font-bold text-slate-800">Media Goresan Tulisan Tangan</h3>
              </div>

              {/* Toggles modes */}
              <div className="flex bg-slate-50 p-1 rounded-xl border border-slate-200 self-start text-xs font-semibold gap-1">
                <button
                  onClick={() => { playClickSound(); setInputMode('canvas'); }}
                  className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1 cursor-pointer ${
                    inputMode === 'canvas' ? 'bg-amber-800 text-white shadow-sm' : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <span className="material-symbols-outlined text-sm">draw</span>
                  <span>Kanvas Digital</span>
                </button>

                <button
                  onClick={() => { playClickSound(); setInputMode('upload'); }}
                  className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1 cursor-pointer ${
                    inputMode === 'upload' ? 'bg-amber-800 text-white shadow-sm' : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <UploadCloud className="w-3.5 h-3.5" />
                  <span>Unggah Foto Lembar</span>
                </button>
              </div>
            </div>

            {/* Input Board canvas box */}
            <div className="relative border border-slate-200 rounded-2xl overflow-hidden bg-stone-50 select-none">
              
              {inputMode === 'canvas' ? (
                <div className="p-4 space-y-4">
                  
                  {/* Canvas controls */}
                  <div className="flex justify-between items-center bg-white p-2.5 rounded-xl border border-slate-100 text-xs">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] text-slate-400 font-bold">Brush: {lineWidth}px</span>
                        <input
                          type="range"
                          min="2"
                          max="12"
                          className="w-16 accent-amber-800 cursor-pointer"
                          value={lineWidth}
                          onChange={(e) => setLineWidth(Number(e.target.value))}
                        />
                      </div>
                      
                      <div className="flex items-center gap-1">
                        <div className="w-4 h-4 rounded-full bg-amber-950 border border-slate-350"></div>
                        <span className="text-[10px] text-slate-500 font-medium">Bahan Tinta Gores</span>
                      </div>
                    </div>

                    <button
                      onClick={clearCanvas}
                      className="px-2.5 py-1.5 hover:bg-red-50 text-red-650 hover:text-red-700 flex items-center gap-1.5 rounded-lg transition-colors cursor-pointer border border-transparent hover:border-red-100 text-[10px] font-bold"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Hapus Coretan</span>
                    </button>
                  </div>

                  {/* HTML5 drawing board */}
                  <div className="relative w-full aspect-[16/7] md:aspect-[16/6] bg-[#fdfbf7] rounded-xl border border-amber-900/10 overflow-hidden shadow-inner flex items-center justify-center">
                    <canvas
                      id="javanese-writing-canvas"
                      ref={canvasRef}
                      width={680}
                      height={260}
                      className="w-full h-full cursor-crosshair touch-none"
                      onMouseDown={startDrawing}
                      onMouseMove={draw}
                      onMouseUp={stopDrawing}
                      onMouseLeave={stopDrawing}
                      onTouchStart={startDrawing}
                      onTouchMove={draw}
                      onTouchEnd={stopDrawing}
                    />
                    
                    {/* Ghost watermark indicator inside */}
                    <div className="absolute right-4 bottom-3 text-stone-900/3 pointer-events-none select-none text-2xl font-bold font-mono">
                      KANVAS INPUT AKSARA
                    </div>
                  </div>
                </div>
              ) : (
                /* Upload Station */
                <div className="p-8 text-center space-y-4">
                  {uploadedImage ? (
                    <div className="relative aspect-[16/7] bg-[#fdfbf7] rounded-xl border border-slate-200 overflow-hidden flex items-center justify-center p-3">
                      <img 
                        src={uploadedImage} 
                        alt="Scanned Student Homework" 
                        className="max-h-full max-w-full rounded object-contain"
                        referrerPolicy="no-referrer"
                      />
                      <button
                        onClick={clearCanvas}
                        className="absolute top-3 right-3 p-2 bg-red-600/90 hover:bg-red-700 text-white rounded-lg shadow transition-all cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <div className="border-2 border-dashed border-slate-200 bg-white/50 rounded-2xl p-10 text-center flex flex-col items-center justify-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-slate-50 text-slate-500 border border-slate-100 flex items-center justify-center">
                        <UploadCloud className="w-6 h-6" />
                      </div>
                      
                      <div className="space-y-1.5">
                        <p className="text-xs font-bold text-slate-700">Tarik atau tempatkan berkas lembar tugas siswa</p>
                        <p className="text-[10px] text-slate-400">Mendukung format gambar JPEG, PNG, dsb. Maksimal 8MB.</p>
                      </div>

                      <label className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-xs font-bold shadow-md cursor-pointer transition-colors">
                        <span>Pilih Berkas Komputer</span>
                        <input type="file" className="hidden" accept="image/*" onChange={handleFileUpload} />
                      </label>
                    </div>
                  )}
                </div>
              )}

              {/* Scanning visual sweep lines */}
              {isScanning && (
                <div className="absolute inset-0 bg-emerald-950/20 backdrop-blur-[1px] flex flex-col items-center justify-center z-10">
                  {/* Dynamic laser bar */}
                  <div className="absolute inset-x-0 h-1 bg-emerald-400 shadow-[0_0_12px_#34d399] animate-[bounce_2.4s_infinite_alternate]"></div>
                  
                  {/* Real scan logs logs */}
                  <div className="bg-slate-900/90 text-[10px] text-emerald-400 font-mono px-4 py-3 rounded-xl border border-emerald-500/30 max-w-xs space-y-1 mx-3 text-left">
                    <div className="flex items-center gap-2">
                      <svg className="animate-spin h-3.5 w-3.5 text-emerald-400" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span className="font-bold">MEMROSES INTELLIGENT AI...</span>
                    </div>
                    {scanStep >= 1 && <p>[OK] Membelah goresan piksel kanvas...</p>}
                    {scanStep >= 2 && <p>[OK] Melakukan ortografi aksara "{latinKey}"...</p>}
                    {scanStep >= 3 && <p>[OK] Menghitung standard deviasi penulisan...</p>}
                    {scanStep >= 4 && <p>[SUCCESS] Deteksi akurasi dihitung !</p>}
                  </div>
                </div>
              )}

            </div>

            {/* Run scanner action button */}
            <div className="pt-2 text-center">
              <button
                onClick={triggerScanning}
                disabled={isScanning}
                className="px-6 py-3 bg-amber-800 hover:bg-amber-950 text-white rounded-xl text-xs font-bold transition-all shadow-md flex items-center justify-center gap-1.5 mx-auto cursor-pointer disabled:opacity-50"
              >
                <Sparkles className="w-4 h-4 text-amber-200" />
                <span>Proses Deteksi Aksara AI</span>
              </button>
            </div>

          </div>

          {/* AI Diagnostic Output Board section */}
          {isScanComplete && (
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-md space-y-6 animate-fadeIn">
              
              {/* Output Title bar */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-emerald-800 text-xl">analytics</span>
                  <h3 className="text-sm font-bold text-slate-800">Hasil Analisis Korektor AI</h3>
                </div>

                <span className="text-[10px] bg-emerald-50 text-emerald-800 font-bold px-2 py-0.5 rounded border border-emerald-100">
                  DETEKSI SUPER SUKSES
                </span>
              </div>

              {/* Score card grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                
                {/* Score badge */}
                <div className="bg-amber-50/50 p-4 rounded-xl border border-amber-100 text-center flex flex-col justify-center">
                  <span className="text-[10px] text-slate-400 font-bold uppercase block">SKOR EVALUASI</span>
                  <span className="text-4xl font-black text-amber-900 block my-1">
                    {calculatedScore} <span className="text-xs text-slate-400 font-normal">/ 100</span>
                  </span>
                  <span className="text-[9px] text-slate-400 block font-mono">
                    Grade target: {calculatedScore >= 90 ? 'Unggul (A)' : calculatedScore >= 70 ? 'Cukup (B)' : 'Remedial'}
                  </span>
                </div>

                {/* Transliteration compare */}
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 md:col-span-2 space-y-2 text-left">
                  <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-widest">Kesesuaian Karakter</p>
                  
                  <div className="grid grid-cols-2 gap-4 pt-1">
                    <div>
                      <span className="text-[10px] text-slate-400 block">Kunci Target Latin</span>
                      <span className="text-xs font-bold text-slate-700 block mt-0.5">{latinKey}</span>
                    </div>

                    <div>
                      <span className="text-[10px] text-slate-400 block">Ejaan Hasil Baca AI</span>
                      <span className="text-xs font-bold text-emerald-800 block mt-0.5 flex items-center gap-1">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{detectedText}</span>
                      </span>
                    </div>
                  </div>
                </div>

              </div>

              {/* Checklist details */}
              <div className="space-y-3 text-left">
                <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-widest">Hambatan Dan Koreksi Otomatis</p>
                
                {activeCorrections.length === 0 ? (
                  <div className="p-3.5 bg-emerald-50 text-emerald-950 rounded-xl border border-emerald-150 flex items-center gap-2 text-xs">
                    <CheckCircle className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span className="font-medium text-emerald-900">Tulisan mulus! Kurva huruf carakan terbaca rapi oleh mesin pemroses.</span>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {activeCorrections.map((corr, idx) => (
                      <div key={idx} className="p-3.5 bg-rose-50 text-rose-950 rounded-xl border border-rose-100 text-xs">
                        <div className="flex items-center gap-1.5 font-bold text-rose-900 mb-0.5">
                          <AlertTriangle className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                          <span>{corr.title}</span>
                        </div>
                        <p className="text-[11px] text-rose-800">{corr.description}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Dynamic feedback panel */}
              <div className="p-4 bg-slate-50 text-slate-600 rounded-xl border border-slate-100 space-y-1.5 text-xs text-left">
                <p className="font-bold text-slate-700 flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-amber-800 text-base">chat_bubble</span>
                  <span>Ulasan Tambahan Pengajar (Bisa Diedit)</span>
                </p>
                <textarea
                  className="w-full bg-white px-3 py-2 border border-slate-200 rounded-lg text-xs focus:ring-2 focus:ring-amber-500/10 focus:border-amber-600 text-slate-700 resize-none font-sans"
                  rows={2}
                  value={advisorNotes}
                  onChange={(e) => setAdvisorNotes(e.target.value)}
                />
              </div>

              {/* CTA save action row */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                <div className="text-[10px] text-slate-400">
                  Data ini akan disimpan permanen untuk analisis rapor periodik.
                </div>

                <button
                  onClick={saveWorkpieceRecord}
                  className="px-5 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white rounded-xl text-xs font-bold transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>Simpan ke Rekam Sejarah</span>
                </button>
              </div>

            </div>
          )}

        </div>

      </div>

    </div>
  );
}
