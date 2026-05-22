import React, { useState } from 'react';
import { playClickSound, playSuccessChime, playErrorChime } from '../audio';

interface LoginScreenProps {
  onLogin: () => void;
}

export default function LoginScreen({ onLogin }: LoginScreenProps) {
  const [email, setEmail] = useState('guru@aksara.sch.id');
  const [password, setPassword] = useState('aksarajawa123');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // New account request states
  const [isRequestingAccount, setIsRequestingAccount] = useState(false);
  const [requestName, setRequestName] = useState('');
  const [requestSchool, setRequestSchool] = useState('');
  const [requestEmail, setRequestEmail] = useState('');
  const [requestPhone, setRequestPhone] = useState('');
  const [isRequestSubmitted, setIsRequestSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    
    if (!email || !password) {
      playErrorChime();
      setErrorMessage('Silakan isi email dan kata sandi Anda.');
      return;
    }

    setIsLoading(true);
    playClickSound();

    setTimeout(() => {
      setIsLoading(false);
      playSuccessChime();
      onLogin();
    }, 1200);
  };

  const handleRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!requestName || !requestSchool || !requestEmail || !requestPhone) {
      playErrorChime();
      setErrorMessage('Harap lengkapi seluruh bidang formulir.');
      return;
    }

    setIsLoading(true);
    playClickSound();

    setTimeout(() => {
      setIsLoading(false);
      setIsRequestSubmitted(true);
      playSuccessChime();
    }, 1500);
  };

  const handleBackToLogin = () => {
    playClickSound();
    setIsRequestingAccount(false);
    setIsRequestSubmitted(false);
    setRequestName('');
    setRequestSchool('');
    setRequestEmail('');
    setRequestPhone('');
    setErrorMessage('');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center relative overflow-hidden px-4 font-sans py-12">
      {/* Background patterns */}
      <div className="absolute inset-0 batik-pattern opacity-10 pointer-events-none"></div>
      
      {/* Decorative Javanese symbols */}
      <div className="absolute top-10 left-10 text-emerald-900/10 pointer-events-none select-none text-[150px] font-bold">
        ꦲ
      </div>
      <div className="absolute bottom-10 right-10 text-emerald-900/10 pointer-events-none select-none text-[150px] font-bold">
        ꦏ
      </div>

      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden shrink-0">
        
        {/* Banner with ethnic gradient */}
        <div className="bg-gradient-to-br from-amber-700 via-amber-800 to-emerald-950 p-8 text-white relative text-center">
          <div className="w-16 h-16 bg-white/10 rounded-2xl backdrop-blur-md mx-auto mb-4 flex items-center justify-center border border-white/20">
            <span className="material-symbols-outlined text-4xl text-amber-200">
              {isRequestingAccount ? 'person_add' : 'history_edu'}
            </span>
          </div>
          <h1 id="app-title" className="text-2xl font-bold tracking-tight">
            {isRequestingAccount ? 'AJUKAN AKUN BARU' : 'BELAJAR AKSARA'}
          </h1>
          <p className="text-sm text-amber-200/90 mt-1 font-light font-sans">
            {isRequestingAccount 
              ? 'Formulir Pengajuan Akses Akun Pengajar Baru' 
              : 'Sistem Koreksi & Portal Pembelajaran Aksara Jawa'
            }
          </p>
          <div className="absolute bottom-0 inset-x-0 h-1 bg-amber-500"></div>
        </div>

        {isRequestingAccount ? (
          isRequestSubmitted ? (
            /* Success Feedback view */
            <div className="p-8 space-y-6 text-center">
              <div className="w-16 h-16 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-full flex items-center justify-center mx-auto shadow-sm">
                <span className="material-symbols-outlined text-3xl">check_circle</span>
              </div>
              
              <div className="space-y-2">
                <h2 className="text-lg font-bold text-slate-800">Pengajuan Berhasil Dikirim!</h2>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Permohonan akun untuk <strong className="text-slate-700">{requestName}</strong> telah diterima. Tim Admin kami akan melakukan verifikasi dan mengirimkan akses akun Anda lewat email/WhatsApp dalam waktu maksimal 24 jam.
                </p>
              </div>

              <button
                type="button"
                onClick={handleBackToLogin}
                className="w-full py-3 bg-amber-800 hover:bg-amber-900 text-white font-medium text-sm rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <span className="material-symbols-outlined text-sm">arrow_back</span>
                <span>Kembali ke Halaman Masuk</span>
              </button>
            </div>
          ) : (
            /* Request Account Form view */
            <form onSubmit={handleRequestSubmit} className="p-8 space-y-5">
              <div className="text-center space-y-1 pb-2">
                <h2 className="text-sm font-semibold text-slate-700">Lengkapi Data Pengajar</h2>
                <p className="text-xs text-slate-500">Kredensial login akan dikirim setelah verifikasi instansi sekolah selesai</p>
              </div>

              {errorMessage && (
                <div className="p-3 bg-red-50 text-red-700 text-xs rounded-lg border border-red-100 flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm">error</span>
                  <span>{errorMessage}</span>
                </div>
              )}

              <div className="space-y-3.5">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1" htmlFor="request-name">
                    Nama Lengkap & Gelar
                  </label>
                  <input
                    id="request-name"
                    type="text"
                    required
                    placeholder="Contoh: Pak Zulfikar, S.Pd"
                    className="w-full px-4 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-600 transition-all font-sans text-slate-700"
                    value={requestName}
                    onChange={(e) => setRequestName(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1" htmlFor="request-school">
                    Asal Sekolah / Instansi
                  </label>
                  <input
                    id="request-school"
                    type="text"
                    required
                    placeholder="Contoh: SDN 1 Jawi"
                    className="w-full px-4 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-600 transition-all font-sans text-slate-700"
                    value={requestSchool}
                    onChange={(e) => setRequestSchool(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1" htmlFor="request-email">
                    Alamat Email Kerja
                  </label>
                  <input
                    id="request-email"
                    type="email"
                    required
                    placeholder="zulfikar@school.id"
                    className="w-full px-4 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-600 transition-all font-sans text-slate-700"
                    value={requestEmail}
                    onChange={(e) => setRequestEmail(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1" htmlFor="request-phone">
                    Nomor WhatsApp / Kontak
                  </label>
                  <input
                    id="request-phone"
                    type="tel"
                    required
                    placeholder="Contoh: 085979718704"
                    className="w-full px-4 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-600 transition-all font-sans text-slate-700"
                    value={requestPhone}
                    onChange={(e) => setRequestPhone(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-2.5 bg-amber-800 hover:bg-amber-900 text-white font-semibold text-xs rounded-xl transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-75"
                >
                  {isLoading ? 'Sedang Memproses...' : 'Kirim Pengajuan Akun'}
                </button>

                <button
                  type="button"
                  onClick={handleBackToLogin}
                  className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-705 text-xs font-semibold rounded-xl transition-all cursor-pointer"
                >
                  Batal & Kembali ke Login
                </button>
              </div>
            </form>
          )
        ) : (
          /* Standard Login Form view */
          <form onSubmit={handleSubmit} className="p-8 space-y-6">
            <div className="text-center space-y-1">
              <h2 className="text-lg font-semibold text-slate-800">Portal Guru & Pengajar</h2>
              <p className="text-xs text-slate-500">Silakan masuk menggunakan akun demo pengajar Anda</p>
            </div>

            {errorMessage && (
              <div className="p-3 bg-red-50 text-red-700 text-xs rounded-lg border border-red-100 flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">error</span>
                <span>{errorMessage}</span>
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1" htmlFor="email-input">
                  Alamat Email Pengajar
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-2.5 text-slate-400 text-lg">
                    mail
                  </span>
                  <input
                    id="email-input"
                    type="email"
                    className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-600 transition-all font-sans text-slate-700"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@school.id"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1" htmlFor="password-input">
                  Kata Sandi
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-2.5 text-slate-400 text-lg">
                    lock
                  </span>
                  <input
                    id="password-input"
                    type="password"
                    className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-600 transition-all font-sans text-slate-700"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-500">
              <label className="flex items-center gap-1.5 cursor-pointer text-slate-500 select-none">
                <input type="checkbox" defaultChecked className="rounded border-slate-300 text-amber-700 focus:ring-amber-500/20" />
                <span>Ingat Saya</span>
              </label>
              <button 
                type="button" 
                onClick={() => { playClickSound(); setIsRequestingAccount(true); }}
                className="text-amber-800 font-semibold hover:underline"
              >
                Pengajuan Akun Baru
              </button>
            </div>

            <button
              id="login-submit-btn"
              type="submit"
              disabled={isLoading}
              className="w-full py-3 bg-amber-800 hover:bg-amber-900 text-white font-medium text-sm rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Sedang Masuk...</span>
                </>
              ) : (
                <>
                  <span>Masuk Sekarang</span>
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </>
              )}
            </button>
          </form>
        )}

        <div className="px-8 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400 font-mono">
          <span>VERSI APLIKASI: v2.1.0</span>
          <span>● SERVER ONLINE</span>
        </div>
      </div>
    </div>
  );
}
