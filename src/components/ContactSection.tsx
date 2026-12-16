import { useEffect, useState, type FormEvent } from 'react';
import { Check, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';

interface TourRequest {
  id: string;
  parentName: string;
  whatsapp: string;
  visitDate: string;
  visitSlot: string;
  program: string;
  notes: string;
}

const TOUR_STORAGE_KEY = 'tk_mitra_pradana_tours_v1';

export default function ContactSection() {
  const [parentName, setParentName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [visitDate, setVisitDate] = useState('');
  const [visitSlot, setVisitSlot] = useState('09.00 – 10.00 WIB');
  const [program, setProgram] = useState('TK A');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [confirmedTour, setConfirmedTour] = useState<TourRequest | null>(null);
  const [savedTours, setSavedTours] = useState<TourRequest[]>(() => {
    try {
      const saved = localStorage.getItem(TOUR_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as TourRequest[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(TOUR_STORAGE_KEY, JSON.stringify(savedTours));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedTours]);

  const handleTourSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (parentName.trim().length < 3) {
      setError('Mohon masukkan nama orang tua atau wali minimal 3 karakter.');
      return;
    }
    const cleanWa = whatsapp.replace(/[\s-]/g, '');
    if (!/^(\+62|62|0)8[1-9][0-9]{7,11}$/.test(cleanWa)) {
      setError('Mohon masukkan nomor WhatsApp aktif yang valid (contoh: 081234567890).');
      return;
    }
    if (!visitDate) {
      setError('Silakan pilih tanggal rencana kunjungan.');
      return;
    }

    const request: TourRequest = {
      id: `${Date.now()}`,
      parentName: parentName.trim(),
      whatsapp: whatsapp.trim(),
      visitDate,
      visitSlot,
      program,
      notes: notes.trim(),
    };

    setSavedTours((prev) => [request, ...prev]);
    setConfirmedTour(request);
    setError('');
    setParentName('');
    setWhatsapp('');
    setVisitDate('');
    setNotes('');
  };

  return (
    <section id="kontak" className="py-16 lg:py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-teal-800 tracking-wide">
            Informasi Kontak &amp; Lokasi Sekolah
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
            Kunjungi lingkungan belajar kami atau hubungi panitia PPDB.
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Orang tua dipersilakan meninjau ruang kelas sentra, area bermain luar ruang, dan berdiskusi langsung bersama kepala sekolah.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
            <div>
              <h3 className="font-display text-lg font-bold text-slate-900">
                Sekretariat {SCHOOL_INFO.name}
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                {SCHOOL_INFO.accreditation} · NPSN {SCHOOL_INFO.npsn}
              </p>
            </div>

            <dl className="divide-y divide-slate-100 text-sm">
              <div className="py-4 first:pt-0 flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-semibold text-slate-500">Alamat Sekolah</dt>
                  <dd className="mt-1 text-slate-800 leading-relaxed">{SCHOOL_INFO.address}</dd>
                  <dd className="mt-1 text-xs text-slate-500">
                    Akses mudah dari Jl. TB Simatupang &amp; Area Parkir Khusus Antar-Jemput
                  </dd>
                </div>
              </div>

              <div className="py-4 flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-semibold text-slate-500">Jam Operasional</dt>
                  <dd className="mt-1 text-slate-800 tabular-nums">{SCHOOL_INFO.hoursWeekday}</dd>
                  <dd className="mt-0.5 text-slate-700 tabular-nums">{SCHOOL_INFO.hoursSaturday}</dd>
                </div>
              </div>

              <div className="py-4 flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-semibold text-slate-500">Telepon &amp; WhatsApp PPDB</dt>
                  <dd className="mt-1 text-slate-800 tabular-nums">
                    Kantor: <a href={`tel:${SCHOOL_INFO.phone.replace(/[^0-9+]/g, '')}`} className="font-medium hover:underline">{SCHOOL_INFO.phone}</a>
                  </dd>
                  <dd className="mt-0.5 text-slate-800 tabular-nums">
                    WhatsApp Admin: <span className="font-medium">{SCHOOL_INFO.whatsapp}</span>
                  </dd>
                </div>
              </div>

              <div className="py-4 last:pb-0 flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-semibold text-slate-500">Pos-el Resmi (Email)</dt>
                  <dd className="mt-1">
                    <a
                      href={`mailto:${SCHOOL_INFO.email}`}
                      className="text-teal-800 font-medium hover:underline underline-offset-4"
                    >
                      {SCHOOL_INFO.email}
                    </a>
                  </dd>
                </div>
              </div>
            </dl>

            <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${SCHOOL_INFO.whatsappRaw}?text=${encodeURIComponent(
                  'Halo Admin TK Mitra Pradana, saya ingin bertanya mengenai informasi pendaftaran siswa baru TA 2026/2027.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800 transition-colors min-h-[42px]"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat WhatsApp Admin</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
            <h3 className="font-display text-lg font-bold text-slate-900">
              Jadwalkan Kunjungan Sekolah (School Tour)
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Pilih hari kunjungan agar guru pendamping dapat menyambut keluarga Anda secara langsung.
            </p>

            {confirmedTour ? (
              <div className="mt-6 border border-teal-200 bg-teal-50/50 rounded-xl p-5">
                <div className="flex items-center gap-2 text-sm font-semibold text-teal-800">
                  <Check className="w-4 h-4" />
                  <span>Permohonan Kunjungan Tercatat</span>
                </div>
                <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                  Terima kasih, Bapak/Ibu <strong>{confirmedTour.parentName}</strong>. Kunjungan untuk program{' '}
                  <strong>{confirmedTour.program}</strong> dijadwalkan pada tanggal{' '}
                  <span className="font-mono tabular-nums">{confirmedTour.visitDate}</span> pukul{' '}
                  <span className="tabular-nums">{confirmedTour.visitSlot}</span>. Tim kami akan mengirimkan konfirmasi ke WhatsApp{' '}
                  <span className="tabular-nums">{confirmedTour.whatsapp}</span>.
                </p>
                <button
                  type="button"
                  onClick={() => setConfirmedTour(null)}
                  className="mt-4 text-xs font-semibold text-teal-800 hover:underline underline-offset-4"
                >
                  Buat jadwal kunjungan lainnya
                </button>
              </div>
            ) : (
              <form onSubmit={handleTourSubmit} noValidate className="mt-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="tourParent" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Nama Orang Tua / Wali <span className="text-rose-700">*</span>
                    </label>
                    <input
                      id="tourParent"
                      type="text"
                      value={parentName}
                      onChange={(e) => setParentName(e.target.value)}
                      placeholder="Contoh: Hendra Prakoso"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700"
                    />
                  </div>

                  <div>
                    <label htmlFor="tourWa" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Nomor WhatsApp <span className="text-rose-700">*</span>
                    </label>
                    <input
                      id="tourWa"
                      type="tel"
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      placeholder="081234567890"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg tabular-nums focus:outline-none focus:ring-2 focus:ring-teal-700"
                    />
                  </div>

                  <div>
                    <label htmlFor="tourDate" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Tanggal Kunjungan <span className="text-rose-700">*</span>
                    </label>
                    <input
                      id="tourDate"
                      type="date"
                      value={visitDate}
                      onChange={(e) => setVisitDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg tabular-nums focus:outline-none focus:ring-2 focus:ring-teal-700"
                    />
                  </div>

                  <div>
                    <label htmlFor="tourSlot" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Pilihan Waktu
                    </label>
                    <select
                      id="tourSlot"
                      value={visitSlot}
                      onChange={(e) => setVisitSlot(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-teal-700"
                    >
                      <option value="09.00 – 10.00 WIB">09.00 – 10.00 WIB</option>
                      <option value="10.30 – 11.30 WIB">10.30 – 11.30 WIB</option>
                      <option value="13.00 – 14.00 WIB">13.00 – 14.00 WIB (Senin–Jumat)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="tourProgram" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Minat Jenjang Kelas
                  </label>
                  <select
                    id="tourProgram"
                    value={program}
                    onChange={(e) => setProgram(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-teal-700"
                  >
                    <option value="Kelompok Bermain (KB)">Kelompok Bermain (KB)</option>
                    <option value="TK A">TK A</option>
                    <option value="TK B">TK B</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="tourNotes" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Pertanyaan atau Catatan Tambahan (Opsional)
                  </label>
                  <textarea
                    id="tourNotes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Contoh: Ingin melihat kelas TK A dan berdiskusi tentang jam antar-jemput"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700"
                  />
                </div>

                {error && <p className="text-xs text-rose-700">{error}</p>}

                <div className="pt-2 flex items-center justify-between gap-4">
                  <span className="text-xs text-slate-500">
                    Kunjungan gratis tanpa komitmen
                  </span>
                  <button
                    type="submit"
                    className="px-5 py-2.5 text-sm font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors min-h-[42px] whitespace-nowrap shrink-0"
                  >
                    Kirim Jadwal Kunjungan
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
