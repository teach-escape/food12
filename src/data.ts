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
      type: '🌶️ 매콤 치즈 스페셜',
      description: '부드러운 닭다리살을 매콤 소스에 볶아 모짜렐라 치즈와 함께 얹어 낸 바삭 촉촉 치킨 덮밥',
      calories: 780,
      protein: 34,
      allergens: ['난류', '우유', '대두', '밀', '닭고기'],
      imageUrl: '🌶️🧀'
    },
    optionB: {
      id: 'opt-b-1',
      name: '달콤 궁중 안동 안심찜닭',
      type: '🍲 달콤 단짠 클래식',
      description: '과일 육수로 단짠 맛을 극대화한 간장 소스에 국내산 안심, 달콤 감자, 당면이 가득 찬 영양 만점 찜닭',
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
      type: '🔥 사천식 화끈 면류',
      description: '강력한 불맛을 입힌 깊고 진한 차돌박이 육수 짬뽕과 새콤달콤 쫄깃하게 튀긴 찹쌀 꿔바로우 세트',
      calories: 890,
      protein: 28,
      allergens: ['대두', '밀', '돼지고기', '쇠고기', '오징어'],
      imageUrl: '🍜🔥'
    },
    optionB: {
      id: 'opt-b-2',
      name: '고소 들깨 수제비 & 보리비빔밥',
      type: '🥬 수다날 전통 웰빙',
      description: '들깨가루를 듬뿍 넣어 부드럽고 구수한 항아리 손수제비와 아삭한 나물을 넣고 쓱쓱 비벼먹는 꽁보리밥',
      calories: 680,
      protein: 19,
      allergens: ['대두', '밀'],
      imageUrl: '🥣🥬'
    }
  },
  {
    date: '2026-07-16',
    optionA: {
      id: 'opt-a-3',
      name: '치즈폭포 수제 등심 돈까스',
      type: '🥩 양식 카츠 스페셜',
      description: '두툼한 돼지등심 속 흘러넘치는 모짜렐라 치즈와 새콤하고 깊은 데미글라스 소스의 명품 돈까스',
      calories: 850,
      protein: 32,
      allergens: ['난류', '우유', '대두', '밀', '돼지고기'],
      imageUrl: '🥩🧀'
    },
    optionB: {
      id: 'opt-b-3',
      name: '쉬림프 크림 로제 파스타',
      type: '🍝 정통 이탈리안 면류',
      description: '탱글탱글한 통통 새우와 신선한 토마토 소스, 생크림이 조화롭게 녹아든 크리미한 마늘 로제 파스타',
      calories: 740,
      protein: 22,
      allergens: ['난류', '우유', '대두', '밀', '새우'],
      imageUrl: '🍝🍤'
    }
  },
  {
    date: '2026-07-17',
    optionA: {
      id: 'opt-a-4',
      name: '숯불 향 가득 돼지갈비 덮밥',
      type: '🐷 직화 한식 바베큐',
      description: '참숯 직화 구이 공법으로 구워 입안 가득 감도는 은은한 불향과 달콤한 양념의 특제 돼지갈비 한 그릇',
      calories: 810,
      protein: 35,
      allergens: ['대두', '밀', '돼지고기'],
      imageUrl: '🐷🔥'
    },
    optionB: {
      id: 'opt-b-4',
      name: '바삭 촉촉 수제 연어 카츠동',
      type: '🍣 럭셔리 일식 돈부리',
      description: '겉은 바삭하고 속은 촉촉하게 튀겨낸 생연어 카츠 위에 고소한 반숙 타마고 소스를 촉촉하게 얹은 덮밥',
      calories: 710,
      protein: 29,
      allergens: ['난류', '우유', '대두', '밀', '메밀'],
      imageUrl: '🍣🍚'
    }
  },
  {
    date: '2026-07-18',
    optionA: {
      id: 'opt-a-5',
      name: '저탄소 채식 두부 면 팟타이',
      type: '🍃 저탄소 비건 태이식',
      description: '지구를 사랑하는 친환경 데이! 쫄깃하고 고단백인 두부 슬라이스 면과 신선한 채소, 땅콩분태로 맛을 낸 태국식 볶음면',
      calories: 590,
      protein: 25,
      allergens: ['대두', '땅콩'],
      imageUrl: '🥢🥜'
    },
    optionB: {
      id: 'opt-b-5',
      name: '비건 치즈 야채 오븐 리조또',
      type: '🍅 에코 그린 이탈리안',
      description: '동물성 성분이 없는 친환경 곡물 쌀과 구운 파프리카, 브로콜리, 비건 모짜렐라 치즈를 얹어 오븐에 구워낸 웰빙식',
      calories: 610,
      protein: 18,
      allergens: ['대두', '토마토'],
      imageUrl: '🍅🧀'
    }
  },
  {
    date: '2026-07-19',
    optionA: {
      id: 'opt-a-6',
      name: '화끈 마라탕 & 연유 꽃빵',
      type: '🌶️ 트렌디 아시안 스트릿',
      description: '학생 선호도 1위! 깊고 진한 사골 육수에 특제 마라유와 넓적당면, 푸주, 분모자를 화끈하게 끓여낸 마라탕과 꽃빵',
      calories: 840,
      protein: 24,
      allergens: ['대두', '밀', '땅콩', '우유'],
      imageUrl: '🌶️🥖'
    },
    optionB: {
      id: 'opt-b-6',
      name: '수제 한우 치즈 비프버거',
      type: '🍔 아메리칸 소울 버거',
      description: '수제 100% 한우 패티를 직화로 굽고 체다 치즈, 싱싱한 토마토, 특제 하우스 마요 소스를 올린 명품 버거와 감자튀김',
      calories: 880,
      protein: 38,
      allergens: ['난류', '우유', '대두', '밀', '쇠고기', '토마토'],
      imageUrl: '🍔🍟'
    }
  },
  {
    date: '2026-07-20',
    optionA: {
      id: 'opt-a-7',
      name: '기운 번쩍 궁중 한방 갈비탕',
      type: '🍖 월요병 타파 보양식',
      description: '가마솥에서 12시간 이상 우려낸 진국 소갈비 육수에 황기, 감초를 가미하여 면역력을 극대화한 최고급 보양 갈비탕',
      calories: 740,
      protein: 42,
      allergens: ['대두', '밀', '쇠고기'],
      imageUrl: '🍖🥣'
    },
    optionB: {
      id: 'opt-b-7',
      name: '제주 전복 내장 버터 볶음밥',
      type: '🦪 프리미엄 씨푸드 한상',
      description: '고소한 제주산 전복 내장(게우)과 유기농 가공 버터로 고소하게 볶아내고 통 전복 구이를 올린 영양 가득 철판 볶음밥',
      calories: 690,
      protein: 30,
      allergens: ['우유', '대두', '조개류'],
      imageUrl: '🦪🧈'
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
