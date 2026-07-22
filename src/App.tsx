import React, { useState } from 'react';
import { Calendar, Clock, MapPin, ShieldCheck, Gamepad2, CheckCircle2, ChevronRight, Sparkles, User, Trophy, PhoneCall } from 'lucide-react';

interface TimeSlot {
  id: string;
  time: string;
  price: string;
  isAvailable: boolean;
  court: string;
}

export default function App() {
  const [selectedDate, setSelectedDate] = useState('2026-07-25');
  const [selectedCourt, setSelectedCourt] = useState('Arena 1 (VIP PlayStation 5)');
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [userName, setUserName] = useState('');
  const [userPhone, setUserPhone] = useState('');

  const slots: TimeSlot[] = [
    { id: '1', time: '10:00 - 12:00', price: 'Rp 60.000', isAvailable: true, court: 'Arena 1 (VIP PlayStation 5)' },
    { id: '2', time: '12:00 - 14:00', price: 'Rp 60.000', isAvailable: true, court: 'Arena 1 (VIP PlayStation 5)' },
    { id: '3', time: '14:00 - 16:00', price: 'Rp 75.000', isAvailable: false, court: 'Arena 1 (VIP PlayStation 5)' },
    { id: '4', time: '16:00 - 18:00', price: 'Rp 75.000', isAvailable: true, court: 'Arena 1 (VIP PlayStation 5)' },
    { id: '5', time: '18:00 - 20:00', price: 'Rp 90.000', isAvailable: true, court: 'Arena 1 (VIP PlayStation 5)' },
    { id: '6', time: '20:00 - 22:00', price: 'Rp 90.000', isAvailable: false, court: 'Arena 1 (VIP PlayStation 5)' },
    { id: '7', time: '22:00 - 24:00', price: 'Rp 90.000', isAvailable: true, court: 'Arena 1 (VIP PlayStation 5)' },
  ];

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedSlot && userName && userPhone) {
      setBookingSuccess(true);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Header / Navbar */}
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-pink-500 flex items-center justify-center font-bold text-white shadow-lg shadow-purple-500/30">
              <Gamepad2 className="w-6 h-6" />
            </div>
            <div>
              <span className="font-extrabold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-purple-400">
                SADBOYPKU
              </span>
              <span className="block text-[10px] font-mono text-purple-400 tracking-wider uppercase">
                Playbox Booking SaaS
              </span>
            </div>
          </div>
          <nav className="hidden md:flex gap-8 text-sm font-medium text-slate-300">
            <a href="#jadwal" className="hover:text-purple-400 transition-colors">Jadwal Playbox</a>
            <a href="#harga" className="hover:text-purple-400 transition-colors">Paket & Harga</a>
            <a href="#fasilitas" className="hover:text-purple-400 transition-colors">Fasilitas</a>
            <a href="#lokasi" className="hover:text-purple-400 transition-colors">Kontak & Lokasi</a>
          </nav>
          <a
            href="#jadwal"
            className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs transition-all shadow-lg shadow-purple-600/30 flex items-center gap-2"
          >
            <span>Book Slot Sekarang</span>
            <ChevronRight className="w-4 h-4" />
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 px-6 max-w-7xl mx-auto text-center flex flex-col items-center gap-6 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-purple-600/20 blur-[120px] rounded-full -z-10" />
        
        <span className="px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-mono tracking-wider uppercase flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-purple-400" />
          Sistem SaaS Reservasi Real-Time Pekanbaru
        </span>

        <h1 className="text-4xl md:text-6xl font-black tracking-tight max-w-4xl leading-tight">
          Main Playbox Tanpa Antri. <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-amber-300">
            Pesan Jadwal & Arena Favoritmu Sekarang!
          </span>
        </h1>

        <p className="text-slate-400 max-w-2xl text-base md:text-lg leading-relaxed">
          Sistem SaaS khusus komunitas gaming SADBOYPKU. Cek ketersediaan slot jam main, pilih konsol PS5/VR, dan lakukan reservasi instan dalam 30 detik.
        </p>

        <div className="flex flex-wrap gap-4 pt-4">
          <a
            href="#jadwal"
            className="px-8 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold text-sm transition-all shadow-xl shadow-purple-600/20"
          >
            Lihat Jadwal Hari Ini
          </a>
        </div>
      </section>

      {/* Booking & Schedule Section */}
      <section id="jadwal" className="py-16 px-6 max-w-7xl mx-auto w-full">
        <div className="border border-slate-800 bg-slate-900/60 rounded-3xl p-6 md:p-10 backdrop-blur-xl shadow-2xl">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 border-b border-slate-800 pb-6">
            <div>
              <h2 className="text-2xl md:text-3xl font-extrabold flex items-center gap-3">
                <Calendar className="w-7 h-7 text-purple-400" />
                Pilih Arena & Jadwal Main
              </h2>
              <p className="text-slate-400 text-sm mt-1">Status ketersediaan slot di-update secara real-time dari sistem SADBOYPKU.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="bg-slate-950 border border-slate-800 text-slate-200 px-4 py-2 rounded-xl text-sm font-mono focus:outline-none focus:border-purple-500"
              />
              <select
                value={selectedCourt}
                onChange={(e) => setSelectedCourt(e.target.value)}
                className="bg-slate-950 border border-slate-800 text-slate-200 px-4 py-2 rounded-xl text-sm font-sans focus:outline-none focus:border-purple-500"
              >
                <option value="Arena 1 (VIP PlayStation 5)">Arena 1 (VIP PlayStation 5)</option>
                <option value="Arena 2 (PlayStation 5 Regular)">Arena 2 (PlayStation 5 Regular)</option>
                <option value="Arena 3 (VR Racing Simulator)">Arena 3 (VR Racing Simulator)</option>
              </select>
            </div>
          </div>

          {/* Slots Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {slots.map((slot) => (
              <button
                key={slot.id}
                disabled={!slot.isAvailable}
                onClick={() => setSelectedSlot(slot)}
                className={`p-5 rounded-2xl border text-left transition-all flex flex-col justify-between gap-4 ${
                  selectedSlot?.id === slot.id
                    ? 'border-purple-500 bg-purple-500/10 ring-2 ring-purple-500/50'
                    : slot.isAvailable
                    ? 'border-slate-800 bg-slate-950/80 hover:border-slate-700 cursor-pointer'
                    : 'border-slate-900 bg-slate-950/30 opacity-40 cursor-not-allowed'
                }`}
              >
                <div className="flex justify-between items-center">
                  <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-slate-300">
                    <Clock className="w-3.5 h-3.5 inline mr-1 text-purple-400" />
                    {slot.time}
                  </span>
                  <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${slot.isAvailable ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
                    {slot.isAvailable ? 'Tersedia' : 'Penuh'}
                  </span>
                </div>
                <div>
                  <span className="block text-xl font-bold text-white">{slot.price}</span>
                  <span className="text-xs text-slate-400">Durasi: 2 Jam Main</span>
                </div>
              </button>
            ))}
          </div>

          {/* Booking Form Modal / Area */}
          {selectedSlot && !bookingSuccess && (
            <div className="border border-purple-500/30 bg-purple-950/20 rounded-2xl p-6 md:p-8 animate-fade-in">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-purple-400" />
                Konfirmasi Reservasi: {selectedSlot.time} ({selectedSlot.price})
              </h3>
              <form onSubmit={handleBooking} className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input
                  type="text"
                  placeholder="Nama Lengkap Pemesan"
                  required
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  className="bg-slate-950 border border-slate-800 text-white px-4 py-3 rounded-xl text-sm focus:outline-none focus:border-purple-500"
                />
                <input
                  type="tel"
                  placeholder="Nomor WhatsApp"
                  required
                  value={userPhone}
                  onChange={(e) => setUserPhone(e.target.value)}
                  className="bg-slate-950 border border-slate-800 text-white px-4 py-3 rounded-xl text-sm focus:outline-none focus:border-purple-500"
                />
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-sm transition-all shadow-lg shadow-purple-600/30 cursor-pointer"
                >
                  Bayar & Dapatkan Tiket QR
                </button>
              </form>
            </div>
          )}

          {bookingSuccess && (
            <div className="border border-emerald-500/30 bg-emerald-950/20 rounded-2xl p-6 md:p-8 text-center flex flex-col items-center gap-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-400" />
              <h3 className="text-xl font-bold text-emerald-300">Reservasi Berhasil Dikonfirmasi!</h3>
              <p className="text-slate-300 text-sm max-w-md">
                Tiket barcode & konfirmasi jadwal untuk <strong>{userName}</strong> ({selectedSlot?.time}) telah dikirimkan ke WhatsApp <strong>{userPhone}</strong>.
              </p>
              <button
                onClick={() => { setBookingSuccess(false); setSelectedSlot(null); }}
                className="mt-2 text-xs font-mono text-emerald-400 hover:underline cursor-pointer"
              >
                + Buat Reservasi Lain
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-900 py-8 px-6 text-center text-slate-500 text-xs font-mono">
        <p>© 2026 SADBOYPKU Playbox SaaS System. Built for Gamers & Communities in Pekanbaru.</p>
      </footer>
    </div>
  );
}
