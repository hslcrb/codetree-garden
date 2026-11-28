import test from 'node:test';
import assert from 'node:assert/strict';
import { filterGallery } from '../src/gallery.js';

const works = [
  { title: 'CODE TREE / 2027', author: '이호세', authorHandle: '@hslcrb', medium: '웹', technology: 'Common Lisp' },
  { title: 'Must Have Love', author: '이호세', medium: '영상', technology: 'Python' },
  { title: '소원 트리', author: '키뎀', medium: '웹' }
];

test('분류와 검색을 함께 적용한다', () => {
  assert.deepEqual(filterGallery(works, '영상', ' 이호세 '), [works[1]]);
  assert.deepEqual(filterGallery(works, '웹', 'Python'), []);
});

test('작품명·작가·기술로 찾고 빈 검색은 전체를 보여 준다', () => {
  for (const term of ['hsLcrb', 'code tree', 'lisp']) {
    assert.deepEqual(filterGallery(works, '전체', term), [works[0]]);
  }
  assert.deepEqual(filterGallery(works, '전체', ''), works);
});
