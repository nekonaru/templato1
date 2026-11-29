import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

const root = path.resolve(import.meta.dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, 'src', 'data', file), 'utf8');

test('gallery starts empty with the typed shape', () => {
  const source = read('gallery.ts');
  assert.match(source, /GalleryImage\[\]/);
  assert.match(source, /export const gallery: GalleryImage\[\] = \[\]/);
});

test('projects start empty with the typed shape', () => {
  const source = read('projects.ts');
  assert.match(source, /Project\[\]/);
  assert.match(source, /export const projects: Project\[\] = \[\]/);
});

test('notes start empty with the typed shape', () => {
  const source = read('notes.ts');
  assert.match(source, /Note\[\]/);
  assert.match(source, /export const notes: Note\[\] = \[\]/);
});

test('profile uses neutral template values', () => {
  const source = read('profile.ts');
  assert.match(source, /hello@example\.com/);
  assert.match(source, /Your Name/);
  assert.match(source, /portraitProfessional: portraits\.portraitProfessional/);
});

test('creative data starts empty', () => {
  const works = read('creative.ts');
  assert.match(works, /creativeArenas: Arena\[\] = \[\]/);
  assert.match(works, /creativeWorks: CreativeWork\[\] = \[\]/);
  assert.match(works, /pillars: Pillar\[\] = \[\]/);
});

test('timeline and skills start empty', () => {
  const timeline = read('timeline.ts');
  const skills = read('skills.ts');
  assert.match(timeline, /education: TimelineItem\[\] = \[\]/);
  assert.match(timeline, /experience: TimelineItem\[\] = \[\]/);
  assert.match(skills, /skillGroups: SkillGroup\[\] = \[\]/);
  assert.match(skills, /tools: string\[\] = \[\]/);
});
