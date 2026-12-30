import type { LocalizedText } from './locales';

export const achievementCategories = { National: 'Nasional', University: 'Perguruan Tinggi' };

interface Achievement {
  title: string;
  category: keyof typeof achievementCategories;
  date: LocalizedText;
  rank?: LocalizedText;
  teamName?: string;
  description?: LocalizedText;
}

export const achievements: Achievement[] = [
  {
    // https://www.instagram.com/bidarcyberarmy/p/DZH0aBHk0tc/
    title: "Sriwijaya Cyber Security Competition 2026",
    category: "University",
    date: { en: "May 2026", id: "Mei 2026" },
    rank: { en: "3rd Place", id: "Juara 3" },
    teamName: "Bina Darma Cyber Army",
    description: { en: "A Jeopardy-style Capture the Flag competition. Team: Ahmad Ghumaydi, Agung Syaputra, and Ananda Al Buckhori.", id: "Kompetisi Capture the Flag dengan format Jeopardy. Tim: Ahmad Ghumaydi, Agung Syaputra, dan Ananda Al Buckhori." }
  },
  {
    // https://www.instagram.com/bidarcyberarmy/p/DTNrygxE-SS/ and /p/DT8AWdzkzFu/
    title: "Techcomfest 2026",
    category: "National",
    date: { en: "January 2026", id: "Januari 2026" },
    rank: { en: "Finalist / Top 10", id: "Finalis / 10 Besar" },
    teamName: "Bina Darma Cyber Army",
    description: { en: "Placed 5th in the qualifiers and played the final at Politeknik Negeri Semarang. Team: Ahmad Ghumaydi, Agung Syaputra, and Ananda Al Buckhori.", id: "Peringkat 5 di babak kualifikasi, lalu bertanding di final di Politeknik Negeri Semarang. Tim: Ahmad Ghumaydi, Agung Syaputra, dan Ananda Al Buckhori." }
  },
  {
    // https://www.instagram.com/bidarcyberarmy/p/DPivYCCEdjQ/
    title: "Nusantara Cyber Security (NCS) 2025",
    category: "National",
    date: { en: "October 2025", id: "Oktober 2025" },
    rank: { en: "3rd Place Nationally", id: "Juara 3 Nasional" },
    teamName: "Bina Darma Cyber Army",
    description: { en: "Held for RAKORNAS APTIKOM 2025 in Lampung. Also 3rd place in the LLDIKTI Region II cluster. Team: Ahmad Ghumaydi, Agung Syaputra, and Ananda Al Buckhori.", id: "Diselenggarakan untuk memeriahkan RAKORNAS APTIKOM 2025 di Lampung. Juga juara 3 klaster LLDIKTI Wilayah II. Tim: Ahmad Ghumaydi, Agung Syaputra, dan Ananda Al Buckhori." }
  }
];
