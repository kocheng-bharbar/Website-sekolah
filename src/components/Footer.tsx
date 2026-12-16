import { SCHOOL_INFO } from '../data/schoolData';

export default function Footer() {
  const scrollTo = (id: string) => {
    const target = document.querySelector(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-white py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 pb-8 border-b border-slate-200">
          <div className="max-w-sm">
            <div className="font-display text-lg font-bold text-slate-900">
              {SCHOOL_INFO.name}
            </div>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Lembaga Pendidikan Anak Usia Dini terakreditasi A dengan pendekatan bermain bermakna dan penguatan karakter sejak 2012.
            </p>
            <p className="mt-3 text-xs text-slate-500 tabular-nums">
              NPSN {SCHOOL_INFO.npsn} · {SCHOOL_INFO.accreditation}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
            <div>
              <div className="font-semibold text-slate-900">Navigasi</div>
              <ul className="mt-3 space-y-2 text-slate-600">
                <li>
                  <a href="#profil" onClick={(e) => { e.preventDefault(); scrollTo('#profil'); }} className="hover:text-slate-900">
                    Profil Sekolah
                  </a>
                </li>
                <li>
                  <a href="#program" onClick={(e) => { e.preventDefault(); scrollTo('#program'); }} className="hover:text-slate-900">
                    Program Kelas
                  </a>
                </li>
                <li>
                  <a href="#galeri" onClick={(e) => { e.preventDefault(); scrollTo('#galeri'); }} className="hover:text-slate-900">
                    Galeri Kegiatan
                  </a>
                </li>
                <li>
                  <a href="#pendaftaran" onClick={(e) => { e.preventDefault(); scrollTo('#pendaftaran'); }} className="hover:text-slate-900">
                    Pendaftaran PPDB
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <div className="font-semibold text-slate-900">Jenjang</div>
              <ul className="mt-3 space-y-2 text-slate-600">
                <li>Kelompok Bermain</li>
                <li>Taman Kanak-Kanak A</li>
                <li>Taman Kanak-Kanak B</li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <div className="font-semibold text-slate-900">Kontak</div>
              <ul className="mt-3 space-y-2 text-slate-600">
                <li className="tabular-nums">{SCHOOL_INFO.phone}</li>
                <li className="tabular-nums">WA {SCHOOL_INFO.whatsapp}</li>
                <li>{SCHOOL_INFO.email}</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {SCHOOL_INFO.name}. Seluruh hak cipta dilindungi.</p>
          <p>{SCHOOL_INFO.address}</p>
        </div>
      </div>
    </footer>
  );
}
