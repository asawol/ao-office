/* ─────────────────────────────────────────────
   아사월 비서실 — 업무 상황판 데이터
   ─────────────────────────────────────────────
   정기 보고(월~금 13:30)가 끝나면 이 파일만 고쳐서 커밋·푸시하면
   `결재현황` 탭의 업무 상황판과 `부서` 탭의 부서 상태에 바로 반영됩니다.

   · updatedAt : 마지막 갱신 시각(ISO 8601, 한국 시간 +09:00). 이 값이 바뀌면
                 deptStatuses가 저장된 부서 상태에 다시 적용됩니다.
   · items     : 상황판 항목. when(요일·주기) · title · by(담당) · part(부서)
                 · state(상태 배지) · tone(plan|live|done) · summary(요약)
                 · lastReport({ at, text }) — 보고가 올라오면 채우고, 아직이면 null.
                 when에 시각이 있는 정기 항목은 lastReport가 비어 있으면
                 "아직 첫 보고 전"으로 표시됩니다.
   · deptStatuses : 부서 id(chief·plan·dev·ops)별 상태 문구와 최근 한마디.

   ⚠ 공개 저장소입니다. 개인정보·전화번호·금융·부고·개인 구매 내역은 절대 넣지 마세요.
   ───────────────────────────────────────────── */
window.ASAWOL_BOARD_DATA = {
  updatedAt: '2026-12-03T13:30:00+09:00',
  footer: '월~금 13:30 정기 보고 기준',

  items: [
    {
      id: 'mon-boryeong',
      icon: '🏛️',
      when: '월 13:30',
      title: '보령시·공무원·공무직 소식',
      by: '하루',
      part: '행정지원실',
      state: '예정',
      tone: 'plan',
      summary: '매주 월 13:30 보령시 주요 소식 및 공무원·공무직 새 소식 보고',
      lastReport: null
    },
    {
      id: 'tue-ai-it-sns',
      icon: '🤖',
      when: '화 13:30',
      title: 'AI·IT·SNS(X·스레드) 소식',
      by: '코다',
      part: '디지털정보실',
      state: '보고 완료',
      tone: 'done',
      summary: '앤트로픽·오픈AI 개발 속도 제한 선언, 오픈AI-애플 맞소송, AI 전화·쇼핑 에이전트 확산, 구글 AI 학습 거부 도입',
      lastReport: {
        at: '2026-12-01T13:30:00+09:00',
        text: '12/1(화) X·IT 커뮤니티 화제 4건 보고 완료 (안전 속도 제한, 애플-오픈AI 맞소송, AI 전화·결제 에이전트, 구글 학습 거부 옵션)'
      }
    },
    {
      id: 'wed-people-news',
      icon: '🌟',
      when: '수 13:30',
      title: '유리사·김종성(달문) 소식',
      by: '디지털정보실 코다',
      part: '인물·SNS',
      state: '점검 완료',
      tone: 'done',
      summary: '유리사(@risa.yu)·김종성(@dalmoomoo) SNS·웹 전반 확인 · 최근 1주 새 소식 없음',
      lastReport: {
        at: '2026-12-02T13:30:00+09:00',
        text: '12/2(수) 유리사·김종성(달문) SNS 및 웹 새 소식 확인 완료 (특이 새 소식 없음)'
      }
    },
    {
      id: 'thu-hanwha',
      icon: '📈',
      when: '목 13:30',
      title: '한화시스템·오션·솔루션 전망',
      by: '모아',
      part: '기획전략실',
      state: '보고 완료',
      tone: 'done',
      summary: '12/3(목) 장중 3사 동반 강세 · 시스템(+10.45%·1,500억 태양광 수주), 오션(+5.80%·수급 유입 vs 소송·목표가 하향), 솔루션(+5.15%·외국인 순매수 vs 현금흐름 부담)',
      lastReport: {
        at: '2026-12-03T13:30:00+09:00',
        text: '12/3(목) 한화 3사 장중 시세·수급·전망 보고 완료 (한화시스템 68,700원 / 한화오션 52,000원 / 한화솔루션 24,500원)'
      }
    },
    {
      id: 'fri-seoul-culture',
      icon: '🎭',
      when: '금 13:30',
      title: '서울 공연·핫한 카페·궁궐 행사',
      by: '모아',
      part: '기획전략실',
      state: '예정',
      tone: 'plan',
      summary: '12/4(금) 13:30 첫 보고 예정 · 인기 공연, 요즘 뜨는 카페, 경복궁·창덕궁 행사',
      lastReport: null
    },
    {
      id: 'coupon-watch',
      icon: '🎟️',
      when: '상시',
      title: '드래곤빌리지3 새 쿠폰 감시',
      by: '크림',
      part: '비서실',
      state: '감시 중',
      tone: 'live',
      summary: '1시간마다 새 쿠폰 확인 · 매주 수 14:00 주간 요약',
      lastReport: null
    },
    {
      id: 'happy-ending-2027',
      icon: '🎟️',
      when: '주간',
      title: '어쩌면 해피엔딩 2027 예매일',
      by: '모아',
      part: '기획전략실',
      state: '점검 완료',
      tone: 'done',
      summary: '11/30(월) 10:00 확인 완료 · 아직 티켓 오픈 공지 없음',
      lastReport: null
    }
  ],

  deptStatuses: {
    chief: {
      status: '대표님 지시를 기다리는 중 · 쿠폰 감시 중',
      line: '지시해 주시면 바로 챙기고, 드래곤빌리지3 새 쿠폰은 한 시간마다 확인하고 있습니다.'
    },
    plan: {
      status: '12/3 목 13:30 한화 그룹주 전망 보고 완료',
      line: '한화시스템·오션·솔루션 장중 흐름과 전망을 올렸고, 내일 금요일 서울 공연·카페 소식도 챙기겠습니다.'
    },
    dev: {
      status: '12/2 수 13:30 유리사·김종성 소식 확인 완료',
      line: '유리사(@risa.yu)·김종성(@dalmoomoo) SNS와 웹 새 글을 확인했고, 이번 주 특이 소식은 없었습니다.'
    },
    ops: {
      status: '월요일 보령·공무원 소식 담당',
      line: '월요일 13:30 보령시와 공무원·공무직 새 소식을 정리해 올리겠습니다.'
    }
  }
};
