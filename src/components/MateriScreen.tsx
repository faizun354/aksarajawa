import { useState } from 'react';
import { playClickSound, playSyllableSound } from '../audio';
import { JAVANESE_CHARACTERS } from '../data';
import { JavaneseCharacter } from '../types';
import { ArrowLeft, Volume2, BookOpen, PenTool, CheckCircle, HelpCircle } from 'lucide-react';

interface MateriScreenProps {
  onBack: () => void;
}

export default function MateriScreen({ onBack }: MateriScreenProps) {
  const [selectedChar, setSelectedChar] = useState<JavaneseCharacter>(JAVANESE_CHARACTERS[0]);

  const handleBack = () => {
    playClickSound();
    onBack();
  };

  const handlePlayAudio = (char: JavaneseCharacter) => {
    playSyllableSound(char.audioKey);
  };

  const handleSelectChar = (char: JavaneseCharacter) => {
    playClickSound();
    setSelectedChar(char);
    playSyllableSound(char.audioKey);
  };

  return (
    <div className="space-y-6 font-sans">
      
      {/* Header section with back button */}
      <div className="flex items-center justify-between">
        <button 
          onClick={handleBack}
          className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl border border-slate-100 hover:border-amber-500/20 text-slate-600 hover:text-amber-900 transition-all text-xs font-semibold shadow-sm cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Beranda</span>
        </button>
        
        <span className="text-xs text-amber-800 font-bold bg-amber-50 border border-amber-100 px-3 py-1 rounded-full flex items-center gap-1.5">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Pelajaran: Aksara Carakan / Nglegena</span>
        </span>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
        <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Kamus Visual & Syllable Guide</h2>
        <p className="text-xs text-slate-500 max-w-2xl">
          Klik pada masing-masing huruf Carakan di bawah untuk mendengarkan lafal tradisional Jawa (Saron pitch simulation), 
          ulasan filosofis kata, serta melihat petunjuk sapuan kuas penulisan murid.
        </p>
      </div>

      {/* Main split component */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Flashcard List */}
        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {JAVANESE_CHARACTERS.map((char) => {
              const isActive = selectedChar.id === char.id;
              return (
                <button
                  key={char.id}
                  onClick={() => handleSelectChar(char)}
                  className={`relative p-5 rounded-2xl border-2 transition-all flex flex-col justify-between h-[160px] text-left cursor-pointer ${
                    isActive 
                      ? 'bg-amber-50/75 border-amber-600 ring-2 ring-amber-500/10' 
                      : 'bg-white border-slate-100 hover:border-amber-700/20'
                  }`}
                >
                  <div className="flex justify-between items-start w-full">
                    <span className="text-[11px] font-bold text-slate-400 font-mono tracking-wider">
                      {char.latin}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handlePlayAudio(char);
                      }}
                      className={`p-1.5 rounded-lg transition-all ${
                        isActive ? 'bg-amber-700 text-amber-50 hover:bg-amber-800' : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                      }`}
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  
                  <div className="my-auto text-4xl font-extrabold text-slate-800 font-javanese text-center py-2">
                    {char.char}
                  </div>
                  
                  <div className="text-[11px] text-slate-400 capitalize flex items-center justify-between pt-2 border-t border-slate-50">
                    <span>Contoh: {char.exampleWord}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Educational Chart overview */}
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 space-y-4">
            <h3 className="text-sm font-bold text-slate-700">Skema Pengelompokan Aksara Lengkap</h3>
            <div className="text-xs text-slate-600 leading-relaxed space-y-3">
              <p>
                Aksara Jawa legena/carakan total terdiri dari 20 karakter primer. Masing-masing melambangkan satu suku kata terbuka berpola vokal /a/. Di portal ini kita memfokuskan pengerjaan 5 babak pertama (Ha-Na-Ca-Ra-Ka).
              </p>
              
              <div className="grid grid-cols-4 gap-2 pt-2 text-[11px]">
                <div className="bg-white p-2.5 rounded-lg border border-slate-100">
                  <span className="font-bold text-slate-700">Baris I (ꦲ ꦯ ꦕ ꦫ ꦏ)</span>
                  <div className="text-slate-400 mt-1">Hana Caraka: "Ada utusan"</div>
                </div>
                <div className="bg-white p-2.5 rounded-lg border border-slate-100 opacity-60">
                  <span className="font-bold text-slate-700">Baris II (ꦢ ꦠ ꦱ ꦮ ꦭ)</span>
                  <div className="text-slate-400 mt-1">Data Sawala: "Saling berselisih"</div>
                </div>
                <div className="bg-white p-2.5 rounded-lg border border-slate-100 opacity-60">
                  <span className="font-bold text-slate-700">Baris III (ꦪ ꦝ ꦗ ꦪ ꦚ)</span>
                  <div className="text-slate-400 mt-1">Padha Jayanya: "Sama-sama jaya"</div>
                </div>
                <div className="bg-white p-2.5 rounded-lg border border-slate-100 opacity-60">
                  <span className="font-bold text-slate-700">Baris IV (contents ꦒ ꦧ contents ꦔ)</span>
                  <div className="text-slate-400 mt-1">Maga Bathanga: "Surgalah mayatnya"</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right 1 Col: Stroke guides & Philosophical advice */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-6">
            <div className="flex items-center gap-2 pb-4 border-b border-slate-100">
              <PenTool className="w-5 h-5 text-amber-800" />
              <h3 className="text-sm font-bold text-slate-800">Sapuan Kuas "{selectedChar.latin}"</h3>
            </div>

            <div className="text-center py-6 bg-amber-50/30 rounded-xl border border-dashed border-amber-200/60 relative">
              <span className="font-javanese text-[120px] leading-none text-slate-800 select-none block">
                {selectedChar.char}
              </span>
              <span className="absolute bottom-2 right-3 text-[10px] text-amber-800 font-semibold uppercase tracking-wider">
                Aksara Nglegena
              </span>
            </div>

            {/* Stroke points directions */}
            <div className="space-y-4">
              <p className="text-xs font-bold text-slate-700">Alur Arah Menggambar</p>
              
              <div className="space-y-3">
                <div className="flex items-start gap-2 text-xs">
                  <span className="w-5 h-5 rounded-full bg-amber-100 text-amber-800 font-bold flex items-center justify-center shrink-0">1</span>
                  <div className="text-slate-600">
                    Mulai dari tiang kiri bawah, lengkungkan kurva ke atas lalu putar meluncur searah jarum jam.
                  </div>
                </div>

                <div className="flex items-start gap-2 text-xs">
                  <span className="w-5 h-5 rounded-full bg-amber-100 text-amber-800 font-bold flex items-center justify-center shrink-0">2</span>
                  <div className="text-slate-600">
                    Bentuk gelombang ganda ("Gunungan") di bagian tengah atas aksara secara simetris.
                  </div>
                </div>

                <div className="flex items-start gap-2 text-xs">
                  <span className="w-5 h-5 rounded-full bg-amber-100 text-amber-800 font-bold flex items-center justify-center shrink-0">3</span>
                  <div className="text-slate-600">
                    Bawa coretan turun miring menyerupai kait tajam di sisi paling kanan bawah.
                  </div>
                </div>
              </div>
            </div>

            {/* Filosofi Section */}
            <div className="p-4 bg-emerald-50 text-emerald-950 rounded-xl border border-emerald-100 space-y-2">
              <div className="flex items-center gap-1.5 font-bold text-xs text-emerald-900">
                <CheckCircle className="w-4 h-4 text-emerald-700" />
                <span>Ulasan Kultural & Contoh</span>
              </div>
              <p className="text-xs text-emerald-800/95 leading-relaxed">
                Kata contoh adalah <strong className="font-bold">"{selectedChar.exampleWord}"</strong> yang secara harafiah diterjemahkan sebagai <strong className="font-bold">"{selectedChar.exampleMeaning}"</strong>. 
                Huruf ini melambangkan filosofi kehidupan yang mendalam tentang eksistensi kesadaran jasmani dan rohani manusia Jawa.
              </p>
            </div>
            
          </div>
        </div>

      </div>

    </div>
  );
}
