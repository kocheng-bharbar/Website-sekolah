import { useState } from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { HERO_METRICS, SCHOOL_INFO } from '../data/schoolData';

export default function HeroSection() {
  const [imageFailed, setImageFailed] = useState(false);

  const scrollToSection = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="beranda" className="bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-1">
            <div>
              <p className="text-xs sm:text-sm font-medium text-slate-500 flex flex-wrap items-center gap-x-2 gap-y-1">
                <span>{SCHOOL_INFO.accreditation}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">NPSN {SCHOOL_INFO.npsn}</span>
                <span aria-hidden="true">·</span>
                <span>Tahun Ajaran {SCHOOL_INFO.academicYear}</span>
              </p>

              <h1
                className="mt-5 font-display font-bold tracking-tight text-slate-900 leading-[1.12] [text-wrap:balance]"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}
              >
                Tumbuh berani, santun, dan gemar belajar sejak dini.
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                TK Mitra Pradana menghadirkan pembelajaran berbasis sentra dan permainan bermakna untuk anak usia 2,5 hingga 6 tahun di lingkungan kelas yang terang, aman, dan penuh perhatian personal.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => scrollToSection('#pendaftaran')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm sm:text-base font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800 transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-teal-700"
              >
                <span>Daftar Siswa Baru</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('#galeri')}
                className="inline-flex items-center justify-center px-3 py-2 text-sm sm:text-base font-semibold text-slate-700 hover:text-teal-800 underline-offset-4 hover:underline transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 rounded"
              >
                Lihat Galeri Kegiatan
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="h-full min-h-[280px] sm:min-h-[340px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100 relative">
              {!imageFailed ? (
                <img
                  src={SCHOOL_INFO.heroImage}
                  alt="Suasana belajar anak-anak TK Mitra Pradana di ruang kelas sentra seni dan balok bersama ibu guru"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="w-full h-full lg:h-full object-cover aspect-[16/10] lg:aspect-auto"
                />
              ) : (
                <div className="w-full h-full min-h-[320px] flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-slate-100 to-teal-50">
                  <BookOpen className="w-10 h-10 text-teal-700 mb-3" />
                  <p className="font-display font-semibold text-slate-900">Ruang Kelas Sentra TK Mitra Pradana</p>
                  <p className="text-sm text-slate-600 mt-1">Pembelajaran aktif dan ramah anak</p>
                </div>
              )}
              <figcaption className="sr-only">
                Kegiatan belajar mengajar harian siswa TK Mitra Pradana
              </figcaption>
            </figure>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 border border-slate-200 rounded-xl bg-slate-50/70 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
          {HERO_METRICS.map((metric, idx) => (
            <div
              key={metric.label}
              className={`px-5 py-4 sm:px-6 sm:py-5 ${
                idx % 2 === 0 ? 'border-r border-slate-200 lg:border-r-0' : ''
              }`}
            >
              <div className="font-display text-xl sm:text-2xl font-bold text-slate-900 tabular-nums">
                {metric.value}
              </div>
              <div className="mt-1 text-xs sm:text-sm text-slate-600">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
