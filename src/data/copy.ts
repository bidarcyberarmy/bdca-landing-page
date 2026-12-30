import type { Locale } from './locales';

type Segment = string | { mark: string };

const en = {
  skip: 'Skip to main content',
  nav: {
    home: 'BDCA home', main: 'Main navigation', mobile: 'Mobile navigation',
    menu: 'Menu', language: 'Website language',
    about: 'About', events: 'Events', results: 'Results', works: 'Works', core: 'Core BDCA',
  },
  footer: {
    label: 'Footer', address: 'Bina Darma Cyber Army, Universitas Bina Darma, Palembang',
    ecosystem: 'Ecosystem', activities: 'Competition record',
  },
  home: {
    title: 'Bina Darma Cyber Army (BDCA) · Student Cybersecurity Community',
    description: 'Bina Darma Cyber Army (BDCA) is the student cybersecurity and software community of Universitas Bina Darma, Palembang. See our Sharing Sessions, CTF results, and team.',
  },
  hero: {
    intro: 'The student cybersecurity and software community of Universitas Bina Darma, Palembang. Since 2009.',
    solvedHint: 'Slide to scramble our name', lockedHint: 'Locked with a Caesar cipher, key',
    scramble: 'Scramble', solve: 'Crack it',
  },
  about: {
    title: 'We learn how systems are attacked, so we know how to protect them.',
    fields: [
      { word: 'Break', name: 'Cybersecurity', description: 'Studying how systems are attacked and how to defend them, with regular Capture The Flag practice.', topics: 'Network security, ethical hacking, cryptography, digital forensics' },
      { word: 'Build', name: 'Software', description: 'Designing and building web apps and systems the community really uses, with secure coding practices.', topics: 'Web apps, internal systems, infrastructure experiments' },
      { word: 'Share', name: 'Education and community', description: 'Sharing what we know openly through Sharing Sessions, mentoring, and the Palembang IT community.', topics: 'Weekly classes, campus workshops, collaborative projects' },
    ],
  },
  events: {
    title: 'Five Sharing Sessions, {total} attendances', archive: 'See the archive',
    open: 'Open the poster of', poster: 'Poster of', attendance: 'attendances',
  },
  collaborations: {
    title: 'Collaborations', invite: 'Open to working with other campuses, organizations, and communities.',
    contact: 'Talk to us on Instagram', next: 'Next partner', post: 'See the post',
  },
  results: {
    sentence: ['Our team took ', { mark: '3rd place' }, ' nationally at NCS 2025, ', { mark: '3rd place' }, ' at Sriwijaya Cyber Security Competition 2026, and reached the ', { mark: 'final' }, ' of Techcomfest 2026.'] as Segment[],
  },
  works: {
    quiz: 'A live quiz for Sharing Sessions. The host opens a room and participants answer on their phones over the same Wi-Fi.',
    quizLink: 'View on GitHub',
    certificatesTitle: 'Certificates',
    certificates: 'Every BDCA certificate has a unique ID. Anyone can confirm it is genuine with the ID or the QR code on the certificate.',
    certificatesLink: 'Check a certificate',
  },
  core: { leftToRight: 'left to right' },
  message: {
    title: 'Try to crack this message. The key is 3.', reveal: 'Show the answer', lock: 'Lock it again',
    lines: ['SEE YOU AT', 'THE NEXT', 'SESSION'],
    status: 'Member registration is not open yet. News will be announced on', instagram: 'Instagram @bidarcyberarmy',
  },
  resources: {
    back: 'Back to BDCA home', open: 'Open portal', internal: 'Internal', maintenance: 'Under maintenance',
    ecosystem: {
      label: 'BDCA Ecosystem', title: 'Portals, labs, and community',
      description: 'Find member profiles, verify certificates, and explore cybersecurity learning resources from Bina Darma Cyber Army.',
    },
    activities: {
      label: 'Activities & Achievements', title: 'BDCA’s competition record',
      description: 'Explore Bina Darma Cyber Army’s activities and results in cybersecurity competitions.',
    },
  },
};

const id: typeof en = {
  skip: 'Lewati ke konten utama',
  nav: {
    home: 'Beranda BDCA', main: 'Navigasi utama', mobile: 'Navigasi seluler',
    menu: 'Menu', language: 'Bahasa situs',
    about: 'Tentang', events: 'Kegiatan', results: 'Prestasi', works: 'Karya', core: 'Core BDCA',
  },
  footer: {
    label: 'Kaki halaman', address: 'Bina Darma Cyber Army, Universitas Bina Darma, Palembang',
    ecosystem: 'Ekosistem', activities: 'Rekam jejak lomba',
  },
  home: {
    title: 'Bina Darma Cyber Army (BDCA) · Komunitas Keamanan Siber',
    description: 'Bina Darma Cyber Army (BDCA) adalah komunitas keamanan siber dan perangkat lunak mahasiswa Universitas Bina Darma, Palembang. Lihat kegiatan, prestasi, dan timnya.',
  },
  hero: {
    intro: 'Komunitas keamanan siber dan perangkat lunak mahasiswa Universitas Bina Darma, Palembang. Sejak 2009.',
    solvedHint: 'Geser untuk mengacak nama kami', lockedHint: 'Terkunci sandi Caesar, kunci',
    scramble: 'Acak', solve: 'Pecahkan',
  },
  about: {
    title: 'Kami belajar cara sistem diserang, supaya tahu cara menjaganya.',
    fields: [
      { word: 'Serang', name: 'Keamanan siber', description: 'Mempelajari cara sistem diserang dan cara mempertahankannya, dengan latihan Capture The Flag secara rutin.', topics: 'Keamanan jaringan, ethical hacking, kriptografi, forensik digital' },
      { word: 'Bangun', name: 'Perangkat lunak', description: 'Merancang dan membangun aplikasi web serta sistem yang benar-benar dipakai komunitas, dengan praktik secure coding.', topics: 'Aplikasi web, sistem internal, eksperimen infrastruktur' },
      { word: 'Bagikan', name: 'Edukasi dan komunitas', description: 'Berbagi materi secara terbuka lewat Sharing Session, pendampingan, dan jejaring komunitas IT Palembang.', topics: 'Kelas mingguan, workshop kampus, proyek kolaboratif' },
    ],
  },
  events: {
    title: 'Lima Sharing Session, {total} kehadiran', archive: 'Lihat arsipnya',
    open: 'Buka poster', poster: 'Poster', attendance: 'kehadiran',
  },
  collaborations: {
    title: 'Kolaborasi', invite: 'Terbuka untuk bekerja sama dengan kampus, organisasi, dan komunitas lain.',
    contact: 'Hubungi lewat Instagram', next: 'Mitra berikutnya', post: 'Lihat postingannya',
  },
  results: {
    sentence: ['Tim kami ', { mark: 'juara 3' }, ' nasional di NCS 2025, ', { mark: 'juara 3' }, ' di Sriwijaya Cyber Security Competition 2026, dan ', { mark: 'finalis' }, ' Techcomfest 2026.'],
  },
  works: {
    quiz: 'Kuis langsung untuk Sharing Session. Pemandu membuka room, peserta menjawab dari HP lewat Wi-Fi yang sama.',
    quizLink: 'Lihat di GitHub',
    certificatesTitle: 'Sertifikat',
    certificates: 'Setiap sertifikat BDCA punya ID unik. Siapa pun bisa memastikan keasliannya lewat ID atau kode QR di sertifikat.',
    certificatesLink: 'Cek sertifikat',
  },
  core: { leftToRight: 'kiri ke kanan' },
  message: {
    title: 'Coba pecahkan pesan ini. Kuncinya 3.', reveal: 'Buka jawabannya', lock: 'Kunci lagi',
    lines: ['SAMPAI JUMPA', 'DI SHARING', 'SESSION'],
    status: 'Pendaftaran anggota belum dibuka. Kabarnya akan diumumkan di', instagram: 'Instagram @bidarcyberarmy',
  },
  resources: {
    back: 'Kembali ke beranda BDCA', open: 'Buka portal', internal: 'Internal', maintenance: 'Sedang dalam pemeliharaan',
    ecosystem: {
      label: 'Ekosistem BDCA', title: 'Portal, lab, dan komunitas',
      description: 'Temukan profil anggota, verifikasi sertifikat, dan jelajahi sumber belajar keamanan siber dari Bina Darma Cyber Army.',
    },
    activities: {
      label: 'Kegiatan & Prestasi', title: 'Rekam jejak kompetisi BDCA',
      description: 'Jelajahi kegiatan dan hasil Bina Darma Cyber Army di kompetisi keamanan siber.',
    },
  },
};

export const copy: Record<Locale, typeof en> = { en, id };
