// Everything you are likely to update lives in this file.
import certAzure from './assets/cert-azure.webp';
import certCs50 from './assets/cert-cs50.webp';
import certGoogle from './assets/cert-google.webp';

export const me = {
  name: 'Avijit Karmokar',
  intro:
    'I am a Computer Science and Engineering student at Daffodil International University. My current focus is on mastering the fundamentals through C programming, while building clean, responsive user interfaces with HTML and CSS.',
  goal:
    "I want to focus my studies on CSE and AI, with the goal of pursuing a Master's degree and a global tech career. What excites me most is combining strong problem-solving fundamentals with modern AI to build practical software that solves real-world problems.",
  email: 'ronykormokar990@gmail.com',
  phone: '+880 1641 077033',
  place: 'Savar, Dhaka, Bangladesh',
  github: 'https://github.com/avijit-990',
  linkedin: 'https://www.linkedin.com/in/avijit-karmokar-rony8638/',
  bdrisFigma: 'https://www.figma.com/design/fCoMvjcGvH40wSqIcqdUWJ/BDRIS-%E2%80%94-UI-Design',
};

export type Certificate = {
  title: string;
  issuer: string;
  detail: string;
  image: string;
  size: [number, number];
  links: { label: string; url: string }[];
};

export const certificates: Certificate[] = [
  {
    title: 'CS50x: Introduction to Computer Science',
    issuer: 'Harvard University, through edX',
    detail: 'Ten problem sets and a final project. Verified certificate issued 19 October 2026.',
    image: certCs50,
    size: [1100, 850],
    links: [
      { label: 'Check at Harvard', url: 'https://cs50.harvard.edu/certificates/025262e9-c125-41d0-a89a-9f756e46c50e' },
      { label: 'Check on edX', url: 'https://courses.edx.org/certificates/8c2ddb9008334ed79ea01ad72fb6d3cd' },
    ],
  },
  {
    title: 'Microsoft Certified: Azure AI Fundamentals',
    issuer: 'Microsoft',
    detail: 'Earned 7 August 2026. Covers AI concepts and building AI solutions with Microsoft Foundry.',
    image: certAzure,
    size: [1100, 617],
    links: [
      { label: 'Check on Microsoft Learn', url: 'https://learn.microsoft.com/en-us/users/avijitkarmokar-9839/credentials/b7aed4ae7a178b70' },
    ],
  },
  {
    title: 'Google AI Professional Certificate',
    issuer: 'Google, through Coursera',
    detail: 'Seven courses, completed 16 May 2026, from AI fundamentals to data analysis and app building.',
    image: certGoogle,
    size: [1100, 850],
    links: [{ label: 'Check on Coursera', url: 'https://coursera.org/verify/professional-cert/25K1VZH58PMB' }],
  },
];

export const education = [
  { when: '2026 to now', what: 'BSc in Computer Science and Engineering', level: '', where: 'Daffodil International University', result: '' },
  { when: '2025', what: 'Higher Secondary Certificate (HSC), science', level: 'National exam at the end of grade 12', where: 'Savar Model College', result: 'GPA 5.00 / 5.00' },
  { when: '2023', what: 'Secondary School Certificate (SSC), science', level: 'National exam at the end of grade 10', where: 'Baidgaon High School', result: 'GPA 5.00 / 5.00' },
];

export const skills = ['C', 'HTML and CSS', 'Figma', 'Git and GitHub', 'AI tools and prompting'];

// Resume only: shorter courses that would crowd the home page.
export const moreTraining = [
  'Speak To Win: Season 1, public speaking and communication. Seenjoy Academy, May 2026',
  'GitHub Foundations, 9-hour course. DataCamp, July 2026',
  'Cyber Hygiene Training. The Asia Foundation and SAJIDA Foundation, May 2026',
];
