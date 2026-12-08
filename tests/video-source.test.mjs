import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

// Exercise the actual URL normalizer without opening a browser.
const app = readFileSync(new URL('../dist/app.js', import.meta.url), 'utf8');
const source = app.slice(app.indexOf('function videoSource('), app.indexOf('\nfunction renderVideos('));
const videoSource = runInNewContext(source + '\nvideoSource;', {
  URL, URLSearchParams, location: new URL('http://127.0.0.1:5187/')
});

test('opens a selected YouTube lesson at its timestamp', () => {
  const source = videoSource('https://www.youtube.com/watch?v=YsFK1MMDQgk&t=133s');
  assert.equal(source.url, 'https://www.youtube-nocookie.com/embed/YsFK1MMDQgk?start=133');
});

test('accepts minute/hour timestamps and explicit start/end links', () => {
  assert.equal(videoSource('https://youtu.be/YsFK1MMDQgk?t=1m25s').url,
    'https://www.youtube-nocookie.com/embed/YsFK1MMDQgk?start=85');
  assert.equal(videoSource('https://youtu.be/YsFK1MMDQgk?t=1h2m3s').url,
    'https://www.youtube-nocookie.com/embed/YsFK1MMDQgk?start=3723');
  assert.equal(videoSource('https://www.youtube.com/embed/YsFK1MMDQgk?start=133&end=277&autoplay=1').url,
    'https://www.youtube-nocookie.com/embed/YsFK1MMDQgk?start=133&end=277');
});

test('keeps ordinary videos and rejects unsafe media URLs', () => {
  assert.equal(videoSource('https://www.youtube.com/watch?v=YsFK1MMDQgk').url,
    'https://www.youtube-nocookie.com/embed/YsFK1MMDQgk');
  assert.equal(videoSource('assets/pratica.mp4').type, 'video');
  assert.equal(videoSource('javascript:alert(1)'), null);
  assert.equal(videoSource('http://youtube.com/watch?v=YsFK1MMDQgk'), null);
  assert.equal(videoSource('https://youtube.com/watch?v=invalid'), null);
});

test('ignores malformed timestamps instead of generating invalid player options', () => {
  for (const timestamp of ['-1', 'NaN', 'Infinity', '1mgarbage']) {
    assert.equal(videoSource('https://youtu.be/YsFK1MMDQgk?t=' + timestamp).url,
      'https://www.youtube-nocookie.com/embed/YsFK1MMDQgk');
  }
});
