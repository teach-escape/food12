/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MenuPair, EcoLeaderLog, CCPChecklist, ClassroomEcoRank } from './types';

export const SAMPLE_MENU_PAIRS: MenuPair[] = [
  {
    date: '2026-07-14',
    optionA: {
      id: 'opt-a-1',
      name: '매콤 치즈 치킨 덮밥',
      type: '매운맛 픽',
      description: '부드러운 닭다리살을 매콤한 소스에 볶아 모짜렐라 치즈와 함께 먹는 가라아게형 치킨 덮밥',
      calories: 780,
      protein: 34,
      allergens: ['난류', '우유', '대두', '밀', '닭고기'],
      imageUrl: '🌶️🧀'
    },
    optionB: {
      id: 'opt-b-1',
      name: '달콤 궁중 안동 안심찜닭',
      type: '순한맛 픽',
      description: '간장 베이스의 단짠 비법 양념과 국내산 안심, 감자, 당면이 쫄깃하게 어우러진 안동찜닭',
      calories: 720,
      protein: 36,
      allergens: ['대두', '밀', '닭고기'],
      imageUrl: '🍲🥕'
    }
  },
  {
    date: '2026-07-15',
    optionA: {
      id: 'opt-a-2',
      name: '화끈 차돌 불짬뽕 & 꿔바로우',
      type: '매운맛 픽',
      description: '불맛 가득 진한 차돌박이 짬뽕과 새콤달콤 바삭하게 튀겨낸 찹쌀 꿔바로우',
      calories: 890,
      protein: 28,
      allergens: ['대두', '밀', '돼지고기', '쇠고기', '오징어'],
      imageUrl: '🍜🔥'
    },
    optionB: {
      id: 'opt-b-2',
      name: '고소 들깨 수제비 & 보리비빔밥',
      type: '순한맛 픽',
      description: '들깨가 듬뿍 들어가 고소하고 속 편한 손수제비와 신선한 야채가 담긴 꽁보리밥',
      calories: 680,
      protein: 19,
      allergens: ['대두', '밀'],
      imageUrl: '🥣🥬'
    }
  }
];

export const INITIAL_ECO_LOGS: EcoLeaderLog[] = [
  {
    id: 'eco-1',
    studentName: '김민준',
    grade: 1,
    classNo: 3,
    date: '2026-07-13',
    hasCleanPlate: true,
    carbonSaved: 0.38,
    waterSaved: 120,
    timestamp: '2026-07-13T12:45:00Z'
  },
  {
    id: 'eco-2',
    studentName: '이서연',
    grade: 2,
    classNo: 1,
    date: '2026-07-13',
    hasCleanPlate: true,
    carbonSaved: 0.38,
    waterSaved: 120,
    timestamp: '2026-07-13T12:46:12Z'
  },
  {
    id: 'eco-3',
    studentName: '박준우',
    grade: 3,
    classNo: 2,
    date: '2026-07-13',
    hasCleanPlate: false,
    carbonSaved: 0,
    waterSaved: 0,
    timestamp: '2026-07-13T12:48:30Z'
  },
  {
    id: 'eco-4',
    studentName: '최예은',
    grade: 1,
    classNo: 3,
    date: '2026-07-14',
    hasCleanPlate: true,
    carbonSaved: 0.38,
    waterSaved: 120,
    timestamp: '2026-07-14T12:15:22Z'
  },
  {
    id: 'eco-5',
    studentName: '정우진',
    grade: 2,
    classNo: 4,
    date: '2026-07-14',
    hasCleanPlate: true,
    carbonSaved: 0.38,
    waterSaved: 120,
    timestamp: '2026-07-14T12:20:05Z'
  },
  {
    id: 'eco-6',
    studentName: '강다은',
    grade: 3,
    classNo: 1,
    date: '2026-07-14',
    hasCleanPlate: true,
    carbonSaved: 0.38,
    waterSaved: 120,
    timestamp: '2026-07-14T12:22:40Z'
  }
];

export const INITIAL_CLASSROOM_RANKS: ClassroomEcoRank[] = [
  { gradeClass: '1학년 3반', cleanPlateCount: 24, carbonSaved: 9.12, participationRate: 92 },
  { gradeClass: '2학년 1반', cleanPlateCount: 21, carbonSaved: 7.98, participationRate: 85 },
  { gradeClass: '3학년 2반', cleanPlateCount: 18, carbonSaved: 6.84, participationRate: 78 },
  { gradeClass: '2학년 4반', cleanPlateCount: 15, carbonSaved: 5.70, participationRate: 70 },
  { gradeClass: '3학년 1반', cleanPlateCount: 12, carbonSaved: 4.56, participationRate: 65 }
];

export const INITIAL_CCP_TEMPLATE: CCPChecklist = {
  id: 'ccp-today',
  date: '2026-07-14',
  writer: '이영희 영양교사',
  isSubmitted: false,
  items: [
    {
      id: 'ccp-1',
      title: 'CCP 1: 개인위생 관리 및 건강상태',
      requirement: '조리원 전원 복장 상태 확인 및 상처, 설사 등 유무 체크',
      standard: '위생모·위생복 착용 완료, 신체 이상 없음',
      value: '양호',
      status: '적합',
      remark: '특이사항 없음'
    },
    {
      id: 'ccp-2',
      title: 'CCP 2: 식재료 검수 온도 검사',
      requirement: '냉장 및 냉동 식품 입고 시 차량 온도 및 제품 표면 온도 측정',
      standard: '냉장식품 10°C 이하 / 냉동식품 영하 15°C 이하',
      value: '5.2',
      status: '적합',
      remark: '냉장 탑차 온도 확인완료 (4.8°C)'
    },
    {
      id: 'ccp-3',
      title: 'CCP 3: 가열 조리 중심온도 측정',
      requirement: '가열 품목 중 중심부에 전용 온도계를 꽂아 온도와 유지 시간 측정 (최대 품목 3회 이상 측정)',
      standard: '중심온도 85°C 이상에서 1분 이상 가열 지속',
      value: '88.5',
      status: '적합',
      remark: '닭갈비 조리 시 3개 지점 측정 완료'
    },
    {
      id: 'ccp-4',
      title: 'CCP 4: 보온 및 보냉 상태 (배식 직전)',
      requirement: '배식 완료 시까지 배식 테이블의 온도가 식중독균 증식 가능 범위를 벗어났는지 관리',
      standard: '온식품 57°C 이상 유지 / 냉식품 5°C 이하 유지',
      value: '62.0',
      status: '적합',
      remark: '온수 스팀 워머 가동 확인'
    }
  ]
};
