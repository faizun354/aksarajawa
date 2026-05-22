import React, { useState } from 'react';
import { playClickSound, playSuccessChime } from '../audio';
import { ArrowLeft, MessageSquare, Phone, Mail, FileText, CheckCircle } from 'lucide-react';

interface HelpScreenProps {
  onBack: () => void;
}

export default function HelpScreen({ onBack }: HelpScreenProps) {
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketBody, setTicketBody] = useState('');
  const [isSent, setIsSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleBack = () => {
    playClickSound();
    onBack();
  };

  const handleSupportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketSubject || !ticketBody) return;

    playClickSound();
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setIsSent(true);
      playSuccessChime();
      setTicketSubject('');
      setTicketBody('');
    }, 1000);
  };

  const resetForm = () => {
    playClickSound();
    setIsSent(false);
  };

  const faqs = [
    {
      q: "Bagaimana cara kerja Koreksi AI Tulisan Tangan?",
      a: "Sistem mengenali lekukan aksara Jawa pada gambar yang dikirim atau kanvas langsung di layar dengan membandingkannya terhadap referensi ortografi vokal dsb. AI kemudian menyorot ketidaksesuaian vokal (suku/wulu/pepet) atau inkonsistensi kemiringan sapuan."
    },
    {
      q: "Format berkas foto tugas apa saja yang didukung?",
      a: "Sistem mendukung unggah berkas foto berformat JPEG, PNG, dan WebP secara langsung. Pastikan kondisi pencahayaan cukup tinggi demi tingkat akurasi pemindaian yang optimal."
    },
    {
      q: "Bagaimana cara mengintegrasikan hasil rekap ke Raport?",
      a: "Hasil evaluasi dan nilai yang dinilai oleh AI dapat disalin atau diunduh dari menu 'Riwayat Kelas'. Guru dapat memindahkan data tersebut langsung ke Excel atau buku nilai sekolah."
    }
  ];

  return (
    <div className="space-y-6 font-sans">
      
      {/* Header section */}
      <div className="flex items-center justify-between">
        <button 
          onClick={handleBack}
          className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl border border-slate-100 hover:border-amber-500/20 text-slate-600 hover:text-amber-900 transition-all text-xs font-semibold shadow-sm cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Beranda</span>
        </button>

        <span className="text-xs text-purple-800 font-bold bg-purple-50 border border-purple-100 px-3 py-1 rounded-full flex items-center gap-1.5">
          <Phone className="w-3.5 h-3.5" />
          <span>Pusat Bantuan Guru</span>
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column (FAQ lists) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
            <h2 className="text-xl font-bold text-slate-800 tracking-tight">Kamus Penyelidikan & FAQ</h2>
            <p className="text-xs text-slate-500">
              Berikut adalah beberapa panduan praktis bagi pengajar dalam mengaplikasikan sistem AI guru AKSARA JAWA di lingkungan kelas.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-2">
                <div className="flex items-start gap-2.5">
                  <span className="w-6 h-6 rounded-lg bg-amber-50 text-amber-800 text-xs font-bold flex items-center justify-center shrink-0">
                    Q
                  </span>
                  <h4 className="text-sm font-bold text-slate-800 pt-0.5">{faq.q}</h4>
                </div>
                <div className="pl-8.5 text-xs text-slate-500 leading-relaxed">
                  {faq.a}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column (Technical Support Form) */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-6">
            <div className="flex items-center gap-2 pb-4 border-b border-slate-100">
              <Mail className="w-5 h-5 text-purple-700" />
              <h3 className="text-sm font-bold text-slate-800">Kirim Aduan & Laporan</h3>
            </div>

            {!isSent ? (
              <form onSubmit={handleSupportSubmit} className="space-y-4">
                <p className="text-xs text-slate-500">
                  Mengalami kendala bug atau akurasi sistem AI menurun? Hubungi administrator technical pengembang kami di sini.
                </p>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1" htmlFor="ticket-subject">
                    Subjek Masalah
                  </label>
                  <input
                    id="ticket-subject"
                    type="text"
                    required
                    placeholder="Contoh: Akurasi Huruf Ha Menurun..."
                    className="w-full px-3, px-4 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/10 focus:border-purple-600 transition-all font-sans text-slate-700"
                    value={ticketSubject}
                    onChange={(e) => setTicketSubject(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1" htmlFor="ticket-body">
                    Ulasan Detail / Pesan
                  </label>
                  <textarea
                    id="ticket-body"
                    required
                    rows={4}
                    placeholder="Tulis kronologi kendala atau lampiran link di sini..."
                    className="w-full px-4 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/10 focus:border-purple-600 transition-all font-sans text-slate-700 resize-none"
                    value={ticketBody}
                    onChange={(e) => setTicketBody(e.target.value)}
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-2.5 bg-slate-800 hover:bg-slate-900 border text-white rounded-xl text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  {isLoading ? 'Sedang Mengirim...' : 'Kirim Tiket Solusi'}
                </button>
              </form>
            ) : (
              <div className="text-center py-6 space-y-4">
                <div className="w-12 h-12 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-slate-800">Tiket Berhasil Dikirim!</h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    Terima kasih atas laporan Anda. Tim Customer Experience kami akan menindaklanjutinya dalam waktu 1x24 jam kerja.
                  </p>
                </div>
                <button
                  onClick={resetForm}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-all cursor-pointer"
                >
                  Kirim Masalah Baru
                </button>
              </div>
            )}

            {/* Quick Contacts bottom footer */}
            <div className="pt-4 border-t border-slate-100 space-y-3">
              <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">Kontak Langsung</p>
              
              <div className="flex items-center justify-between text-xs text-slate-600">
                <span className="flex items-center gap-1.5 text-stone-500">
                  <MessageSquare className="w-3.5 h-3.5 text-stone-400" />
                  <span>WhatsApp Chat</span>
                </span>
                <a href="https://wa.me/6285979718704" target="_blank" rel="noreferrer" className="text-amber-800 hover:underline font-bold font-mono">
                  085979718704
                </a>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-600">
                <span className="flex items-center gap-1.5 text-stone-500">
                  <FileText className="w-3.5 h-3.5 text-stone-400" />
                  <span>Surel Dukungan</span>
                </span>
                <span className="text-stone-700 font-bold font-mono">faizunnasrulloh354@gmail.com</span>
              </div>
            </div>
            
          </div>
        </div>

      </div>

    </div>
  );
}
