import { Dimension, Question } from './types';

// Questions increased to 3 per dimension (Total 24)
export const QUESTIONS: Question[] = [
  // --- SYSTEM: 순응(0) vs 개혁(1) ---
  {
    id: 1,
    dimension: Dimension.System,
    text: "비효율적인 업무 프로세스를 발견했을 때:",
    options: [
      { text: "일단 적응한다. 기존 방식에는 이유가 있겠지.", value: 0 },
      { text: "무조건 고쳐야 한다. 비효율은 못 참는다.", value: 1 }
    ]
  },
  {
    id: 2,
    dimension: Dimension.System,
    text: "동의하기 힘든 새로운 팀 규칙이 생겼을 때:",
    options: [
      { text: "마찰을 피하기 위해 조용히 따른다.", value: 0 },
      { text: "이의를 제기하거나 대안을 제시한다.", value: 1 }
    ]
  },
  {
    id: 17,
    dimension: Dimension.System,
    text: "업무 메뉴얼이 현실과 다를 때:",
    options: [
      { text: "일단 메뉴얼대로 처리하고 보고한다.", value: 0 },
      { text: "내 방식대로 효율적으로 처리하고 메뉴얼 수정을 건의한다.", value: 1 }
    ]
  },

  // --- DELEGATION: 지시(0) vs 희생(1) ---
  {
    id: 3,
    dimension: Dimension.Delegation,
    text: "후배가 업무로 끙끙대고 있을 때:",
    options: [
      { text: "시간이 걸려도 하는 법을 가르쳐서 시킨다.", value: 0 },
      { text: "답답해서 그냥 내가 빨리 처리해버린다.", value: 1 }
    ]
  },
  {
    id: 4,
    dimension: Dimension.Delegation,
    text: "마감은 다가오는데 팀 진척이 느릴 때:",
    options: [
      { text: "업무 R&R을 다시 명확히 조정한다.", value: 0 },
      { text: "내가 남아서 부족한 부분을 채운다.", value: 1 }
    ]
  },
  {
    id: 18,
    dimension: Dimension.Delegation,
    text: "내가 자리를 비울 때 업무 인수인계는:",
    options: [
      { text: "상세하게 매뉴얼을 만들어 담당자를 지정한다.", value: 0 },
      { text: "급한 건은 내가 원격으로 처리하겠다고 한다.", value: 1 }
    ]
  },

  // --- ENERGY: 열정(0) vs 절약(1) ---
  {
    id: 5,
    dimension: Dimension.Energy,
    text: "새로운 중요 프로젝트를 맡았을 때:",
    options: [
      { text: "영혼을 갈아 넣는다. 완벽한 결과물이 생명.", value: 0 },
      { text: "딱 필요한 만큼만 한다. 가성비와 효율이 생명.", value: 1 }
    ]
  },
  {
    id: 6,
    dimension: Dimension.Energy,
    text: "야근에 대한 나의 생각:",
    options: [
      { text: "결과물이 더 좋아진다면 감수할 수 있다.", value: 0 },
      { text: "내 저녁 시간은 소중하다. 칼퇴는 인권이다.", value: 1 }
    ]
  },
  {
    id: 19,
    dimension: Dimension.Energy,
    text: "회의 시간에 나의 태도는:",
    options: [
      { text: "적극적으로 의견을 내고 주도한다.", value: 0 },
      { text: "꼭 필요한 말만 하거나 듣고 있는다.", value: 1 }
    ]
  },

  // --- SPEECH: 우회(0) vs 직설(1) ---
  {
    id: 7,
    dimension: Dimension.Speech,
    text: "동료에게 부정적인 피드백을 해야 할 때:",
    options: [
      { text: "상처받지 않게 칭찬을 섞어 돌려 말한다.", value: 0 },
      { text: "팩트 위주로 명확하고 직설적으로 꽂는다.", value: 1 }
    ]
  },
  {
    id: 8,
    dimension: Dimension.Speech,
    text: "회의 중 별로인 아이디어가 나왔을 때:",
    options: [
      { text: "웃으며 끄덕이고, 나중에 따로 이야기한다.", value: 0 },
      { text: "그 자리에서 왜 안 되는지 논리적으로 지적한다.", value: 1 }
    ]
  },
  {
    id: 20,
    dimension: Dimension.Speech,
    text: "업무 메신저나 이메일을 보낼 때:",
    options: [
      { text: "이모티콘이나 쿠션어(~부탁드려요 ㅠㅠ)를 자주 쓴다.", value: 0 },
      { text: "용건만 간단히, 드라이하게 보낸다.", value: 1 }
    ]
  },

  // --- SENSITIVITY: 예민(0) vs 덤덤(1) ---
  {
    id: 9,
    dimension: Dimension.Sensitivity,
    text: "갑자기 클라이언트가 일정을 바꿨을 때:",
    options: [
      { text: "속으로 멘붕이 온다. 하... 왜 또 이러지?", value: 0 },
      { text: "그럴 수 있지. 일정 다시 조정하면 된다.", value: 1 }
    ]
  },
  {
    id: 10,
    dimension: Dimension.Sensitivity,
    text: "상사가 모호하게 지시를 내렸을 때:",
    options: [
      { text: "무슨 뜻인지 하루 종일 신경 쓰이고 고민한다.", value: 0 },
      { text: "다시 물어보거나, 대충 감 잡고 일단 한다.", value: 1 }
    ]
  },
  {
    id: 21,
    dimension: Dimension.Sensitivity,
    text: "나의 업무 실수로 지적을 받았을 때:",
    options: [
      { text: "하루 종일 기분이 다운되고 자책한다.", value: 0 },
      { text: "다음엔 안 그래야지 하고 금방 털어낸다.", value: 1 }
    ]
  },

  // --- RELATION: 무심(0) vs 다정(1) ---
  {
    id: 11,
    dimension: Dimension.Relation,
    text: "점심 시간, 당신의 선택은:",
    options: [
      { text: "혼자 먹거나 빨리 먹고 쉬고 싶다.", value: 0 },
      { text: "동료들과 맛집 가고 수다 떠는 게 즐겁다.", value: 1 }
    ]
  },
  {
    id: 12,
    dimension: Dimension.Relation,
    text: "친한 동료가 이별해서 힘들어할 때:",
    options: [
      { text: "안타깝지만 일은 일이다. 공과 사는 구분.", value: 0 },
      { text: "일이 손에 안 잡힌다. 같이 술 한잔 사준다.", value: 1 }
    ]
  },
  {
    id: 22,
    dimension: Dimension.Relation,
    text: "주말에 직장 동료에게 연락이 온다면:",
    options: [
      { text: "업무 연락이 아니면 안 받거나 늦게 확인한다.", value: 0 },
      { text: "반갑게 받고 무슨 일인지 물어본다.", value: 1 }
    ]
  },

  // --- EXPRESSION: 인내(0) vs 표출(1) ---
  {
    id: 13,
    dimension: Dimension.Expression,
    text: "업무가 너무 안 풀려서 짜증날 때:",
    options: [
      { text: "표정 관리하며 속으로 삭힌다.", value: 0 },
      { text: "한숨을 푹 쉬거나 옆 사람에게 하소연한다.", value: 1 }
    ]
  },
  {
    id: 14,
    dimension: Dimension.Expression,
    text: "누군가의 실수로 내가 고생할 때:",
    options: [
      { text: "묵묵히 수습한다. 굳이 티 내지 않는다.", value: 0 },
      { text: "내가 고생하는 걸 어떻게든 티를 낸다.", value: 1 }
    ]
  },
  {
    id: 23,
    dimension: Dimension.Expression,
    text: "회사 메신저 프로필 상태 메시지:",
    options: [
      { text: "기본 상태거나 업무 관련 내용만 적는다.", value: 0 },
      { text: "현재 기분이나 '휴가 가고 싶다' 등 감정을 표현한다.", value: 1 }
    ]
  },

  // --- MOTIVATION: 가치(0) vs 연명(1) ---
  {
    id: 15,
    dimension: Dimension.Motivation,
    text: "내가 회사를 다니는 진짜 이유:",
    options: [
      { text: "나의 성장과 성취감이 중요하다.", value: 0 },
      { text: "금융치료(월급) 받으려고 다닌다.", value: 1 }
    ]
  },
  {
    id: 24,
    dimension: Dimension.Motivation,
    text: "연봉은 높지만 배울 게 없는 곳 vs 연봉은 낮지만 많이 배우는 곳:",
    options: [
      { text: "배움과 커리어가 중요하다. 후자 선택.", value: 0 },
      { text: "돈이 최고다. 전자 선택.", value: 1 }
    ]
  },
  {
    id: 16, // Re-inserted logic check
    dimension: Dimension.Motivation,
    text: "지루하지만 안정적인 업무 vs 힘들지만 도전적인 업무:",
    options: [
      { text: "도전적인 업무를 통해 나를 증명하고 싶다.", value: 0 },
      { text: "스트레스 없는 안정적인 업무가 최고다.", value: 1 }
    ]
  }
];

export const DIMENSION_DESCRIPTIONS: Record<Dimension, string> = {
  [Dimension.System]: "조직의 규칙과 시스템을 대하는 태도입니다. 순응형은 안정을, 개혁형은 개선을 추구합니다.",
  [Dimension.Delegation]: "업무를 처리하는 방식입니다. 지시형은 위임을 통해 해결하고, 희생형은 직접 해결하려 합니다.",
  [Dimension.Energy]: "업무에 쏟는 에너지의 총량입니다. 열정형은 완벽을, 절약형은 효율을 중시합니다.",
  [Dimension.Speech]: "의사소통 스타일입니다. 우회형은 관계를 고려해 돌려 말하고, 직설형은 사실 전달을 우선합니다.",
  [Dimension.Sensitivity]: "외부 자극에 대한 반응도입니다. 예민형은 디테일에 강하지만 스트레스에 취약하고, 덤덤형은 스트레스에 강하지만 둔감할 수 있습니다.",
  [Dimension.Relation]: "동료와의 거리감입니다. 무심형은 공과 사를 철저히 나누고, 다정형은 유대감을 중시합니다.",
  [Dimension.Expression]: "감정 표출 방식입니다. 인내형은 속으로 삭히고, 표출형은 감정을 공유하며 해소합니다.",
  [Dimension.Motivation]: "일을 하는 근본적인 동기입니다. 가치형은 자아실현을, 연명형은 경제적 보상을 우선합니다.",
};

export const ADJECTIVES_MAP: Record<number, string> = {
  0: "평화주의자",            // 0000: 순응, 지시, 열정, 우회
  1: "부드러운 열정파",       // 0001: 순응, 지시, 열정, 직설
  2: "조용한 실속파",         // 0010: 순응, 지시, 절약, 우회
  3: "합리적 효율주의자",      // 0011: 순응, 지시, 절약, 직설
  4: "묵묵한 살림꾼",         // 0100: 순응, 희생, 열정, 우회
  5: "총대 메는 행동대장",     // 0101: 순응, 희생, 열정, 직설
  6: "그림자처럼 묻어가는",    // 0110: 순응, 희생, 절약, 우회
  7: "시니컬한 해결사",       // 0111: 순응, 희생, 절약, 직설
  8: "외유내강 개혁가",       // 1000: 개혁, 지시, 열정, 우회
  9: "거침없는 불도저",       // 1001: 개혁, 지시, 열정, 직설
  10: "스마트한 참모",        // 1010: 개혁, 지시, 절약, 우회
  11: "냉철한 승부사",        // 1011: 개혁, 지시, 절약, 직설
  12: "고독한 영웅",          // 1100: 개혁, 희생, 열정, 우회
  13: "열혈 잔다르크",        // 1101: 개혁, 희생, 열정, 직설
  14: "모순적인",             // 1110: 개혁, 희생, 절약, 우회
  15: "파괴적인 효율왕",       // 1111: 개혁, 희생, 절약, 직설
};

export const NOUNS_MAP: Record<number, string> = {
  0: "장인",            // 0000: 예민, 무심, 인내, 가치
  1: "퇴사 호소인",       // 0001: 예민, 무심, 인내, 생계
  2: "까칠한 예술가",     // 0010: 예민, 무심, 표출, 가치
  3: "프로 불만러",       // 0011: 예민, 무심, 표출, 생계
  4: "유리멘탈 천사",     // 0100: 예민, 다정, 인내, 가치
  5: "쿠크다스",          // 0101: 예민, 다정, 인내, 생계
  6: "관종 꿈나무",       // 0110: 예민, 다정, 표출, 가치
  7: "수다쟁이 개복치",    // 0111: 예민, 다정, 표출, 생계
  8: "AI 로봇",          // 1000: 덤덤, 무심, 인내, 가치
  9: "월급 루팡",         // 1001: 덤덤, 무심, 인내, 생계
  10: "욕망의 항아리",    // 1010: 덤덤, 무심, 표출, 가치
  11: "방관자",           // 1011: 덤덤, 무심, 표출, 생계
  12: "부처님",           // 1100: 덤덤, 다정, 인내, 가치
  13: "동네 형/누나",      // 1101: 덤덤, 다정, 인내, 생계
  14: "잔소리꾼",         // 1110: 덤덤, 다정, 표출, 가치
  15: "핵인싸 부장님",     // 1111: 덤덤, 다정, 표출, 생계
};

export const DIMENSION_LABELS: Record<Dimension, [string, string]> = {
  [Dimension.System]: ['순응형', '개혁형'],
  [Dimension.Delegation]: ['지시형', '희생형'],
  [Dimension.Energy]: ['열정형', '절약형'],
  [Dimension.Speech]: ['우회형', '직설형'],
  [Dimension.Sensitivity]: ['예민형', '덤덤형'],
  [Dimension.Relation]: ['무심형', '다정형'],
  [Dimension.Expression]: ['인내형', '표출형'],
  [Dimension.Motivation]: ['가치형', '연명형'],
};

// New: Features for Pros & Cons
export const TRAIT_FEATURES: Record<Dimension, [ { strength: string, weakness: string }, { strength: string, weakness: string } ]> = {
  [Dimension.System]: [
    { strength: "조직의 규칙을 잘 따르고 융화력이 좋습니다.", weakness: "비효율적인 관행도 답습할 수 있습니다." }, // 0: 순응
    { strength: "문제를 발견하면 주도적으로 개선합니다.", weakness: "잦은 변화 시도로 주변을 피곤하게 할 수 있습니다." } // 1: 개혁
  ],
  [Dimension.Delegation]: [
    { strength: "업무 체계를 잡고 팀원을 성장시킵니다.", weakness: "실무 감각이 떨어지거나 꼰대 소리를 들을 수 있습니다." }, // 0: 지시
    { strength: "책임감이 강하고 업무 처리 속도가 빠릅니다.", weakness: "혼자 모든 짐을 짊어지다 번아웃이 올 수 있습니다." } // 1: 희생
  ],
  [Dimension.Energy]: [
    { strength: "높은 기준을 가지고 완벽한 결과를 만듭니다.", weakness: "본인과 타인에게 지나치게 엄격할 수 있습니다." }, // 0: 열정
    { strength: "효율을 중시하고 워라밸을 잘 챙깁니다.", weakness: "열정이 부족해 보이거나 최소한만 하려 할 수 있습니다." } // 1: 절약
  ],
  [Dimension.Speech]: [
    { strength: "상대방의 기분을 배려하여 부드럽게 소통합니다.", weakness: "의사 전달이 명확하지 않아 오해를 살 수 있습니다." }, // 0: 우회
    { strength: "핵심을 명확하게 전달하여 의사소통 비용을 줄입니다.", weakness: "직설적인 화법으로 동료에게 상처를 줄 수 있습니다." } // 1: 직설
  ],
  [Dimension.Sensitivity]: [
    { strength: "디테일을 놓치지 않고 꼼꼼하게 일합니다.", weakness: "작은 변수에도 스트레스를 많이 받습니다." }, // 0: 예민
    { strength: "위기 상황에서도 멘탈이 흔들리지 않습니다.", weakness: "문제를 너무 안일하게 생각할 수 있습니다." } // 1: 덤덤
  ],
  [Dimension.Relation]: [
    { strength: "공과 사를 구분하여 깔끔하게 일합니다.", weakness: "정이 없고 차가워 보일 수 있습니다." }, // 0: 무심
    { strength: "팀 분위기 메이커 역할을 합니다.", weakness: "사적인 관계가 업무에 영향을 줄 수 있습니다." } // 1: 다정
  ],
  [Dimension.Expression]: [
    { strength: "감정 기복 없이 묵묵히 제 몫을 해냅니다.", weakness: "속으로 곪아서 한 번에 터질 수 있습니다." }, // 0: 인내
    { strength: "솔직한 감정 표현으로 뒤끝이 없습니다.", weakness: "부정적 감정 전파로 팀 분위기를 흐릴 수 있습니다." } // 1: 표출
  ],
  [Dimension.Motivation]: [
    { strength: "자기 주도적으로 성장하며 성과를 냅니다.", weakness: "이상과 현실의 괴리에 쉽게 좌절할 수 있습니다." }, // 0: 가치
    { strength: "현실적이고 안정적으로 업무를 수행합니다.", weakness: "동기 부여가 어렵고 매너리즘에 빠지기 쉽습니다." } // 1: 연명
  ],
};