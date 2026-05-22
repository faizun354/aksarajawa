import { useState } from 'react';
import { playClickSound, playSuccessChime, playErrorChime } from '../audio';
import { QUIZ_QUESTIONS } from '../data';
import { ArrowLeft, Award, CheckCircle2, XCircle, RefreshCw, Star } from 'lucide-react';

interface KuisScreenProps {
  onBack: () => void;
}

export default function KuisScreen({ onBack }: KuisScreenProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];

  const handleBack = () => {
    playClickSound();
    onBack();
  };

  const handleOptionClick = (option: string) => {
    if (isAnswered) return;
    
    setSelectedOption(option);
    setIsAnswered(true);
    
    const isCorrect = option === currentQuestion.correctAnswer;
    if (isCorrect) {
      playSuccessChime();
      setScore((prev) => prev + 100);
    } else {
      playErrorChime();
    }
  };

  const handleNext = () => {
    playClickSound();
    setSelectedOption(null);
    setIsAnswered(false);

    if (currentIndex + 1 < QUIZ_QUESTIONS.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setQuizFinished(true);
      playSuccessChime();
    }
  };

  const handleRestart = () => {
    playClickSound();
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setQuizFinished(false);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 font-sans">
      
      {/* Upper navigation */}
      <div className="flex items-center justify-between">
        <button 
          onClick={handleBack}
          className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl border border-slate-100 hover:border-amber-500/20 text-slate-600 hover:text-amber-900 transition-all text-xs font-semibold shadow-sm cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Beranda</span>
        </button>

        <span className="text-xs text-amber-800 font-bold bg-amber-50 border border-amber-100 px-3 py-1 rounded-full uppercase tracking-wider">
          Quiz Pratinjau Siswa
        </span>
      </div>

      {!quizFinished ? (
        <div className="space-y-6">
          {/* Progress header bar */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-4">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400 font-medium">PERTANYAAN {currentIndex + 1} DARI {QUIZ_QUESTIONS.length}</span>
              <span className="text-amber-800 font-bold font-mono">SCORES: {score} Poin</span>
            </div>
            
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div 
                className="bg-amber-700 h-full transition-all duration-300" 
                style={{ width: `${((currentIndex) / QUIZ_QUESTIONS.length) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Question Main Panel */}
          <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm space-y-8 text-center relative overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-amber-700 to-emerald-800"></div>

            <div className="space-y-2">
              <p className="text-slate-700 text-sm md:text-base font-medium">{currentQuestion.question}</p>
            </div>

            {/* Giant Javanese Unicode Script */}
            <div className="py-10 bg-slate-50/70 rounded-2xl border border-slate-100 flex items-center justify-center relative overflow-hidden group">
              <span className="javanese-font text-5xl md:text-7xl leading-none text-slate-800 select-none animate-pulse">
                {currentQuestion.javaneseText}
              </span>
              <div className="absolute top-2 right-3 flex items-center gap-1 opacity-20 group-hover:opacity-40 transition-opacity">
                <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                <span className="text-[9px] font-mono font-bold text-slate-700">AKURASI TINGGI</span>
              </div>
            </div>

            {/* Four Multiple Choice Selectors */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentQuestion.options.map((option) => {
                const isSelected = selectedOption === option;
                const isCorrectAnswer = option === currentQuestion.correctAnswer;
                
                let btnStyle = 'border-slate-100 bg-white text-slate-700 hover:border-amber-600/30';
                
                if (isAnswered) {
                  if (isCorrectAnswer) {
                    btnStyle = 'border-emerald-600 bg-emerald-50 text-emerald-900';
                  } else if (isSelected) {
                    btnStyle = 'border-rose-500 bg-rose-50 text-rose-900';
                  } else {
                    btnStyle = 'border-slate-100 bg-white text-slate-400 opacity-60';
                  }
                }

                return (
                  <button
                    key={option}
                    disabled={isAnswered}
                    onClick={() => handleOptionClick(option)}
                    className={`p-4 rounded-xl border-2 text-sm font-bold transition-all text-center flex items-center justify-center gap-2 cursor-pointer ${btnStyle}`}
                  >
                    <span>{option}</span>
                    {isAnswered && isCorrectAnswer && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                    )}
                    {isAnswered && isSelected && !isCorrectAnswer && (
                      <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Answer feedback banner */}
            {isAnswered && (
              <div className="pt-4 flex flex-col md:flex-row items-center justify-between gap-4 border-t border-dashed border-slate-100">
                <div className="flex items-center gap-2 text-left">
                  {selectedOption === currentQuestion.correctAnswer ? (
                    <div className="text-emerald-700 space-y-0.5">
                      <p className="text-sm font-bold">Benar sekali ! 🎉</p>
                      <p className="text-xs text-emerald-600">Terus pertahankan konsentrasi belajar Anda.</p>
                    </div>
                  ) : (
                    <div className="text-rose-700 space-y-0.5">
                      <p className="text-sm font-bold">Kurang Tepat !</p>
                      <p className="text-xs text-rose-600">Jawaban yang benar adalah <span className="font-bold">{currentQuestion.correctAnswer}</span>.</p>
                    </div>
                  )}
                </div>
                
                <button
                  onClick={handleNext}
                  className="px-6 py-2.5 bg-slate-800 hover:bg-slate-900 text-white font-medium text-xs rounded-xl shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <span>{currentIndex + 1 < QUIZ_QUESTIONS.length ? 'Pertanyaan Berikutnya' : 'Selesaikan Kuis'}</span>
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
              </div>
            )}
            
          </div>
        </div>
      ) : (
        /* Kuis Selesai Dashboard Overlay */
        <div className="bg-white border border-slate-100 rounded-2xl shadow-xl p-8 text-center space-y-6 relative overflow-hidden">
          <div className="absolute top-0 inset-x-0 h-1.5 bg-amber-600"></div>
          
          <div className="w-20 h-20 bg-amber-50 text-amber-700 border border-amber-100 mx-auto rounded-3xl flex items-center justify-center">
            <Award className="w-10 h-10 animate-bounce" />
          </div>

          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-slate-800">Latihan Selesai ! Hebat !</h3>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Anda baru saja menyelesaikan tinjauan kuis interaktif pembelajaran huruf Aksara jawa carakan baris pertama.
            </p>
          </div>

          <div className="bg-slate-50 p-6 rounded-2xl max-w-sm mx-auto border border-slate-100">
            <div className="text-slate-400 text-xs uppercase font-medium">SKOR EVALUASI ANDA</div>
            <div className="text-4xl font-black text-amber-800 my-1">{score} / {QUIZ_QUESTIONS.length * 100}</div>
            <div className="text-[11px] text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-full inline-block mt-2">
              Akutansi Sukses: {Math.round((score / (QUIZ_QUESTIONS.length * 100)) * 100)}% Benar
            </div>
          </div>

          <div className="flex gap-4 items-center justify-center pt-4">
            <button
              onClick={handleRestart}
              className="px-5 py-2.5 bg-amber-50 hover:bg-amber-100 text-amber-900 font-bold text-xs rounded-xl border border-amber-200 flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Main Lagi</span>
            </button>
            <button
              onClick={handleBack}
              className="px-5 py-2.5 bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <span>Selesai kuis</span>
            </button>
          </div>
          
        </div>
      )}

    </div>
  );
}
