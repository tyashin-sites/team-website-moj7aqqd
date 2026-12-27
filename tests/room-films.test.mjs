// Run: npm test. The silent room films: files present, honest, and never doubled up in search data.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { getRoomFilmVideos, INDUSTRY_ROOM_FILM, ROOM_FILMS, ROOM_FILM_NOTE } from '../src/lib/room-films.ts';

const url = (p) => new URL(`../${p}`, import.meta.url);
const read = (p) => readFileSync(url(p), 'utf8');

test('every film has its MP4 and poster', () => {
  for (const { file } of Object.values(ROOM_FILMS)) {
    assert.ok(existsSync(url(`public/videos/${file}.mp4`)), `${file}.mp4`);
    assert.ok(existsSync(url(`public/videos/${file}.jpg`)), `${file}.jpg`);
  }
});

test('search entries: five rooms, one look, one kitchen, none on furniture', () => {
  assert.equal(getRoomFilmVideos('/room-visualizer').length, 5);
  assert.equal(getRoomFilmVideos('/shop-the-look').length, 1);
  assert.equal(getRoomFilmVideos('/industries/modular-kitchens').length, 1);
  assert.equal(getRoomFilmVideos('/industries/furniture').length, 0);
  assert.ok(INDUSTRY_ROOM_FILM.furniture, 'furniture still shows the film');
  for (const v of getRoomFilmVideos('/room-visualizer')) {
    assert.equal(v.durationSeconds, 10);
    assert.match(v.uploadDate, /^2026-12-27/);
    assert.equal(v.transcript, undefined);
  }
});

test('films are never described as raw captures, and every page carries the note', () => {
  assert.match(ROOM_FILM_NOTE, /Ceiling and camera move added/);
  assert.doesNotMatch(read('src/lib/room-films.ts').replace(/\/\*[\s\S]*?\*\//g, ''), /unedited|composited|screen capture|\bAR\b|price/i);
  for (const p of ['src/app/room-visualizer/page.tsx', 'src/app/shop-the-look/page.tsx', 'src/app/industries/[slug]/page.tsx']) {
    assert.match(read(p), /<RoomFilmNote/, p);
  }
});
