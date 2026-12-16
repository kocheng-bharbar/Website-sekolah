import {
  EXTRACURRICULARS,
  PROGRAMS,
  SCHOOL_INFO,
  SCHOOL_MISSIONS,
  SCHOOL_VISION,
  TEACHERS,
  TESTIMONIALS,
} from '../data/schoolData';

export default function ProfileSection() {
  const scrollToRegistration = () => {
    const target = document.querySelector('#pendaftaran');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <section id="profil" className="py-16 lg:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium text-teal-800 tracking-wide">
                Profil Sekolah · Berdiri Tahun {SCHOOL_INFO.foundedYear}
              </p>
              <h2 className="mt-3 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
                Rumah belajar pertama yang menghargai ritme tumbuh setiap anak.
              </h2>
              <p className="mt-4 text-base text-slate-600 leading-relaxed">
                Berdiri sejak 2012 di kawasan Cilandak Timur, TK Mitra Pradana memadukan Kurikulum Merdeka PAUD dengan pendekatan pembelajaran berbasis sentra. Kami percaya setiap anak memiliki keingintahuan alami yang berkembang optimal melalui pengalaman konkret, interaksi hangat, dan rutinitas harian yang terstruktur.
              </p>

              <div className="mt-8 pt-6 border-t border-slate-200">
                <h3 className="font-display text-lg font-semibold text-slate-900">Visi Sekolah</h3>
                <p className="mt-2 text-base text-slate-700 leading-relaxed">
                  “{SCHOOL_VISION}”
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
              <h3 className="font-display text-lg font-semibold text-slate-900">
                Misi Pendidikan TK Mitra Pradana
              </h3>
              <ol className="mt-5 divide-y divide-slate-100">
                {SCHOOL_MISSIONS.map((mission, index) => (
                  <li key={mission} className="py-4 first:pt-0 last:pb-0 flex gap-4">
                    <span className="font-mono text-sm font-medium text-teal-800 tabular-nums shrink-0 pt-0.5">
                      0{index + 1}.
                    </span>
                    <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                      {mission}
                    </p>
                  </li>
                ))}
              </ol>

              <div className="mt-8 pt-6 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <div className="text-xs text-slate-500">Kurikulum</div>
                  <div className="mt-1 text-sm font-semibold text-slate-900">Merdeka Bermain & Sentra</div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Status Akreditasi</div>
                  <div className="mt-1 text-sm font-semibold text-slate-900">{SCHOOL_INFO.accreditation}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Rapor Perkembangan</div>
                  <div className="mt-1 text-sm font-semibold text-slate-900">Portofolio & Konsultasi Berkala</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="program" className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-teal-800 tracking-wide">
              Jenjang & Kurikulum · Tahun Ajaran {SCHOOL_INFO.academicYear}
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
              Program belajar bertahap sesuai usia perkembangan.
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Setiap jenjang memiliki ruang kelas khusus dengan kapasitas terbatas agar guru dapat mendampingi setiap siswa secara personal.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {PROGRAMS.map((program) => (
              <article
                key={program.id}
                className="flex flex-col justify-between bg-white border border-slate-200 rounded-xl p-6 sm:p-7"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-slate-100">
                    <span className="font-mono text-sm font-medium text-teal-800 tabular-nums">
                      {program.number}
                    </span>
                    <span className="text-xs font-medium text-slate-500 tabular-nums">
                      {program.ageRange}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold text-slate-900">
                    {program.name}
                  </h3>

                  <p className="mt-2 text-xs text-slate-500 leading-relaxed">
                    {program.schedule}
                  </p>

                  <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {program.description}
                  </p>

                  <ul className="mt-5 pt-4 border-t border-slate-100 space-y-2">
                    {program.focusAreas.map((focus) => (
                      <li key={focus} className="text-sm text-slate-700 flex items-start gap-2.5">
                        <span className="text-teal-700 font-semibold" aria-hidden="true">–</span>
                        <span>{focus}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <span className="text-xs text-slate-500">{program.capacity}</span>
                  <button
                    type="button"
                    onClick={scrollToRegistration}
                    className="text-xs font-semibold text-teal-800 hover:text-teal-900 hover:underline underline-offset-4 whitespace-nowrap shrink-0 py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 rounded"
                  >
                    Daftar {program.id}
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 pt-10 border-t border-slate-200">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h3 className="font-display text-xl font-bold text-slate-900">
                  Kegiatan Ekstrakurikuler & Pembiasaan
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Sudah termasuk dalam program pembelajaran mingguan tanpa biaya tambahan.
                </p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {EXTRACURRICULARS.map((item) => (
                <div key={item.title} className="border border-slate-200 rounded-xl p-5 bg-slate-50/60">
                  <div className="text-xs text-slate-500 tabular-nums">{item.schedule}</div>
                  <h4 className="mt-1.5 font-display text-base font-semibold text-slate-900">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-14 pt-12 border-t border-slate-200 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7">
              <h3 className="font-display text-xl font-bold text-slate-900">
                Tenaga Pendidik Bersertifikat PAUD
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Seluruh wali kelas berkualifikasi sarjana pendidikan dan terlatih dalam pertolongan pertama anak serta komunikasi positif.
              </p>

              <div className="mt-6 divide-y divide-slate-200 border border-slate-200 rounded-xl bg-white">
                {TEACHERS.map((teacher) => (
                  <div key={teacher.name} className="p-4 sm:p-5 flex items-center gap-4">
                    <div
                      aria-hidden="true"
                      className="w-11 h-11 rounded-full bg-teal-50 border border-teal-200 text-teal-800 font-display font-bold text-sm flex items-center justify-center shrink-0"
                    >
                      {teacher.initials}
                    </div>
                    <div className="min-w-0">
                      <div className="font-display font-semibold text-slate-900 text-sm sm:text-base">
                        {teacher.name}
                      </div>
                      <div className="text-xs sm:text-sm text-slate-600 mt-0.5 flex flex-wrap items-center gap-x-2">
                        <span className="font-medium text-teal-800">{teacher.role}</span>
                        <span aria-hidden="true">·</span>
                        <span>{teacher.education}</span>
                        <span aria-hidden="true">·</span>
                        <span>{teacher.experience}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <h3 className="font-display text-xl font-bold text-slate-900">
                Suara Orang Tua Murid
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Pengalaman keluarga yang bertumbuh bersama TK Mitra Pradana.
              </p>

              <div className="mt-6 space-y-5">
                {TESTIMONIALS.map((item) => (
                  <blockquote
                    key={item.parentName}
                    className="border border-slate-200 rounded-xl p-6 bg-slate-50/70"
                  >
                    <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                      “{item.quote}”
                    </p>
                    <footer className="mt-4 pt-3 border-t border-slate-200/80">
                      <div className="text-sm font-semibold text-slate-900">{item.parentName}</div>
                      <div className="text-xs text-slate-500 mt-0.5">{item.childInfo}</div>
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
