import type { ImageMetadata } from 'astro';
import type { LocalizedText } from './locales';
import session1 from '../assets/events/sharing-session-1.webp';
import session2 from '../assets/events/sharing-session-2.webp';
import session3 from '../assets/events/sharing-session-3.webp';
import session4 from '../assets/events/sharing-session-4.webp';
import session5 from '../assets/events/sharing-session-5.webp';

const eventsURL = 'https://events.bidarcyberarmy.org';

interface SharingSession {
  number: number;
  title: string;
  date: LocalizedText;
  attendance: number;
  poster: ImageMetadata;
  url: string;
}

// Newest first. The first session is the one shown open.
export const sharingSessions: SharingSession[] = [
  { number: 5, title: 'Inside the Internet', date: { en: 'December 2026', id: 'Desember 2026' }, attendance: 72, poster: session5, url: `${eventsURL}/events/bdca-sharing-session-5-inside-the-internet` },
  { number: 4, title: 'Social Engineering', date: { en: 'October 2026', id: 'Oktober 2026' }, attendance: 97, poster: session4, url: `${eventsURL}/events/bdca-sharing-session-4-social-engineering` },
  { number: 3, title: 'Broken Access Control', date: { en: 'June 2026', id: 'Juni 2026' }, attendance: 48, poster: session3, url: `${eventsURL}/events/bdca-sharing-session-3-broken-access-control` },
  { number: 2, title: 'AI Beyond ChatGPT', date: { en: 'May 2026', id: 'Mei 2026' }, attendance: 44, poster: session2, url: `${eventsURL}/events/bdca-sharing-session-2-ai-beyond-chatgpt` },
  { number: 1, title: 'Basic GitHub', date: { en: 'April 2026', id: 'April 2026' }, attendance: 26, poster: session1, url: `${eventsURL}/events/bdca-sharing-session-1-basic-github` },
];

export const totalAttendance = sharingSessions.reduce((total, session) => total + session.attendance, 0);
