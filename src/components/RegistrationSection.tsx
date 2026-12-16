import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, FileText, Printer, Search, Trash2 } from 'lucide-react';
import { ADMISSION_FEES, ADMISSION_REQUIREMENTS, SCHOOL_INFO } from '../data/schoolData';

export interface RegistrationRecord {
  id: string;
  registrationNumber: string;
  submittedAt: string;
  status: 'Menunggu Verifikasi Berkas' | 'Terjadwal Observasi';
  childName: string;
  childNickname: string;
  birthPlace: string;
  birthDate: string;
  gender: 'Laki-laki' | 'Perempuan';
  program: 'KB' | 'TK A' | 'TK B';
  academicYear: string;
  parentName: string;
  parentRelation: 'Ibu' | 'Ayah' | 'Wali';
  whatsapp: string;
  email: string;
  address: string;
  medicalNotes: string;
}

type RegistrationTab = 'formulir' | 'biaya' | 'riwayat';

const STORAGE_KEY = 'tk_mitra_pradana_registrations_v1';

interface FormState {
  childName: string;
  childNickname: string;
  birthPlace: string;
  birthDate: string;
  gender: 'Laki-laki' | 'Perempuan';
  program: 'KB' | 'TK A' | 'TK B';
  parentName: string;
  parentRelation: 'Ibu' | 'Ayah' | 'Wali';
  whatsapp: string;
  email: string;
  address: string;
  medicalNotes: string;
  agreed: boolean;
}

const INITIAL_FORM: FormState = {
  childName: '',
  childNickname: '',
  birthPlace: '',
  birthDate: '',
  gender: 'Perempuan',
  program: 'TK A',
  parentName: '',
  parentRelation: 'Ibu',
  whatsapp: '',
  email: '',
  address: '',
  medicalNotes: '',
  agreed: false,
};

const ADMISSION_STEPS = [
  {
    step: '01.',
    title: 'Isi Formulir Daring',
    detail: 'Lengkapi data calon siswa dan orang tua untuk memperoleh Nomor Registrasi resmi.',
  },
  {
    step: '02.',
    title: 'Konfirmasi Jadwal Kunjungan',
    detail: 'Tim administrasi menghubungi WhatsApp orang tua maksimal 1×24 jam kerja.',
  },
  {
    step: '03.',
    title: 'Observasi Bermain (30 Menit)',
    detail: 'Calon siswa bermain bersama guru kelas untuk pemetaan kesiapan dan minat.',
  },
  {
    step: '04.',
    title: 'Daftar Ulang & Pengukuran Seragam',
    detail: 'Penyerahan salinan berkas Akta/KK dan penyelesaian administrasi awal.',
  },
];

function generateRegistrationNumber(): string {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `PPDB-2026-${randomDigits}`;
}

export default function RegistrationSection() {
  const [activeTab, setActiveTab] = useState<RegistrationTab>('formulir');
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submittedRecord, setSubmittedRecord] = useState<RegistrationRecord | null>(null);
  const [records, setRecords] = useState<RegistrationRecord[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as RegistrationRecord[]) : [];
    } catch {
      return [];
    }
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [records]);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};

    if (form.childName.trim().length < 3) {
      nextErrors.childName = 'Nama lengkap calon siswa minimal 3 karakter.';
    }
    if (form.childNickname.trim().length < 2) {
      nextErrors.childNickname = 'Nama panggilan wajib diisi.';
    }
    if (form.birthPlace.trim().length < 2) {
      nextErrors.birthPlace = 'Tempat lahir wajib diisi.';
    }
    if (!form.birthDate) {
      nextErrors.birthDate = 'Tanggal lahir wajib diisi.';
    } else {
      const birthYear = new Date(form.birthDate).getFullYear();
      if (birthYear < 2018 || birthYear > 2025) {
        nextErrors.birthDate = 'Usia calon siswa harus berada di rentang usia PAUD (lahir 2019–2024).';
      }
    }
    if (form.parentName.trim().length < 3) {
      nextErrors.parentName = 'Nama lengkap orang tua/wali wajib diisi.';
    }

    const cleanWa = form.whatsapp.replace(/[\s-]/g, '');
    if (!/^(\+62|62|0)8[1-9][0-9]{7,11}$/.test(cleanWa)) {
      nextErrors.whatsapp = 'Masukkan nomor WhatsApp Indonesia yang valid (contoh: 081234567890).';
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Masukkan alamat email yang valid.';
    }

    if (form.address.trim().length < 10) {
      nextErrors.address = 'Alamat domisili lengkap minimal 10 karakter.';
    }

    if (!form.agreed) {
      nextErrors.agreed = 'Centang pernyataan kebenaran data sebelum mengirim formulir.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;

    const newRecord: RegistrationRecord = {
      id: `${Date.now()}`,
      registrationNumber: generateRegistrationNumber(),
      submittedAt: new Date().toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
      }),
      status: 'Menunggu Verifikasi Berkas',
      childName: form.childName.trim(),
      childNickname: form.childNickname.trim(),
      birthPlace: form.birthPlace.trim(),
      birthDate: form.birthDate,
      gender: form.gender,
      program: form.program,
      academicYear: SCHOOL_INFO.academicYear,
      parentName: form.parentName.trim(),
      parentRelation: form.parentRelation,
      whatsapp: form.whatsapp.trim(),
      email: form.email.trim(),
      address: form.address.trim(),
      medicalNotes: form.medicalNotes.trim() || 'Tidak ada catatan khusus',
    };

    setRecords((prev) => [newRecord, ...prev]);
    setSubmittedRecord(newRecord);
    setForm(INITIAL_FORM);
    setErrors({});
  };

  const handleCopyNumber = async (regNumber: string) => {
    try {
      await navigator.clipboard.writeText(regNumber);
      setCopiedId(regNumber);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  const handleDeleteRecord = (id: string) => {
    setRecords((prev) => prev.filter((item) => item.id !== id));
    if (submittedRecord?.id === id) {
      setSubmittedRecord(null);
    }
  };

  const filteredRecords = records.filter((item) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      item.registrationNumber.toLowerCase().includes(q) ||
      item.childName.toLowerCase().includes(q) ||
      item.parentName.toLowerCase().includes(q)
    );
  });

  return (
    <section id="pendaftaran" className="py-16 lg:py-20 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-teal-800 tracking-wide">
              Penerimaan Peserta Didik Baru (PPDB) · Tahun Ajaran {SCHOOL_INFO.academicYear}
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
              Pendaftaran siswa baru secara daring dan transparan.
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Isi formulir pendaftaran untuk mengamankan kuota kelas KB, TK A, atau TK B, lihat rincian biaya pendidikan, atau periksa bukti pendaftaran Anda.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Menu Pendaftaran Siswa Baru"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-lg self-start lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'formulir'}
              onClick={() => setActiveTab('formulir')}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[38px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${
                activeTab === 'formulir'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Formulir Pendaftaran
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'biaya'}
              onClick={() => setActiveTab('biaya')}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[38px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${
                activeTab === 'biaya'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Alur &amp; Rincian Biaya
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'riwayat'}
              onClick={() => setActiveTab('riwayat')}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[38px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${
                activeTab === 'riwayat'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Cek Pendaftaran ({records.length})
            </button>
          </div>
        </div>

        {activeTab === 'formulir' && (
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-6">
              <div className="border border-slate-200 rounded-xl p-6 bg-slate-50/70">
                <h3 className="font-display text-lg font-bold text-slate-900">
                  Alur Pendaftaran
                </h3>
                <ol className="mt-4 divide-y divide-slate-200/80">
                  {ADMISSION_STEPS.map((item) => (
                    <li key={item.step} className="py-3.5 first:pt-0 last:pb-0 flex gap-3.5">
                      <span className="font-mono text-xs font-semibold text-teal-800 tabular-nums pt-0.5 shrink-0">
                        {item.step}
                      </span>
                      <div>
                        <div className="text-sm font-semibold text-slate-900">{item.title}</div>
                        <p className="mt-0.5 text-xs text-slate-600 leading-relaxed">{item.detail}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="border border-slate-200 rounded-xl p-6 bg-white">
                <h3 className="font-display text-base font-bold text-slate-900">
                  Persyaratan Berkas
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {ADMISSION_REQUIREMENTS.map((req) => (
                    <li key={req} className="text-xs sm:text-sm text-slate-600 leading-relaxed flex items-start gap-2">
                      <span className="text-teal-700 font-bold" aria-hidden="true">–</span>
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-8">
              {submittedRecord ? (
                <div className="border border-teal-200 bg-teal-50/40 rounded-xl p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-teal-200/70">
                    <div>
                      <div className="inline-flex items-center gap-2 text-xs font-semibold text-teal-800">
                        <Check className="w-4 h-4" />
                        <span>Pendaftaran Berhasil Dicatat</span>
                      </div>
                      <h3 className="mt-2 font-display text-2xl font-bold text-slate-900">
                        Bukti Pendaftaran Siswa Baru
                      </h3>
                      <p className="mt-1 text-sm text-slate-600">
                        Simpan nomor registrasi di bawah ini untuk verifikasi berkas dan jadwal observasi di sekolah.
                      </p>
                    </div>
                    <div className="text-left sm:text-right">
                      <div className="text-xs text-slate-500">Nomor Registrasi</div>
                      <div className="mt-0.5 font-mono text-lg font-bold text-teal-800 tabular-nums">
                        {submittedRecord.registrationNumber}
                      </div>
                    </div>
                  </div>

                  <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 text-sm">
                    <div>
                      <dt className="text-xs text-slate-500">Nama Calon Siswa</dt>
                      <dd className="mt-0.5 font-semibold text-slate-900">
                        {submittedRecord.childName} ({submittedRecord.childNickname})
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Pilihan Program</dt>
                      <dd className="mt-0.5 font-semibold text-slate-900">
                        {submittedRecord.program} · TA {submittedRecord.academicYear}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Tempat, Tanggal Lahir</dt>
                      <dd className="mt-0.5 text-slate-800 tabular-nums">
                        {submittedRecord.birthPlace}, {submittedRecord.birthDate}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Orang Tua / Wali</dt>
                      <dd className="mt-0.5 text-slate-800">
                        {submittedRecord.parentName} ({submittedRecord.parentRelation})
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Kontak WhatsApp &amp; Email</dt>
                      <dd className="mt-0.5 text-slate-800 tabular-nums">
                        {submittedRecord.whatsapp} · {submittedRecord.email}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Status Pendaftaran</dt>
                      <dd className="mt-0.5 font-medium text-teal-800">{submittedRecord.status}</dd>
                    </div>
                  </dl>

                  <div className="mt-8 pt-5 border-t border-teal-200/70 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleCopyNumber(submittedRecord.registrationNumber)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-800 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors min-h-[42px]"
                    >
                      {copiedId === submittedRecord.registrationNumber ? (
                        <>
                          <Check className="w-4 h-4 text-teal-700" />
                          <span>Nomor Disalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>Salin Nomor Registrasi</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-800 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors min-h-[42px]"
                    >
                      <Printer className="w-4 h-4" />
                      <span>Cetak Bukti</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSubmittedRecord(null)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800 transition-colors min-h-[42px]"
                    >
                      <span>Daftarkan Anak Lainnya</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="border border-slate-200 rounded-xl p-6 sm:p-8 bg-white space-y-6"
                >
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-900">
                      01. Data Calon Siswa
                    </h3>
                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="childName" className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Nama Lengkap Anak <span className="text-rose-700">*</span>
                        </label>
                        <input
                          id="childName"
                          type="text"
                          value={form.childName}
                          onChange={(e) => setForm({ ...form, childName: e.target.value })}
                          placeholder="Contoh: Kirana Putri Pratama"
                          className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700 focus:border-teal-700"
                        />
                        {errors.childName && (
                          <p className="mt-1 text-xs text-rose-700">{errors.childName}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="childNickname" className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Nama Panggilan <span className="text-rose-700">*</span>
                        </label>
                        <input
                          id="childNickname"
                          type="text"
                          value={form.childNickname}
                          onChange={(e) => setForm({ ...form, childNickname: e.target.value })}
                          placeholder="Contoh: Kirana"
                          className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700 focus:border-teal-700"
                        />
                        {errors.childNickname && (
                          <p className="mt-1 text-xs text-rose-700">{errors.childNickname}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="birthPlace" className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Tempat Lahir <span className="text-rose-700">*</span>
                        </label>
                        <input
                          id="birthPlace"
                          type="text"
                          value={form.birthPlace}
                          onChange={(e) => setForm({ ...form, birthPlace: e.target.value })}
                          placeholder="Contoh: Jakarta"
                          className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700 focus:border-teal-700"
                        />
                        {errors.birthPlace && (
                          <p className="mt-1 text-xs text-rose-700">{errors.birthPlace}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="birthDate" className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Tanggal Lahir <span className="text-rose-700">*</span>
                        </label>
                        <input
                          id="birthDate"
                          type="date"
                          value={form.birthDate}
                          onChange={(e) => setForm({ ...form, birthDate: e.target.value })}
                          className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg tabular-nums focus:outline-none focus:ring-2 focus:ring-teal-700 focus:border-teal-700"
                        />
                        {errors.birthDate && (
                          <p className="mt-1 text-xs text-rose-700">{errors.birthDate}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="gender" className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Jenis Kelamin
                        </label>
                        <select
                          id="gender"
                          value={form.gender}
                          onChange={(e) =>
                            setForm({ ...form, gender: e.target.value as FormState['gender'] })
                          }
                          className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-teal-700 focus:border-teal-700"
                        >
                          <option value="Perempuan">Perempuan</option>
                          <option value="Laki-laki">Laki-laki</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="program" className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Pilihan Jenjang Program
                        </label>
                        <select
                          id="program"
                          value={form.program}
                          onChange={(e) =>
                            setForm({ ...form, program: e.target.value as FormState['program'] })
                          }
                          className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-teal-700 focus:border-teal-700"
                        >
                          <option value="KB">Kelompok Bermain (Usia 2,5 – 4 Tahun)</option>
                          <option value="TK A">TK A (Usia 4 – 5 Tahun)</option>
                          <option value="TK B">TK B (Usia 5 – 6 Tahun)</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-slate-200">
                    <h3 className="font-display text-lg font-bold text-slate-900">
                      02. Data Orang Tua / Wali
                    </h3>
                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="parentName" className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Nama Lengkap Orang Tua / Wali <span className="text-rose-700">*</span>
                        </label>
                        <input
                          id="parentName"
                          type="text"
                          value={form.parentName}
                          onChange={(e) => setForm({ ...form, parentName: e.target.value })}
                          placeholder="Contoh: Rina Wijaya"
                          className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700 focus:border-teal-700"
                        />
                        {errors.parentName && (
                          <p className="mt-1 text-xs text-rose-700">{errors.parentName}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="parentRelation" className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Hubungan dengan Siswa
                        </label>
                        <select
                          id="parentRelation"
                          value={form.parentRelation}
                          onChange={(e) =>
                            setForm({
                              ...form,
                              parentRelation: e.target.value as FormState['parentRelation'],
                            })
                          }
                          className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-teal-700 focus:border-teal-700"
                        >
                          <option value="Ibu">Ibu Kandung</option>
                          <option value="Ayah">Ayah Kandung</option>
                          <option value="Wali">Wali</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="whatsapp" className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Nomor WhatsApp Aktif <span className="text-rose-700">*</span>
                        </label>
                        <input
                          id="whatsapp"
                          type="tel"
                          value={form.whatsapp}
                          onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                          placeholder="081234567890"
                          className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg tabular-nums focus:outline-none focus:ring-2 focus:ring-teal-700 focus:border-teal-700"
                        />
                        {errors.whatsapp && (
                          <p className="mt-1 text-xs text-rose-700">{errors.whatsapp}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Alamat Email <span className="text-rose-700">*</span>
                        </label>
                        <input
                          id="email"
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="nama@email.com"
                          className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700 focus:border-teal-700"
                        />
                        {errors.email && (
                          <p className="mt-1 text-xs text-rose-700">{errors.email}</p>
                        )}
                      </div>

                      <div className="sm:col-span-2">
                        <label htmlFor="address" className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Alamat Domisili Lengkap <span className="text-rose-700">*</span>
                        </label>
                        <textarea
                          id="address"
                          rows={2}
                          value={form.address}
                          onChange={(e) => setForm({ ...form, address: e.target.value })}
                          placeholder="Nama jalan, nomor rumah, RT/RW, kelurahan, dan kecamatan"
                          className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700 focus:border-teal-700"
                        />
                        {errors.address && (
                          <p className="mt-1 text-xs text-rose-700">{errors.address}</p>
                        )}
                      </div>

                      <div className="sm:col-span-2">
                        <label htmlFor="medicalNotes" className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Catatan Kesehatan / Alergi Makanan (Opsional)
                        </label>
                        <input
                          id="medicalNotes"
                          type="text"
                          value={form.medicalNotes}
                          onChange={(e) => setForm({ ...form, medicalNotes: e.target.value })}
                          placeholder="Contoh: Alergi kacang / tidak ada"
                          className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700 focus:border-teal-700"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-200">
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={form.agreed}
                        onChange={(e) => setForm({ ...form, agreed: e.target.checked })}
                        className="mt-1 w-4 h-4 rounded border-slate-300 text-teal-700 focus:ring-teal-700"
                      />
                      <span className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        Saya menyatakan data yang diisi adalah benar dan bersedia membawa salinan Akta Kelahiran serta Kartu Keluarga saat jadwal verifikasi di TK Mitra Pradana.
                      </span>
                    </label>
                    {errors.agreed && (
                      <p className="mt-1.5 text-xs text-rose-700">{errors.agreed}</p>
                    )}

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                      <span className="text-xs text-slate-500">
                        * Wajib diisi sebelum mengirim formulir
                      </span>
                      <button
                        type="submit"
                        className="px-6 py-3 text-sm font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800 transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-teal-700"
                      >
                        Kirim Formulir Pendaftaran
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}

        {activeTab === 'biaya' && (
          <div className="mt-10 space-y-8">
            <div className="border border-slate-200 rounded-xl overflow-hidden bg-white">
              <div className="px-6 py-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-900">
                    Transparansi Biaya Pendidikan Tahun Ajaran {SCHOOL_INFO.academicYear}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                    Potongan 10% Uang Pangkal untuk pendaftar Gelombang I atau saudara kandung siswa aktif.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('formulir')}
                  className="text-xs sm:text-sm font-semibold text-teal-800 hover:underline underline-offset-4 self-start sm:self-auto whitespace-nowrap shrink-0"
                >
                  Isi Formulir Sekarang →
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                      <th className="px-6 py-3.5">Komponen Biaya</th>
                      <th className="px-6 py-3.5">Kelompok Bermain</th>
                      <th className="px-6 py-3.5">TK A &amp; TK B</th>
                      <th className="px-6 py-3.5">Keterangan</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-sm">
                    {ADMISSION_FEES.map((fee) => (
                      <tr key={fee.component} className="hover:bg-slate-50/50">
                        <td className="px-6 py-4 font-semibold text-slate-900">{fee.component}</td>
                        <td className="px-6 py-4 font-mono text-slate-800 tabular-nums whitespace-nowrap">
                          {fee.kb}
                        </td>
                        <td className="px-6 py-4 font-mono text-slate-800 tabular-nums whitespace-nowrap">
                          {fee.tk}
                        </td>
                        <td className="px-6 py-4 text-slate-600 text-xs sm:text-sm">{fee.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'riwayat' && (
          <div className="mt-10 border border-slate-200 rounded-xl p-6 sm:p-8 bg-slate-50/50">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  Riwayat Pendaftaran Tersimpan
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                  Data pendaftaran yang Anda kirimkan melalui perangkat ini tersimpan otomatis.
                </p>
              </div>

              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari nomor PPDB atau nama..."
                  aria-label="Cari pendaftaran"
                  className="w-full pl-9 pr-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700"
                />
              </div>
            </div>

            {filteredRecords.length === 0 ? (
              <div className="py-12 text-center">
                <FileText className="w-9 h-9 text-slate-400 mx-auto mb-3" />
                <p className="font-display font-semibold text-slate-800">
                  {records.length === 0
                    ? 'Belum ada pendaftaran yang dikirimkan'
                    : 'Data pendaftaran tidak ditemukan'}
                </p>
                <p className="text-sm text-slate-600 mt-1 max-w-md mx-auto">
                  {records.length === 0
                    ? 'Silakan isi Formulir Pendaftaran untuk mendapatkan Nomor Registrasi resmi TK Mitra Pradana.'
                    : 'Periksa kembali ejaan nama calon siswa atau nomor registrasi PPDB.'}
                </p>
                {records.length === 0 && (
                  <button
                    type="button"
                    onClick={() => setActiveTab('formulir')}
                    className="mt-5 px-5 py-2.5 text-sm font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800 transition-colors"
                  >
                    Buka Formulir Pendaftaran
                  </button>
                )}
              </div>
            ) : (
              <div className="mt-6 space-y-4">
                {filteredRecords.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <div className="text-xs text-slate-500 flex flex-wrap items-center gap-x-2">
                        <span className="font-mono font-semibold text-teal-800 tabular-nums">
                          {item.registrationNumber}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>Program {item.program}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">Dikirim {item.submittedAt}</span>
                      </div>
                      <div className="mt-1 font-display text-base font-bold text-slate-900">
                        {item.childName} ({item.childNickname})
                      </div>
                      <div className="mt-1 text-xs sm:text-sm text-slate-600">
                        Wali: {item.parentName} · WhatsApp {item.whatsapp} · Status: {item.status}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setSubmittedRecord(item);
                          setActiveTab('formulir');
                        }}
                        className="px-3.5 py-2 text-xs font-semibold text-teal-800 bg-teal-50 border border-teal-200 rounded-lg hover:bg-teal-100 transition-colors min-h-[38px]"
                      >
                        Lihat Bukti
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteRecord(item.id)}
                        aria-label={`Hapus riwayat pendaftaran ${item.childName}`}
                        className="p-2 text-slate-500 hover:text-rose-700 hover:bg-rose-50 rounded-lg transition-colors min-h-[38px] min-w-[38px] flex items-center justify-center"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
