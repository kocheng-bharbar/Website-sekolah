document.addEventListener('DOMContentLoaded', () => {
  // Inisialisasi ikon Lucide & tahun footer
  if (window.lucide) {
    window.lucide.createIcons();
  }
  const yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ==========================================
  // 1. MENU NAVIGASI MOBILE
  // ==========================================
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const iconOpen = document.getElementById('menu-icon-open');
  const iconClose = document.getElementById('menu-icon-close');

  const toggleMobileMenu = (forceState) => {
    const isOpen = typeof forceState === 'boolean' ? forceState : mobileMenu.classList.contains('hidden');
    mobileMenu.classList.toggle('hidden', !isOpen);
    iconOpen.classList.toggle('hidden', isOpen);
    iconClose.classList.toggle('hidden', !isOpen);
    mobileBtn.setAttribute('aria-expanded', String(isOpen));
  };

  mobileBtn?.addEventListener('click', () => toggleMobileMenu());
  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => toggleMobileMenu(false));
  });

  // ==========================================
  // 2. GALERI FOTO, FILTER & LIGHTBOX MODAL
  // ==========================================
  const GALLERY_PHOTOS = [
    {
      id: 'sentra-kelas',
      title: 'Suasana Belajar di Sentra Seni & Konstruksi',
      category: 'Belajar & Sentra',
      date: '14 November 2026',
      program: 'TK A & TK B',
      caption: 'Anak-anak bebas memilih sudut kegiatan sesuai minatnya dengan pendampingan guru kelas dalam kelompok kecil yang tenang dan terang.',
      imageUrl: 'assets/images/hero_tk_classroom_1797393808156.jpg',
    },
    {
      id: 'melukis-cat-air',
      title: 'Eksplorasi Warna & Melukis Bebas',
      category: 'Seni & Literasi',
      date: '22 Oktober 2026',
      program: 'TK A',
      caption: 'Melatih koordinasi tangan-mata, keberanian berekspresi, dan pengenalan pencampuran warna primer menggunakan cat air ramah anak.',
      imageUrl: 'assets/images/galeri_melukis_seni_1797393808569.jpg',
    },
    {
      id: 'berkebun-sayur',
      title: 'Merawat Kebun Sayur Organik Sekolah',
      category: 'Alam & Outdoor',
      date: '05 November 2026',
      program: 'TK A & TK B',
      caption: 'Kegiatan rutin menyiram selada dan tomat di kebun halaman sekolah untuk menumbuhkan rasa tanggung jawab dan kepedulian terhadap makhluk hidup.',
      imageUrl: 'assets/images/galeri_berkebun_outdoor_1797393808712.jpg',
    },
    {
      id: 'jembatan-balok',
      title: 'Proyek Membangun Jembatan Balok Kayu',
      category: 'Belajar & Sentra',
      date: '19 Oktober 2026',
      program: 'Kelompok Bermain & TK A',
      caption: 'Kerja sama berpasangan menyusun balok unit Montessori untuk mengenalkan keseimbangan, bentuk geometri, dan komunikasi dengan teman.',
      imageUrl: 'assets/images/galeri_bermain_balok_1797393809000.jpg',
    },
    {
      id: 'pojok-baca-kancil',
      title: 'Pojok Baca Pagi: Dongeng Nusantara',
      category: 'Seni & Literasi',
      date: '28 November 2026',
      program: 'Semua Jenjang',
      caption: 'Sesi bercerita interaktif sebelum memulai kegiatan sentra untuk memperkaya kosakata Bahasa Indonesia dan daya imajinasi anak.',
      imageUrl: 'assets/images/galeri_membaca_cerita_1797393808533.jpg',
    },
  ];

  let activeCategory = 'Semua';
  let currentPhotos = [...GALLERY_PHOTOS];
  let lightboxIndex = null;

  const galleryGrid = document.getElementById('gallery-grid');
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const lightboxMeta = document.getElementById('lightbox-meta');
  const lightboxCaption = document.getElementById('lightbox-caption');

  function renderGallery() {
    currentPhotos =
      activeCategory === 'Semua'
        ? GALLERY_PHOTOS
        : GALLERY_PHOTOS.filter((p) => p.category === activeCategory);

    galleryGrid.innerHTML = currentPhotos
      .map((photo, index) => {
        const isFeatured = activeCategory === 'Semua' && index === 0;
        return `
          <article class="group bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col ${isFeatured ? 'md:col-span-2' : ''}">
            <button type="button" data-photo-index="${index}" aria-label="Perbesar foto ${photo.title}" class="open-lightbox-btn relative block w-full text-left overflow-hidden bg-slate-100">
              <img src="${photo.imageUrl}" alt="${photo.title}" class="w-full object-cover transition-transform duration-200 group-hover:scale-[1.02] ${isFeatured ? 'aspect-[16/9]' : 'aspect-[4/3]'}" />
              <span class="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-slate-900/75 text-white text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                <i data-lucide="maximize-2" class="w-3.5 h-3.5"></i>
                <span>Lihat Foto</span>
              </span>
            </button>
            <div class="p-5 sm:p-6 flex-1 flex flex-col justify-between">
              <div>
                <div class="text-xs text-slate-500 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                  <span class="font-medium text-teal-800">${photo.category}</span>
                  <span>·</span>
                  <span>${photo.program}</span>
                  <span>·</span>
                  <span class="tabular-nums">${photo.date}</span>
                </div>
                <h3 class="mt-2 font-display text-lg font-bold text-slate-900">${photo.title}</h3>
                <p class="mt-2 text-sm text-slate-600 leading-relaxed">${photo.caption}</p>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    if (window.lucide) window.lucide.createIcons();

    document.querySelectorAll('.open-lightbox-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        openLightbox(Number(btn.dataset.photoIndex));
      });
    });
  }

  function openLightbox(index) {
    lightboxIndex = index;
    const photo = currentPhotos[index];
    if (!photo) return;
    lightboxImg.src = photo.imageUrl;
    lightboxImg.alt = photo.title;
    lightboxTitle.textContent = photo.title;
    lightboxCounter.textContent = `${index + 1} / ${currentPhotos.length}`;
    lightboxMeta.innerHTML = `<span class="font-medium text-teal-800">${photo.category}</span><span>·</span><span>${photo.program}</span><span>·</span><span class="tabular-nums">${photo.date}</span>`;
    lightboxCaption.textContent = photo.caption;
    lightboxModal.classList.remove('hidden');
  }

  function closeLightbox() {
    lightboxIndex = null;
    lightboxModal.classList.add('hidden');
  }

  document.querySelectorAll('.gallery-filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.category;
      document.querySelectorAll('.gallery-filter-btn').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('bg-teal-700', active);
        b.classList.toggle('text-white', active);
        b.classList.toggle('text-slate-600', !active);
      });
      renderGallery();
    });
  });

  document.getElementById('lightbox-close')?.addEventListener('click', closeLightbox);
  lightboxModal?.addEventListener('click', (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });
  document.getElementById('lightbox-prev')?.addEventListener('click', () => {
    if (lightboxIndex !== null) {
      openLightbox((lightboxIndex - 1 + currentPhotos.length) % currentPhotos.length);
    }
  });
  document.getElementById('lightbox-next')?.addEventListener('click', () => {
    if (lightboxIndex !== null) {
      openLightbox((lightboxIndex + 1) % currentPhotos.length);
    }
  });
  window.addEventListener('keydown', (e) => {
    if (lightboxIndex === null) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') openLightbox((lightboxIndex + 1) % currentPhotos.length);
    if (e.key === 'ArrowLeft') openLightbox((lightboxIndex - 1 + currentPhotos.length) % currentPhotos.length);
  });

  renderGallery();

  // ==========================================
  // 3. TAB PPDB, FORMULIR & RIWAYAT (LOCALSTORAGE)
  // ==========================================
  const STORAGE_KEY = 'tk_mitra_pradana_registrations_v1';
  let records = [];
  try {
    records = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    records = [];
  }

  const recordsCountEl = document.getElementById('records-count');
  const recordsListEl = document.getElementById('records-list');
  const searchInput = document.getElementById('search-records');
  const ppdbForm = document.getElementById('ppdb-form');
  const ppdbReceipt = document.getElementById('ppdb-receipt');

  function saveRecords() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    } catch {}
    if (recordsCountEl) recordsCountEl.textContent = records.length;
    renderRecords();
  }

  function switchPpdbTab(tabName) {
    document.querySelectorAll('.ppdb-tab-btn').forEach((btn) => {
      const isSelected = btn.dataset.ppdbTab === tabName;
      btn.classList.toggle('bg-white', isSelected);
      btn.classList.toggle('text-slate-900', isSelected);
      btn.classList.toggle('shadow-xs', isSelected);
      btn.classList.toggle('text-slate-600', !isSelected);
    });
    document.querySelectorAll('.ppdb-tab-panel').forEach((panel) => {
      panel.classList.toggle('hidden', panel.id !== `tab-${tabName}`);
    });
  }

  document.querySelectorAll('.ppdb-tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => switchPpdbTab(btn.dataset.ppdbTab));
  });
  document.querySelectorAll('[data-switch-tab]').forEach((btn) => {
    btn.addEventListener('click', () => switchPpdbTab(btn.dataset.switchTab));
  });

  function showReceipt(rec) {
    ppdbForm.classList.add('hidden');
    ppdbReceipt.classList.remove('hidden');
    ppdbReceipt.innerHTML = `
      <div class="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-teal-200/70">
        <div>
          <div class="inline-flex items-center gap-2 text-xs font-semibold text-teal-800">
            <i data-lucide="check" class="w-4 h-4"></i>
            <span>Pendaftaran Berhasil Dicatat</span>
          </div>
          <h3 class="mt-2 font-display text-2xl font-bold text-slate-900">Bukti Pendaftaran Siswa Baru</h3>
          <p class="mt-1 text-sm text-slate-600">Simpan nomor registrasi di bawah ini untuk verifikasi berkas dan jadwal observasi di sekolah.</p>
        </div>
        <div class="text-left sm:text-right">
          <div class="text-xs text-slate-500">Nomor Registrasi</div>
          <div class="mt-0.5 font-mono text-lg font-bold text-teal-800 tabular-nums">${rec.registrationNumber}</div>
        </div>
      </div>

      <dl class="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 text-sm">
        <div>
          <dt class="text-xs text-slate-500">Nama Calon Siswa</dt>
          <dd class="mt-0.5 font-semibold text-slate-900">${rec.childName} (${rec.childNickname})</dd>
        </div>
        <div>
          <dt class="text-xs text-slate-500">Pilihan Program</dt>
          <dd class="mt-0.5 font-semibold text-slate-900">${rec.program} · TA ${rec.academicYear}</dd>
        </div>
        <div>
          <dt class="text-xs text-slate-500">Tempat, Tanggal Lahir</dt>
          <dd class="mt-0.5 text-slate-800 tabular-nums">${rec.birthPlace}, ${rec.birthDate}</dd>
        </div>
        <div>
          <dt class="text-xs text-slate-500">Orang Tua / Wali</dt>
          <dd class="mt-0.5 text-slate-800">${rec.parentName} (${rec.parentRelation})</dd>
        </div>
        <div>
          <dt class="text-xs text-slate-500">Kontak WhatsApp &amp; Email</dt>
          <dd class="mt-0.5 text-slate-800 tabular-nums">${rec.whatsapp} · ${rec.email}</dd>
        </div>
        <div>
          <dt class="text-xs text-slate-500">Status Pendaftaran</dt>
          <dd class="mt-0.5 font-medium text-teal-800">${rec.status}</dd>
        </div>
      </dl>

      <div class="mt-8 pt-5 border-t border-teal-200/70 flex flex-wrap items-center gap-3">
        <button id="copy-reg-btn" type="button" class="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-800 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 min-h-[42px]">
          <i data-lucide="copy" class="w-4 h-4"></i>
          <span>Salin Nomor Registrasi</span>
        </button>
        <button type="button" onclick="window.print()" class="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-800 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 min-h-[42px]">
          <i data-lucide="printer" class="w-4 h-4"></i>
          <span>Cetak Bukti</span>
        </button>
        <button id="new-reg-btn" type="button" class="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800 min-h-[42px]">
          <span>Daftarkan Anak Lainnya</span>
        </button>
      </div>
    `;

    if (window.lucide) window.lucide.createIcons();

    document.getElementById('copy-reg-btn')?.addEventListener('click', async (e) => {
      try {
        await navigator.clipboard.writeText(rec.registrationNumber);
        e.currentTarget.innerHTML = '<i data-lucide="check" class="w-4 h-4 text-teal-700"></i><span>Nomor Disalin</span>';
        if (window.lucide) window.lucide.createIcons();
      } catch {}
    });

    document.getElementById('new-reg-btn')?.addEventListener('click', () => {
      ppdbReceipt.classList.add('hidden');
      ppdbForm.classList.remove('hidden');
    });
  }

  ppdbForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    document.querySelectorAll('[data-error]').forEach((el) => el.classList.add('hidden'));

    const data = {
      childName: document.getElementById('childName').value.trim(),
      childNickname: document.getElementById('childNickname').value.trim(),
      birthPlace: document.getElementById('birthPlace').value.trim(),
      birthDate: document.getElementById('birthDate').value,
      gender: document.getElementById('gender').value,
      program: document.getElementById('program').value,
      parentName: document.getElementById('parentName').value.trim(),
      parentRelation: document.getElementById('parentRelation').value,
      whatsapp: document.getElementById('whatsapp').value.trim(),
      email: document.getElementById('email').value.trim(),
      address: document.getElementById('address').value.trim(),
      medicalNotes: document.getElementById('medicalNotes').value.trim() || 'Tidak ada catatan khusus',
      agreed: document.getElementById('agreed').checked,
    };

    const errors = {};
    if (data.childName.length < 3) errors.childName = 'Nama lengkap calon siswa minimal 3 karakter.';
    if (data.childNickname.length < 2) errors.childNickname = 'Nama panggilan wajib diisi.';
    if (data.birthPlace.length < 2) errors.birthPlace = 'Tempat lahir wajib diisi.';
    if (!data.birthDate) {
      errors.birthDate = 'Tanggal lahir wajib diisi.';
    } else {
      const yr = new Date(data.birthDate).getFullYear();
      if (yr < 2018 || yr > 2025) errors.birthDate = 'Usia calon siswa harus berada di rentang usia PAUD (lahir 2019–2024).';
    }
    if (data.parentName.length < 3) errors.parentName = 'Nama lengkap orang tua/wali wajib diisi.';
    if (!/^(\+62|62|0)8[1-9][0-9]{7,11}$/.test(data.whatsapp.replace(/[\s-]/g, ''))) {
      errors.whatsapp = 'Masukkan nomor WhatsApp Indonesia yang valid (contoh: 081234567890).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = 'Masukkan alamat email yang valid.';
    if (data.address.length < 10) errors.address = 'Alamat domisili lengkap minimal 10 karakter.';
    if (!data.agreed) errors.agreed = 'Centang pernyataan kebenaran data sebelum mengirim formulir.';

    if (Object.keys(errors).length > 0) {
      Object.entries(errors).forEach(([field, msg]) => {
        const errEl = document.querySelector(`[data-error="${field}"]`);
        if (errEl) {
          errEl.textContent = msg;
          errEl.classList.remove('hidden');
        }
      });
      return;
    }

    const newRecord = {
      id: `${Date.now()}`,
      registrationNumber: `PPDB-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      submittedAt: new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' }),
      status: 'Menunggu Verifikasi Berkas',
      academicYear: '2026/2027',
      ...data,
    };

    records.unshift(newRecord);
    saveRecords();
    ppdbForm.reset();
    showReceipt(newRecord);
  });

  function renderRecords() {
    if (!recordsListEl) return;
    const q = (searchInput?.value || '').trim().toLowerCase();
    const filtered = records.filter(
      (item) =>
        !q ||
        item.registrationNumber.toLowerCase().includes(q) ||
        item.childName.toLowerCase().includes(q) ||
        item.parentName.toLowerCase().includes(q)
    );

    if (filtered.length === 0) {
      recordsListEl.innerHTML = `
        <div class="py-12 text-center">
          <i data-lucide="file-text" class="w-9 h-9 text-slate-400 mx-auto mb-3"></i>
          <p class="font-display font-semibold text-slate-800">
            ${records.length === 0 ? 'Belum ada pendaftaran yang dikirimkan' : 'Data pendaftaran tidak ditemukan'}
          </p>
          <p class="text-sm text-slate-600 mt-1 max-w-md mx-auto">
            ${records.length === 0 ? 'Silakan isi Formulir Pendaftaran untuk mendapatkan Nomor Registrasi resmi TK Mitra Pradana.' : 'Periksa kembali ejaan nama calon siswa atau nomor registrasi PPDB.'}
          </p>
        </div>
      `;
      if (window.lucide) window.lucide.createIcons();
      return;
    }

    recordsListEl.innerHTML = `<div class="space-y-4">${filtered
      .map(
        (item) => `
        <div class="bg-white border border-slate-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div class="text-xs text-slate-500 flex flex-wrap items-center gap-x-2">
              <span class="font-mono font-semibold text-teal-800 tabular-nums">${item.registrationNumber}</span>
              <span>·</span><span>Program ${item.program}</span>
              <span>·</span><span class="tabular-nums">Dikirim ${item.submittedAt}</span>
            </div>
            <div class="mt-1 font-display text-base font-bold text-slate-900">${item.childName} (${item.childNickname})</div>
            <div class="mt-1 text-xs sm:text-sm text-slate-600">Wali: ${item.parentName} · WhatsApp ${item.whatsapp} · Status: ${item.status}</div>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <button type="button" data-view-id="${item.id}" class="view-record-btn px-3.5 py-2 text-xs font-semibold text-teal-800 bg-teal-50 border border-teal-200 rounded-lg hover:bg-teal-100 min-h-[38px]">Lihat Bukti</button>
            <button type="button" data-delete-id="${item.id}" aria-label="Hapus riwayat" class="delete-record-btn p-2 text-slate-500 hover:text-rose-700 hover:bg-rose-50 rounded-lg min-h-[38px] min-w-[38px] flex items-center justify-center">
              <i data-lucide="trash-2" class="w-4 h-4"></i>
            </button>
          </div>
        </div>`
      )
      .join('')}</div>`;

    if (window.lucide) window.lucide.createIcons();

    document.querySelectorAll('.view-record-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const found = records.find((r) => r.id === btn.dataset.viewId);
        if (found) {
          showReceipt(found);
          switchPpdbTab('formulir');
        }
      });
    });

    document.querySelectorAll('.delete-record-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        records = records.filter((r) => r.id !== btn.dataset.deleteId);
        saveRecords();
      });
    });
  }

  searchInput?.addEventListener('input', renderRecords);
  saveRecords();

  // ==========================================
  // 4. FORMULIR JADWAL KUNJUNGAN (SCHOOL TOUR)
  // ==========================================
  const tourForm = document.getElementById('tour-form');
  const tourError = document.getElementById('tour-error');
  const tourConfirmed = document.getElementById('tour-confirmed');

  tourForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    tourError.classList.add('hidden');

    const parentName = document.getElementById('tourParent').value.trim();
    const whatsapp = document.getElementById('tourWa').value.trim();
    const visitDate = document.getElementById('tourDate').value;
    const visitSlot = document.getElementById('tourSlot').value;
    const program = document.getElementById('tourProgram').value;

    if (parentName.length < 3) {
      tourError.textContent = 'Mohon masukkan nama orang tua atau wali minimal 3 karakter.';
      tourError.classList.remove('hidden');
      return;
    }
    if (!/^(\+62|62|0)8[1-9][0-9]{7,11}$/.test(whatsapp.replace(/[\s-]/g, ''))) {
      tourError.textContent = 'Mohon masukkan nomor WhatsApp aktif yang valid (contoh: 081234567890).';
      tourError.classList.remove('hidden');
      return;
    }
    if (!visitDate) {
      tourError.textContent = 'Silakan pilih tanggal rencana kunjungan.';
      tourError.classList.remove('hidden');
      return;
    }

    tourForm.classList.add('hidden');
    tourConfirmed.classList.remove('hidden');
    tourConfirmed.innerHTML = `
      <div class="flex items-center gap-2 text-sm font-semibold text-teal-800">
        <i data-lucide="check" class="w-4 h-4"></i>
        <span>Permohonan Kunjungan Tercatat</span>
      </div>
      <p class="mt-2 text-sm text-slate-700 leading-relaxed">
        Terima kasih, Bapak/Ibu <strong>${parentName}</strong>. Kunjungan untuk program <strong>${program}</strong> dijadwalkan pada tanggal <span class="font-mono tabular-nums">${visitDate}</span> pukul <span class="tabular-nums">${visitSlot}</span>. Tim kami akan mengirimkan konfirmasi ke WhatsApp <span class="tabular-nums">${whatsapp}</span>.
      </p>
      <button id="reset-tour-btn" type="button" class="mt-4 text-xs font-semibold text-teal-800 hover:underline underline-offset-4">
        Buat jadwal kunjungan lainnya
      </button>
    `;
    if (window.lucide) window.lucide.createIcons();

    document.getElementById('reset-tour-btn')?.addEventListener('click', () => {
      tourForm.reset();
      tourConfirmed.classList.add('hidden');
      tourForm.classList.remove('hidden');
    });
  });
});