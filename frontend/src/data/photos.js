// Real photos (Unsplash, free to use). Swap any of these for your own images in /public/images/.
const u = (id, w = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=75`;

export const HERO_PHOTO = u('photo-1573496359142-b8d87734a5a2', 1000);

export const PORTRAITS = {
  1: u('photo-1580489944761-15a19d654956', 200),
  2: u('photo-1494790108377-be9c29b29330', 200),
  3: u('photo-1438761681033-6461ffad8d80', 200),
  4: u('photo-1544005313-94ddf0286df2', 200),
  5: u('photo-1573164713714-d95e436ab8d6', 200),
  6: u('photo-1573497019940-1c28c88b4f3e', 200),
};

export const STORY_PHOTOS = {
  1: u('photo-1573497620053-ea5300f94f21'),
  2: u('photo-1522202176988-66273c2fd55f'),
  3: u('photo-1556761175-5973dc0f32e7'),
  4: u('photo-1517048676732-d65bc937f952'),
  5: u('photo-1521737604893-d14cc237f11d'),
  6: u('photo-1531545514256-b1400bc00f31'),
};

export const GALLERY_PHOTOS = {
  1: u('photo-1531545514256-b1400bc00f31'),
  2: u('photo-1551836022-d5d88e9218df'),
  3: u('photo-1521737604893-d14cc237f11d'),
  4: u('photo-1556761175-5973dc0f32e7'),
  5: u('photo-1522202176988-66273c2fd55f'),
  6: u('photo-1517048676732-d65bc937f952'),
  7: u('photo-1573497620053-ea5300f94f21'),
  8: u('photo-1573496359142-b8d87734a5a2'),
  9: u('photo-1573164713714-d95e436ab8d6'),
};
