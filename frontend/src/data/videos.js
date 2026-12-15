// Hero slider slides. Each has a short looping video and a photo that shows while the video loads
// (or if it cannot play). To use your own videos, put .mp4 files in  frontend/public/videos/  and set  video: '/videos/your-file.mp4'.
const img = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=70`;
const vid = (id, file) => `https://videos.pexels.com/video-files/${id}/${file}`;

export const HERO_SLIDES = [
  { id: 1, video: vid(3209828, '3209828-hd_1920_1080_25fps.mp4'), poster: img('photo-1573496359142-b8d87734a5a2'), label: 'Return to work with confidence' },
  { id: 2, video: vid(3252008, '3252008-hd_1920_1080_25fps.mp4'), poster: img('photo-1522202176988-66273c2fd55f'), label: 'Learn new skills at your own pace' },
  { id: 3, video: vid(3195394, '3195394-hd_1920_1080_25fps.mp4'), poster: img('photo-1531545514256-b1400bc00f31'), label: 'Start a business from home' },
];
