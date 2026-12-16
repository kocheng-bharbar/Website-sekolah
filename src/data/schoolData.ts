import imgBalok from '../assets/images/galeri_bermain_balok_1797393809000.jpg';
import imgMelukis from '../assets/images/galeri_melukis_seni_1797393808569.jpg';
import imgMembaca from '../assets/images/galeri_membaca_cerita_1797393808533.jpg';
import imgBerkebun from '../assets/images/galeri_berkebun_outdoor_1797393808712.jpg';

export interface ProgramItem {
  number: string;
  id: 'KB' | 'TK A' | 'TK B';
  name: string;
  ageRange: string;
  schedule: string;
  capacity: string;
  description: string;
  focusAreas: string[];
}

export interface TeacherProfile {
  name: string;
  role: string;
  education: string;
  experience: string;
  initials: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  category: 'Belajar & Sentra' | 'Seni & Literasi' | 'Alam & Outdoor';
  date: string;
  program: string;
  caption: string;
  imageUrl: string;
  featured?: boolean;
}

export interface MonthlyAgendaItem {
  date: string;
  title: string;
  detail: string;
}

export interface TestimonialItem {
  quote: string;
  parentName: string;
  childInfo: string;
}

export interface FeeItem {
  component: string;
  kb: string;
  tk: string;
  note: string;
}

export const SCHOOL_INFO = {
  name: 'TK Mitra Pradana',
  npsn: '20554321',
  accreditation: 'Akreditasi A (BAN-PAUD)',
  foundedYear: 2012,
  academicYear: '2026/2027',
  address: 'Jl. Taman Pendidikan No. 28, Kel. Cilandak Timur, Kec. Pasar Minggu, Jakarta Selatan 12560',
  phone: '(021) 7824-5190',
  whatsapp: '0812-8450-2910',
  whatsappRaw: '6281284502910',
  email: 'info@tkmitrapradana.sch.id',
  hoursWeekday: 'Senin – Jumat, 07.00 – 14.00 WIB',
  hoursSaturday: 'Sabtu, 08.00 – 11.30 WIB (Layanan PPDB & Kunjungan)',
  heroImage: '/src/assets/images/hero_tk_classroom_1797393808156.jpg',
};

export const HERO_METRICS = [
  { value: '480+', label: 'Alumni Sejak 2012' },
  { value: '1 : 8', label: 'Rasio Guru & Murid' },
  { value: 'Akreditasi A', label: 'Peringkat BAN-PAUD' },
  { value: '07.30 – 12.00', label: 'Jam Belajar Inti' },
];

export const SCHOOL_VISION =
  'Membentuk generasi anak usia dini yang berkarakter santun, mandiri, gemar bereksplorasi, dan siap melangkah ke jenjang pendidikan dasar dengan rasa ingin tahu yang sehat.';

export const SCHOOL_MISSIONS = [
  'Menyelenggarakan pembelajaran berbasis sentra dan bermain bermakna yang menghargai keunikan ritme tumbuh kembang setiap anak.',
  'Menanamkan kebiasaan baik, empati sosial, kemandirian sehari-hari, serta kecintaan terhadap budaya Indonesia dan lingkungan alam.',
  'Membangun kemitraan aktif antara guru dan orang tua melalui laporan perkembangan berkala dan kegiatan keluarga di sekolah.',
  'Menyediakan ruang kelas yang terang, alat peraga edukatif kayu yang aman, serta taman bermain luar ruang yang terawat setiap hari.',
];

export const PROGRAMS: ProgramItem[] = [
  {
    number: '01.',
    id: 'KB',
    name: 'Kelompok Bermain (KB)',
    ageRange: 'Usia 2,5 – 4 Tahun',
    schedule: 'Senin, Rabu, Jumat · 08.00 – 10.30 WIB',
    capacity: 'Maks. 12 anak / kelas (2 guru pendamping)',
    description:
      'Masa pengenalan lingkungan sosial pertama yang hangat melalui stimulasi sensorik, koordinasi motorik kasar dan halus, serta latihan komunikasi ekspresif.',
    focusAreas: ['Adaptasi sosial & kemandirian', 'Stimulasi sensorik & motorik', 'Lagu, cerita & gerak ritmik'],
  },
  {
    number: '02.',
    id: 'TK A',
    name: 'Taman Kanak-Kanak A (TK A)',
    ageRange: 'Usia 4 – 5 Tahun',
    schedule: 'Senin – Jumat · 07.30 – 11.15 WIB',
    capacity: 'Maks. 16 anak / kelas (2 guru pendamping)',
    description:
      'Pendalaman belajar berbasis proyek dan sentra konstruksi, bahan alam, seni rupa, serta pengenalan prakeaksaraan dan konsep bilangan melalui permainan konkret.',
    focusAreas: ['Prakeaksaraan & fonik awal', 'Eksplorasi sains & berkebun', 'Kerja sama kelompok kecil'],
  },
  {
    number: '03.',
    id: 'TK B',
    name: 'Taman Kanak-Kanak B (TK B)',
    ageRange: 'Usia 5 – 6 Tahun',
    schedule: 'Senin – Jumat · 07.30 – 12.00 WIB',
    capacity: 'Maks. 16 anak / kelas (2 guru pendamping)',
    description:
      'Penguatan kesiapan bersekolah dasar mencakup literasi bertahap, logika matematika sederhana, pengelolaan emosi, tanggung jawab tugas, dan kepercayaan diri tampil.',
    focusAreas: ['Kesiapan membaca & berhitung', 'Proyek mini & presentasi', 'Regulasi diri & kepemimpinan'],
  },
];

export const EXTRACURRICULARS = [
  { title: 'Seni Lukis & Kriya', schedule: 'Selasa · 10.30 WIB', detail: 'Eksplorasi cat air, tanah liat, dan kolase bahan daur ulang.' },
  { title: 'Berkebun & Sains Alam', schedule: 'Rabu · 09.00 WIB', detail: 'Menanam sayuran organik di kebun sekolah dan mengamati siklus alam.' },
  { title: 'Bahasa Inggris Ceria', schedule: 'Kamis · 10.00 WIB', detail: 'Pengenalan kosakata harian melalui lagu, permainan peran, dan buku cerita.' },
  { title: 'Tari Nusantara & Angklung', schedule: 'Jumat · 09.30 WIB', detail: 'Melatih kelenturan gerak, rasa irama, dan kecintaan pada budaya daerah.' },
];

export const TEACHERS: TeacherProfile[] = [
  {
    name: 'Dra. Ratna Kusumawardani, M.Pd.',
    role: 'Kepala Sekolah',
    education: 'S2 Pendidikan Anak Usia Dini, UNJ',
    experience: '18 tahun pengalaman kepemimpinan PAUD',
    initials: 'RK',
  },
  {
    name: 'Siti Nurhaliza, S.Pd.',
    role: 'Wali Kelas TK B1',
    education: 'S1 PG-PAUD, Universitas Negeri Yogyakarta',
    experience: '9 tahun membimbing transisi TK ke SD',
    initials: 'SN',
  },
  {
    name: 'Nadia Pramesti, S.Psi.',
    role: 'Wali Kelas TK A1 & Koordinator Sentra',
    education: 'S1 Psikologi Pendidikan Anak',
    experience: '7 tahun pendekatan bermain berbasis sentra',
    initials: 'NP',
  },
  {
    name: 'Dian Pertiwi, S.Pd.',
    role: 'Wali Kelas Kelompok Bermain',
    education: 'S1 PG-PAUD, UPI Bandung',
    experience: '6 tahun stimulasi sensorik & motorik dini',
    initials: 'DP',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'sentra-kelas',
    title: 'Suasana Belajar di Sentra Seni & Konstruksi',
    category: 'Belajar & Sentra',
    date: '14 November 2026',
    program: 'TK A & TK B',
    caption: 'Anak-anak bebas memilih sudut kegiatan sesuai minatnya dengan pendampingan guru kelas dalam kelompok kecil yang tenang dan terang.',
    imageUrl: '/src/assets/images/hero_tk_classroom_1797393808156.jpg',
    featured: true,
  },
  {
    id: 'melukis-cat-air',
    title: 'Eksplorasi Warna & Melukis Bebas',
    category: 'Seni & Literasi',
    date: '22 Oktober 2026',
    program: 'TK A',
    caption: 'Melatih koordinasi tangan-mata, keberanian berekspresi, dan pengenalan pencampuran warna primer menggunakan cat air ramah anak.',
    imageUrl: '/src/assets/images/galeri_melukis_seni_1797393808569.jpg',
  },
  {
    id: 'berkebun-sayur',
    title: 'Merawat Kebun Sayur Organik Sekolah',
    category: 'Alam & Outdoor',
    date: '05 November 2026',
    program: 'TK A & TK B',
    caption: 'Kegiatan rutin menyiram selada dan tomat di kebun halaman sekolah untuk menumbuhkan rasa tanggung jawab dan kepedulian terhadap makhluk hidup.',
    imageUrl: '/src/assets/images/galeri_berkebun_outdoor_1797393808712.jpg',
  },
  {
    id: 'jembatan-balok',
    title: 'Proyek Membangun Jembatan Balok Kayu',
    category: 'Belajar & Sentra',
    date: '19 Oktober 2026',
    program: 'Kelompok Bermain & TK A',
    caption: 'Kerja sama berpasangan menyusun balok unit Montessori untuk mengenalkan keseimbangan, bentuk geometri, dan komunikasi dengan teman.',
    imageUrl: '/src/assets/images/galeri_bermain_balok_1797393809000.jpg',
  },
  {
    id: 'pojok-baca-kancil',
    title: 'Pojok Baca Pagi: Dongeng Nusantara',
    category: 'Seni & Literasi',
    date: '28 November 2026',
    program: 'Semua Jenjang',
    caption: 'Sesi bercerita interaktif sebelum memulai kegiatan sentra untuk memperkaya kosakata Bahasa Indonesia dan daya imajinasi anak.',
    imageUrl: '/src/assets/images/galeri_membaca_cerita_1797393808533.jpg',
  },
];

export const MONTHLY_AGENDA: MonthlyAgendaItem[] = [
  { date: '12 Jan 2027', title: 'Pembukaan Gelombang I PPDB 2026/2027', detail: 'Pendaftaran dan jadwal observasi kesiapan anak.' },
  { date: '24 Jan 2027', title: 'Open House & Kelas Percobaan Gratis', detail: 'Sabtu pagi pukul 08.30 – 11.00 WIB bersama orang tua.' },
  { date: '06 Feb 2027', title: 'Panen Raya Kebun Sekolah', detail: 'Siswa TK A & TK B memanen selada bersama orang tua.' },
  { date: '20 Feb 2027', title: 'Pameran Karya Seni & Buku Cerita Mini', detail: 'Apresiasi hasil karya satu semester di aula sekolah.' },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      'Sebelum masuk TK Mitra Pradana, putra kami sangat pemalu saat bertemu teman baru. Dalam satu semester di kelas Bu Nadia, ia jadi berani bercerita di depan kelas dan antusias setiap pagi berangkat ke sekolah.',
    parentName: 'Rina Wijaya',
    childInfo: 'Ibu dari Arka (Siswa TK B, Angkatan 2025/2026)',
  },
  {
    quote:
      'Kami menyukai pendekatan belajarnya yang tidak memaksa anak menghafal, tetapi mengajak mereka mencoba langsung—mulai dari menyusun balok hingga berkebun. Laporan perkembangan bulanannya juga sangat rinci.',
    parentName: 'Hendra Prakoso',
    childInfo: 'Ayah dari Kirana (Siswi TK A, Angkatan 2025/2026)',
  },
];

export const ADMISSION_FEES: FeeItem[] = [
  {
    component: 'Formulir & Observasi Kesiapan Anak',
    kb: 'Rp 200.000',
    tk: 'Rp 200.000',
    note: 'Dibayarkan satu kali saat verifikasi pendaftaran',
  },
  {
    component: 'Uang Pangkal & Fasilitas Pembelajaran',
    kb: 'Rp 4.200.000',
    tk: 'Rp 5.500.000',
    note: 'Berlaku selama masa studi (dapat dicicil 2×)',
  },
  {
    component: 'Seragam (3 Setel) & Perlengkapan Seni',
    kb: 'Rp 850.000',
    tk: 'Rp 950.000',
    note: 'Termasuk seragam harian, olahraga, batik, dan alat seni',
  },
  {
    component: 'SPP Bulanan',
    kb: 'Rp 650.000',
    tk: 'Rp 780.000',
    note: 'Sudah termasuk kegiatan ekstrakurikuler & bahan praktik',
  },
];

export const ADMISSION_REQUIREMENTS = [
  'Usia calon siswa per Juli 2026: minimal 2,5 tahun (KB), 4 tahun (TK A), atau 5 tahun (TK B).',
  'Salinan Akta Kelahiran calon siswa dan Kartu Keluarga (diserahkan saat verifikasi berkas di sekolah).',
  'Pas foto berwarna ukuran 3×4 sebanyak 2 lembar dengan latar belakang polos.',
  'Mengikuti sesi kunjungan perkenalan (playdate observasi 30 menit) bersama orang tua.',
];
