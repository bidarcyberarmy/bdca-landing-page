import type { ImageMetadata } from 'astro';
import leadership from '../assets/core/leadership.webp';
import education from '../assets/core/education.webp';
import software from '../assets/core/software.webp';
import creative from '../assets/core/creative.webp';
import relations from '../assets/core/relations.webp';

interface CoreMember {
  /** Printed in bold, as on the posters. */
  first: string;
  rest: string;
  role: string;
}

interface CoreGroup {
  id: string;
  name: string;
  tagline: string;
  photo: ImageMetadata;
  /** In photo order, left to right. */
  members: CoreMember[];
}

// Names, roles and taglines follow the official BDCA Core posters and stay in English in both languages.
export const coreGroups: CoreGroup[] = [
  {
    id: 'leadership', name: 'Core Leadership', tagline: 'Management, Legal Matters, and Internal Coordination.', photo: leadership,
    members: [
      { first: 'Yeni', rest: 'Natalia', role: 'Vice Commander BDCA' },
      { first: 'Ahmad', rest: 'Ghumaydi', role: 'Commander BDCA' },
      { first: 'Dwi', rest: 'Margarreta\u00a0S', role: 'Secretary Finance BDCA' },
    ],
  },
  {
    id: 'education', name: 'Education & Research', tagline: 'Empowering the next generation of skilled professionals.', photo: education,
    members: [
      { first: 'Agung', rest: 'Syaputra', role: 'Lab Infrastructure' },
      { first: 'Wihdatu', rest: 'Nuuro\u00a0A', role: 'Offensive Lead' },
      { first: 'Muhammad', rest: 'Fahjri', role: 'Defensive Lead' },
      { first: 'Ananda', rest: 'Al Buckhori', role: 'Lab Infrastructure' },
    ],
  },
  {
    id: 'software', name: 'Software Development', tagline: 'From zero to coder, learning step by step', photo: software,
    members: [
      { first: 'Sidiq Fatuh', rest: 'Rahman', role: 'Vice Software Development Lead' },
      { first: 'Alif Agus', rest: 'Lerian', role: 'Software Development Lead' },
    ],
  },
  {
    id: 'creative', name: 'Creative & Branding', tagline: 'Recruitment, Social Media Content, and Community Image.', photo: creative,
    members: [
      { first: 'Zalwanda', rest: 'Vadissa\u00a0A', role: 'Social Media Specialist' },
      { first: 'Naufal', rest: 'Farid', role: 'Content Documentation' },
    ],
  },
  {
    id: 'relations', name: 'Public Relations', tagline: 'Connecting people, enhancing collaboration.', photo: relations,
    members: [
      { first: 'Rivina', rest: 'Kayla Nazeva', role: 'Alumni Liaison' },
      { first: 'M Sultan', rest: 'Haidar', role: 'External Partnership' },
    ],
  },
];
