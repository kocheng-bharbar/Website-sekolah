import { useEffect, useState } from 'react';
import { Calendar, ChevronLeft, ChevronRight, Image as ImageIcon, Maximize2, X } from 'lucide-react';
import { GALLERY_PHOTOS, MONTHLY_AGENDA, type GalleryPhoto } from '../data/schoolData';

type CategoryFilter = 'Semua' | GalleryPhoto['category'];

const CATEGORIES: CategoryFilter[] = [
  'Semua',
  'Belajar & Sentra',
  'Seni & Literasi',
  'Alam & Outdoor',
];

export default function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('Semua');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredPhotos =
    activeCategory === 'Semua'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((photo) => photo.category === activeCategory);

  const selectedPhoto = selectedIndex !== null ? filteredPhotos[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredPhotos.length
        );
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, filteredPhotos.length]);

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section id="galeri" className="py-16 lg:py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-teal-800 tracking-wide">
              Dokumentasi Kegiatan · Semester Ganjil 2026/2027
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
              Galeri kegiatan harian dan eksplorasi siswa.
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Potret aktivitas nyata di kelas sentra, pojok literasi, studio seni, dan kebun sekolah TK Mitra Pradana.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter kategori galeri"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-white border border-slate-200 rounded-lg self-start lg:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveCategory(category);
                    setSelectedIndex(null);
                  }}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[38px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${
                    isActive
                      ? 'bg-teal-700 text-white'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPhotos.map((photo, index) => {
            const isFeatured = activeCategory === 'Semua' && index === 0;
            const hasFailed = failedImages[photo.id];

            return (
              <article
                key={photo.id}
                className={`group bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col ${
                  isFeatured ? 'md:col-span-2' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedIndex(index)}
                  aria-label={`Perbesar foto ${photo.title}`}
                  className="relative block w-full text-left overflow-hidden bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal-700"
                >
                  {!hasFailed ? (
                    <img
                      src={photo.imageUrl}
                      alt={photo.title}
                      referrerPolicy="no-referrer"
                      onError={() => markImageFailed(photo.id)}
                      className={`w-full object-cover transition-transform duration-200 group-hover:scale-[1.02] ${
                        isFeatured ? 'aspect-[16/9]' : 'aspect-[4/3]'
                      }`}
                    />
                  ) : (
                    <div
                      className={`w-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-slate-100 to-teal-50 ${
                        isFeatured ? 'aspect-[16/9]' : 'aspect-[4/3]'
                      }`}
                    >
                      <ImageIcon className="w-8 h-8 text-teal-700 mb-2" />
                      <span className="text-sm font-medium text-slate-800">{photo.title}</span>
                    </div>
                  )}

                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-slate-900/75 text-white text-xs font-medium opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-150">
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>Lihat Foto</span>
                  </span>
                </button>

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-xs text-slate-500 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                      <span className="font-medium text-teal-800">{photo.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{photo.program}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{photo.date}</span>
                    </div>
                    <h3 className="mt-2 font-display text-lg font-bold text-slate-900">
                      {photo.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {photo.caption}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}

          <aside className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-100">
                <h3 className="font-display text-lg font-bold text-slate-900">
                  Agenda Terdekat
                </h3>
                <Calendar className="w-4 h-4 text-teal-700 shrink-0" aria-hidden="true" />
              </div>

              <ul className="mt-4 divide-y divide-slate-100">
                {MONTHLY_AGENDA.map((item) => (
                  <li key={item.title} className="py-3.5 first:pt-0 last:pb-0">
                    <div className="font-mono text-xs font-medium text-teal-800 tabular-nums">
                      {item.date}
                    </div>
                    <div className="mt-1 text-sm font-semibold text-slate-900">
                      {item.title}
                    </div>
                    <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                      {item.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100">
              <a
                href="#kontak"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#kontak')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="text-xs font-semibold text-teal-800 hover:text-teal-900 hover:underline underline-offset-4"
              >
                Jadwalkan kunjungan Open House →
              </a>
            </div>
          </aside>
        </div>
      </div>

      {selectedPhoto && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.title}
          className="fixed inset-0 z-50 bg-slate-950/85 flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="bg-white rounded-xl max-w-4xl w-full overflow-hidden border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-slate-200">
              <div className="text-xs sm:text-sm text-slate-500 flex items-center gap-2 truncate">
                <span className="font-semibold text-slate-900 truncate">{selectedPhoto.title}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums shrink-0">
                  {selectedIndex + 1} / {filteredPhotos.length}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Tutup tampilan foto"
                className="w-10 h-10 rounded-lg inline-flex items-center justify-center text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-slate-100">
              <img
                src={selectedPhoto.imageUrl}
                alt={selectedPhoto.title}
                referrerPolicy="no-referrer"
                className="w-full max-h-[65vh] object-contain mx-auto bg-slate-950"
              />

              {filteredPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + filteredPhotos.length) % filteredPhotos.length
                      )
                    }
                    aria-label="Foto sebelumnya"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 text-slate-900 hover:bg-white flex items-center justify-center border border-slate-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedIndex((selectedIndex + 1) % filteredPhotos.length)}
                    aria-label="Foto berikutnya"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 text-slate-900 hover:bg-white flex items-center justify-center border border-slate-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="px-5 py-4 bg-white border-t border-slate-200">
              <div className="text-xs text-slate-500 flex flex-wrap items-center gap-x-2">
                <span className="font-medium text-teal-800">{selectedPhoto.category}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedPhoto.program}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{selectedPhoto.date}</span>
              </div>
              <p className="mt-1.5 text-sm text-slate-700 leading-relaxed">
                {selectedPhoto.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
