import type { SiteVideo } from '@/lib/page-videos';

/**
 * The five silent room films (27 Dec 2026): ten-second camera moves through
 * rooms furnished with experiences from one Thridify account.
 *
 * Files: /public/videos/<file>.mp4 (H.264, no audio track) + <file>.jpg (first
 * frame). They are filmed in Thridify's room renderer with a ceiling and a
 * camera move added, so they are NOT screen captures: never render them through
 * RoomCapture / RoomRecording, and keep ROOM_FILM_NOTE next to every group.
 *
 * Kept free of runtime imports so tests/room-films.test.mjs can load it.
 */
export interface RoomFilm {
  /** Basename in /public/videos (no extension). */
  file: string;
  width: number;
  height: number;
  /** Short room name, used in the play/pause button label. */
  room: string;
  /** What the film shows: alt text and VideoObject description. */
  alt: string;
  caption: string;
}

export const ROOM_FILM_NOTE =
  'Filmed in Thridify’s room renderer. Ceiling and camera move added for the film.';

export const ROOM_FILMS = {
  livingRoomWide: {
    file: 'room-living-room-wide',
    width: 1280,
    height: 720,
    room: 'Living room',
    alt: 'A living room furnished with Thridify products: a grey sectional, a carved wooden door, a TV unit and a blue two-seater sofa, while the walls change colour.',
    caption: 'Living room: sectional, TV unit, sofa and door.',
  },
  livingRoom: {
    file: 'room-living-room',
    width: 720,
    height: 720,
    room: 'Living room',
    alt: 'A living room furnished with Thridify products. The furniture stays where it is while the floor and walls change.',
    caption:
      'One room, four looks: the products stay where they are while the floor and walls change.',
  },
  kitchen: {
    file: 'room-kitchen',
    width: 720,
    height: 720,
    room: 'Kitchen',
    alt: 'A fitted kitchen with a fluted island, a gas hob, a wine cooler and cabinets that meet both walls, while the floor changes.',
    caption: 'Kitchen: cabinets wall to wall, four floors.',
  },
  office: {
    file: 'room-office',
    width: 720,
    height: 720,
    room: 'Office',
    alt: 'An office with two phone pods, height-adjustable desks and lockers, while the wall colour changes.',
    caption: 'Office: pods, desks and lockers.',
  },
  playroom: {
    file: 'room-playroom',
    width: 720,
    height: 720,
    room: 'Playroom',
    alt: 'A playroom with a wooden climbing wall, gymnastic rings and a pikler triangle, while the wall colour changes.',
    caption: 'Playroom: climbing wall, rings and pikler.',
  },
  wardrobe: {
    file: 'room-walk-in-wardrobe',
    width: 720,
    height: 720,
    room: 'Walk-in wardrobe',
    alt: 'Three dark wardrobes side by side along one wall, with a round marble-top table, a patterned rug and a blue sofa, while the floor and walls change.',
    caption: 'Walk-in wardrobe: three units, one wall.',
  },
} satisfies Record<string, RoomFilm>;

/** The film block below the hero on an industry page. */
export const INDUSTRY_ROOM_FILM: Record<string, { film: RoomFilm; heading: string; text: string }> = {
  'modular-kitchens': {
    film: ROOM_FILMS.kitchen,
    heading: 'See the kitchen wall to wall',
    text: 'One kitchen from a Thridify account, placed so the cabinets meet both walls. The floor changes three times and nothing else moves.',
  },
  furniture: {
    film: ROOM_FILMS.wardrobe,
    heading: 'Show the wardrobe wall, not one unit',
    text: 'Three wardrobes, a table, a rug and a sofa from one account, in one room.',
  },
};

const video = (path: string, film: RoomFilm, name: string): SiteVideo => ({
  path,
  id: film.file,
  file: film.file,
  name,
  description: film.alt,
  durationSeconds: 10,
  uploadDate: '2026-12-27T00:00:00+00:00',
  width: film.width,
  height: film.height,
});

/**
 * VideoObject + video sitemap entries. /industries/furniture is absent on
 * purpose: that page already has its configurator video as its one entry.
 */
const ROOM_FILM_VIDEOS: SiteVideo[] = [
  video('/room-visualizer', ROOM_FILMS.livingRoomWide, 'Living room in a 3D room visualizer: sectional, TV unit, sofa and door'),
  video('/room-visualizer', ROOM_FILMS.kitchen, 'Kitchen in a 3D room visualizer: cabinets wall to wall, four floors'),
  video('/room-visualizer', ROOM_FILMS.office, 'Office in a 3D room visualizer: pods, desks and lockers'),
  video('/room-visualizer', ROOM_FILMS.playroom, 'Playroom in a 3D room visualizer: climbing wall, rings and pikler'),
  video('/room-visualizer', ROOM_FILMS.wardrobe, 'Walk-in wardrobe in a 3D room visualizer: three units, one wall'),
  video('/shop-the-look', ROOM_FILMS.livingRoom, 'Shop the Look: one living room, four looks'),
  video('/industries/modular-kitchens', ROOM_FILMS.kitchen, 'A modular kitchen in 3D, wall to wall, on four floors'),
];

export function getRoomFilmVideos(path: string): SiteVideo[] {
  return ROOM_FILM_VIDEOS.filter((v) => v.path === path);
}
