// 오류를 보여 줄 글로 풀어 주는 규칙 (app/error-text.js)
//
// 파이썬 기본 오류는 한국어 풀이(hint)를 첫 줄로, 영어 원문은 '자세히 보기'로 내린다.
// 월드 오류와 풀이가 없는 오류는 예전처럼 "이름: 메시지"가 첫 줄이다.

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { describeError } from '../assets/js/app/error-text.js';

const nameError = {
    name: 'NameError',
    message: "name 'mov' is not defined. Did you mean: 'move'?",
    hint: "'mov' 이름을 찾을 수 없어요. 비슷한 이름이 있어요: 'move'. 이름의 철자가 맞는지, 사용하기 전에 정의했는지 확인하세요.",
    traceback:
        'Traceback (most recent call last):\n  File "<셀 1>", line 1, in <module>\nNameError: name \'mov\' is not defined. Did you mean: \'move\'?',
    world: false,
};

test('한국어 풀이가 있는 파이썬 오류는 풀이가 첫 줄이고 영어 원문은 자세히 보기에 있다', () => {
    const text = describeError(nameError);
    assert.equal(text.plain, true);
    assert.equal(text.title, nameError.hint);
    assert.equal(text.hint, '');
    assert.equal(text.original, `NameError: ${nameError.message}`);
    // 추적 기록의 마지막 줄이 영어 원문이라 되풀이해 붙이지 않는다
    assert.equal(text.detail, nameError.traceback);
});

test('추적 기록에 영어 원문이 없으면 원문을 앞에 붙인다', () => {
    const text = describeError({ ...nameError, traceback: '' });
    assert.equal(text.detail, text.original);
    const other = describeError({ ...nameError, traceback: 'File "<셀 1>", line 1' });
    assert.equal(other.detail, `${other.original}\n\nFile "<셀 1>", line 1`);
});

test('월드 오류는 메시지가 한국어라 이름: 메시지가 첫 줄이고 힌트는 따로 보인다', () => {
    const text = describeError({
        name: 'OutOfWorld',
        message: '월드 밖으로 나갈 수 없습니다.',
        hint: '캐릭터가 바라보는 방향과 위치를 확인하세요.',
        traceback: 'Traceback ...',
        world: true,
    });
    assert.equal(text.plain, false);
    assert.equal(text.title, 'OutOfWorld: 월드 밖으로 나갈 수 없습니다.');
    assert.equal(text.hint, '캐릭터가 바라보는 방향과 위치를 확인하세요.');
    assert.equal(text.detail, 'Traceback ...');
});

test('풀이가 없는 파이썬 오류는 영어 원문을 그대로 첫 줄로 보인다', () => {
    const text = describeError({ name: 'StopIteration', message: '', hint: '', traceback: 'tb', world: false });
    assert.equal(text.plain, false);
    assert.equal(text.title, 'StopIteration');
    assert.equal(text.hint, '');
    assert.equal(text.detail, 'tb');
});
