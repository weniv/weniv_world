// 오류를 학습자에게 보여 줄 글로 풀어 줍니다 (노트북 오류 상자·터미널·알림창이 함께 씁니다)
//
// 파이썬 기본 오류(NameError, IndentationError …)는 영어 원문이 첫 줄에 오면 처음 배우는 사람이 읽기 어렵습니다.
// 한국어 풀이(hint, assets/py/runner.py의 PYTHON_HINTS)가 있으면 그것을 첫 줄로 보이고, 영어 원문은 '자세히 보기'로 내립니다.
// 월드 오류(OutOfWorld 등)는 message가 이미 한국어라서 지금처럼 "이름: 메시지" 아래에 '힌트:'를 한 줄 덧붙입니다.
// 풀이가 없는 오류(파이썬 기본 오류 중 드문 것)는 영어 원문을 그대로 첫 줄로 보입니다.
//
// DOM을 쓰지 않는 순수 함수입니다 (tests/error-text.test.mjs).

/**
 * @param {{ name?: string, message?: string, hint?: string, traceback?: string, world?: boolean }} error
 * @returns {{
 *   plain: boolean,    // 한국어 풀이를 첫 줄로 보이는 오류인가
 *   title: string,     // 첫 줄
 *   hint: string,      // 첫 줄 아래에 '힌트:'로 따로 보일 글 (plain이면 비어 있다)
 *   original: string,  // "이름: 영어 원문"
 *   detail: string,    // '자세히 보기'에 넣을 글 (원문 + 추적 기록). plain이 아니면 추적 기록만
 * }}
 */
export function describeError(error) {
    const name = error?.name || 'Error';
    const message = error?.message || '';
    const original = message ? `${name}: ${message}` : name;
    const traceback = error?.traceback || '';
    const hint = error?.hint || '';
    const plain = !error?.world && Boolean(hint);

    // 추적 기록의 마지막 줄이 보통 영어 원문이라, 이미 들어 있으면 되풀이하지 않습니다
    const detail = plain
        ? traceback.includes(original)
            ? traceback
            : [original, traceback].filter(Boolean).join('\n\n')
        : traceback;

    return {
        plain,
        title: plain ? hint : original,
        hint: plain ? '' : hint,
        original,
        detail,
    };
}
