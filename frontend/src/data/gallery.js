// Photos come from data/photos.js. Replace them with your own images if you like.
import { GALLERY_PHOTOS } from './photos.js';
export const GALLERY_CATS = ['All', 'Workshops', 'Counselling', 'Community', 'Celebrations'];
const RAW = [
  { id: 1, cat: 'Workshops', title: 'Resume Writing Workshop', caption: 'Women turning career breaks into confident resumes.', icon: 'briefcase', hue: 0 },
  { id: 2, cat: 'Counselling', title: 'One-to-one sessions', caption: 'Quiet, private time with a counsellor.', icon: 'heart', hue: 1 },
  { id: 3, cat: 'Community', title: 'Networking Night', caption: 'Meeting women who made the same journey.', icon: 'users', hue: 2 },
  { id: 4, cat: 'Workshops', title: 'Interview Practice', caption: 'Mock interviews with friendly feedback.', icon: 'star', hue: 3 },
  { id: 5, cat: 'Celebrations', title: 'First job celebrations', caption: 'Every return to work deserves a cheer.', icon: 'sparkle', hue: 4 },
  { id: 6, cat: 'Workshops', title: 'Skills and tools lab', caption: 'Hands-on learning with computers and apps.', icon: 'laptop', hue: 5 },
  { id: 7, cat: 'Community', title: 'Women’s business meet-up', caption: 'Founders, home businesses and first-time sellers.', icon: 'leaf', hue: 0 },
  { id: 8, cat: 'Counselling', title: 'Career assessment sessions', caption: 'Discovering strengths and matching them to roles.', icon: 'book', hue: 1 },
  { id: 9, cat: 'Celebrations', title: 'Certificate day', caption: 'Courses completed, confidence earned.', icon: 'cap', hue: 2 },
];
export const GALLERY = RAW.map((g) => ({ ...g, src: GALLERY_PHOTOS[g.id] }));
