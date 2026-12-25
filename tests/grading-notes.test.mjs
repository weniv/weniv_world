// 제출이 틀렸을 때 보여 주는 안내 (app/grading.js mismatchNotes)
//
// 정답 값은 보여 주지 않고, 학습자가 낸 결과만 보여 줘 임무 글과 견줄 수 있게 한다.
// (스토리 1편: 사용 코드 예시는 쉼표가 없고 임무 글·정답은 "hello, world!"여서 쉼표 하나 차이로 막혔다)

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { mismatchNotes } from '../assets/js/app/grading.js';

const ctx = (extra = {}) => ({ print_data: [], say_data: [], items: {}, character: {}, item: {}, code: [], ...extra });

test('말한 내용이 다르면 낸 결과를 보여 주고 정답 값은 보여 주지 않는다', () => {
    const notes = mismatchNotes({ say_data: ['hello, world!'] }, ctx({ say_data: ['hello world!'] }));
    assert.equal(notes.length, 1);
    assert.match(notes[0], /say로 말한 내용: "hello world!"/);
    assert.match(notes[0], /쉼표·띄어쓰기·느낌표/);
    assert.doesNotMatch(notes[0], /hello, world/);
});

test('아무것도 말하지 않았으면 그렇게 알린다', () => {
    const [note] = mismatchNotes({ say_data: ['hello, world!'] }, ctx());
    assert.match(note, /say로 말한 내용이 없어요/);
});

test('맞았거나 말하기·출력을 채점하지 않는 편은 안내가 없다', () => {
    assert.deepEqual(mismatchNotes({ say_data: ['안녕'] }, ctx({ say_data: ['안녕'] })), []);
    assert.deepEqual(mismatchNotes({ character_data: { x: 1 } }, ctx({ say_data: ['아무 말'] })), []);
});

test('출력(print)도 같다. 긴 줄은 줄이고 많이 말했으면 마지막 몇 개만 보여 준다', () => {
    const long = 'a'.repeat(60);
    const [note] = mismatchNotes({ print_data: ['정답'] }, ctx({ print_data: ['1', '2', '3', '4', long] }));
    assert.match(note, /print로 출력한 내용: … "3", "4", "a{40}…"/);
});

test('1편 사용 코드 예시는 임무 글·정답과 같은 문장이다', () => {
    const story = readFileSync(new URL('../assets/data/story/story1.md', import.meta.url), 'utf8');
    const solutions = JSON.parse(readFileSync(new URL('../assets/data/story/solutions.json', import.meta.url), 'utf8'));
    const [expected] = solutions[1].say_data;
    assert.ok(story.includes(`"${expected}"`), '임무 글에 정답 문장이 있다');
    assert.ok(story.includes(`say('${expected}')`), '사용 코드 예시가 같은 문장을 말한다');
});
