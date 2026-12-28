// Run: npm test. Page videos: files present, no call to action, and replaced cuts really gone.
// Reads the source as text: page-videos.ts imports through the `@/` alias, which node cannot resolve.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';

const url = (p) => new URL(`../${p}`, import.meta.url);
const src = readFileSync(url('src/lib/page-videos.ts'), 'utf8');
const list = src.slice(src.indexOf('export const PAGE_VIDEOS'), src.indexOf('export function getPageVideo'));
const videos = list
  .split(/\n  \{\n/)
  .slice(1)
  .map((block) => ({
    file: block.match(/\bfile: '([^']+)'/)[1],
    cut: block.match(/\bcut: (\d+)/)?.[1],
    seconds: Number(block.match(/durationSeconds: (\d+)/)[1]),
    transcript: block.match(/transcript:\s*'([^']+)'/)[1],
  }));
const mp4 = (v) => `${v.file}${v.cut ? `-v${v.cut}` : ''}.mp4`;

/** Length in seconds from the MP4's own `mvhd` header (version 0). */
function mp4Seconds(name) {
  const buf = readFileSync(url(`public/videos/${name}`));
  const at = buf.indexOf('mvhd') + 4;
  assert.equal(buf[at], 0, `${name}: mvhd version`);
  return buf.readUInt32BE(at + 16) / buf.readUInt32BE(at + 12);
}

test('every page video has its MP4 and poster, and the stated length is the real one', () => {
  assert.equal(videos.length, 6);
  for (const v of videos) {
    assert.ok(existsSync(url(`public/videos/${v.file}.jpg`)), `${v.file}.jpg`);
    assert.equal(v.seconds, Math.round(mp4Seconds(mp4(v))), mp4(v));
  }
});

test('no page video asks for anything', () => {
  const ask = /book a|demo\b|\bDM\b|call us|whatsapp|want (this|it|your|AR)|30 minutes|@|\+\d/i;
  for (const v of videos) {
    assert.doesNotMatch(v.transcript, ask, v.file);
    const vtt = url(`public/videos/${v.file}.en.vtt`);
    if (existsSync(vtt)) assert.doesNotMatch(readFileSync(vtt, 'utf8'), ask, `${v.file}.en.vtt`);
  }
});

test('a replaced cut is deleted, so the old file stops being served', () => {
  const files = readdirSync(url('public/videos')).filter((f) => f.endsWith('.mp4'));
  for (const v of videos) {
    const cuts = files.filter((f) => f === `${v.file}.mp4` || f.startsWith(`${v.file}-v`));
    assert.deepEqual(cuts, [mp4(v)]);
  }
});
