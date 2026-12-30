import type { LocalizedText } from './locales';

interface Collaboration {
  partner: string;
  /** Letter size in vw at which the partner's name fills the band. */
  fit: number;
  activity: LocalizedText;
  date: LocalizedText;
  description: LocalizedText;
  url: string;
}

// Newest first. Every entry links to BDCA's own announcement.
export const collaborations: Collaboration[] = [
  {
    partner: 'ITFEST Polsri', fit: 9.7,
    activity: { en: 'Cybersecurity training', id: 'Pelatihan cyber security' },
    date: { en: '2026', id: '2026' },
    description: {
      en: 'Three days of training at Politeknik Negeri Sriwijaya. Ahmad Ghumaydi taught security basics and CTF, and Wihdatu Nuuro Ahmadi taught web security and bug bounty.',
      id: 'Tiga hari pelatihan di Politeknik Negeri Sriwijaya. Ahmad Ghumaydi membawakan dasar keamanan siber dan CTF, lalu Wihdatu Nuuro Ahmadi membahas keamanan web dan bug bounty.',
    },
    url: 'https://www.instagram.com/bidarcyberarmy/p/Dfyco6-k7-n/',
  },
  {
    partner: 'KOMPAS', fit: 16.2,
    activity: { en: 'SPSS training', id: 'Pelatihan SPSS' },
    date: { en: 'November 2026', id: 'November 2026' },
    description: {
      en: 'With Komunitas Mahasiswa Papua Sumatera Selatan, at Universitas Sriwijaya. Agung Syaputra taught how to process and analyze data, with hands-on practice.',
      id: 'Bersama Komunitas Mahasiswa Papua Sumatera Selatan, di Universitas Sriwijaya. Agung Syaputra membawakan cara mengolah dan menganalisis data, lengkap dengan praktiknya.',
    },
    url: 'https://www.instagram.com/bidarcyberarmy/p/DgUZiDkk9uB/',
  },
  {
    partner: 'Harmonia Fest', fit: 8.5,
    activity: { en: 'Photobooth system', id: 'Sistem photobooth' },
    date: { en: 'September 2026', id: 'September 2026' },
    description: {
      en: 'For the Faculty of Social Humanities at Universitas Bina Darma. Alif Agus Lerian and the Software Development division built the system, from taking the photos on an iPad to printing them.',
      id: 'Untuk Fakultas Sosial Humaniora Universitas Bina Darma. Alif Agus Lerian dan Divisi Software Development membuat sistemnya, dari pengambilan foto lewat iPad sampai hasilnya dicetak.',
    },
    url: 'https://www.instagram.com/bidarcyberarmy/p/DdL-LuDEw4w/',
  },
];
