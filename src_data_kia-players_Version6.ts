export type Position = 'P' | 'C' | '1B' | '2B' | '3B' | 'SS' | 'LF' | 'CF' | 'RF' | 'DH';

export type Player = {
  id: string;
  name: string;        // 한글 이름
  positions: Position[]; // 최대 3개
  team?: string;       // 'KIA'
  squadLevel?: '1군' | '2군';
};

const kiaPlayers: Player[] = [
  // ========== 1군 (KIA) ==========
  { id: 'kia_p_yanghyun', name: '양현종', positions: ['P'], team: 'KIA', squadLevel: '1군' },
  { id: 'kia_p_iee', name: '이의리', positions: ['P'], team: 'KIA', squadLevel: '1군' },
  { id: 'kia_p_jhy', name: '정해영', positions: ['P'], team: 'KIA', squadLevel: '1군' },
  { id: 'kia_p_yyc', name: '윤영철', positions: ['P'], team: 'KIA', squadLevel: '1군' },
  { id: 'kia_p_imky', name: '임기영', positions: ['P'], team: 'KIA', squadLevel: '1군' },
  { id: 'kia_p_kimgh', name: '김기훈', positions: ['P'], team: 'KIA', squadLevel: '1군' },
  { id: 'kia_p_jeonsh', name: '전상현', positions: ['P'], team: 'KIA', squadLevel: '1군' },
  { id: 'kia_p_hwangdh', name: '황동하', positions: ['P'], team: 'KIA', squadLevel: '1군' },
  { id: 'kia_c_kimtg', name: '김태군', positions: ['C'], team: 'KIA', squadLevel: '1군' },
  { id: 'kia_c_hansj', name: '한승택', positions: ['C'], team: 'KIA', squadLevel: '1군' },
  { id: 'kia_c_juhys', name: '주효상', positions: ['C'], team: 'KIA', squadLevel: '1군' },
  { id: 'kia_if_kimseon', name: '김선빈', positions: ['2B','SS'], team: 'KIA', squadLevel: '1군' },
  { id: 'kia_if_kimdy', name: '김도영', positions: ['SS','3B','2B'], team: 'KIA', squadLevel: '1군' },
  { id: 'kia_if_chw', name: '최원준', positions: ['3B','1B'], team: 'KIA', squadLevel: '1군' },
  { id: 'kia_if_ohsw', name: '오선우', positions: ['1B','3B'], team: 'KIA', squadLevel: '1군' },
  { id: 'kia_if_bch', name: '박찬호', positions: ['SS','3B'], team: 'KIA', squadLevel: '1군' },
  { id: 'kia_of_nasb', name: '나성범', positions: ['RF','CF','LF'], team: 'KIA', squadLevel: '1군' },
  { id: 'kia_of_socr', name: '소크라테스', positions: ['LF','RF','DH'], team: 'KIA', squadLevel: '1군' },
  { id: 'kia_of_leeus', name: '이우성', positions: ['LF','1B'], team: 'KIA', squadLevel: '1군' },
  { id: 'kia_of_kimhor', name: '김호령', positions: ['CF','RF'], team: 'KIA', squadLevel: '1군' },
  { id: 'kia_of_parkjw', name: '박정우', positions: ['LF','CF'], team: 'KIA', squadLevel: '1군' },
  { id: 'kia_if_hwangdi', name: '황대인', positions: ['1B','3B'], team: 'KIA', squadLevel: '1군' },
  { id: 'kia_if_kimgs', name: '김규성', positions: ['2B','SS','3B'], team: 'KIA', squadLevel: '1군' },

  // (필요 시 1군 추가 선수 더 넣을 수 있습니다)

  // ========== 2군 (KIA 퓨처스 / 육성) ==========
  { id: 'kia2_chun', name: '천정민', positions: ['CF'], team: 'KIA', squadLevel: '2군' },
  { id: 'kia2_parkjh', name: '박재현', positions: ['CF','LF'], team: 'KIA', squadLevel: '2군' },
  { id: 'kia2_kimmin', name: '김민규', positions: ['RF','CF'], team: 'KIA', squadLevel: '2군' },
  { id: 'kia2_leeho', name: '이호연', positions: ['SS','2B'], team: 'KIA', squadLevel: '2군' },
  { id: 'kia2_jung', name: '정현창', positions: ['IF'], team: 'KIA', squadLevel: '2군' },
  { id: 'kia2_youn', name: '윤도현', positions: ['3B','IF'], team: 'KIA', squadLevel: '2군' },
  // (2군 풀 로스터는 구단/퓨처스 공지에 따라 변동 — 필요시 전체 수집 후 교체 예정)
];

export default kiaPlayers;