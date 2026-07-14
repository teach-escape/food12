/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MenuOption {
  id: string;
  name: string;
  type: string;
  description: string;
  calories: number;
  protein: number;
  allergens: string[];
  imageUrl: string;
}

export interface MenuPair {
  date: string;
  optionA: MenuOption;
  optionB: MenuOption;
}

export interface VoteRecord {
  date: string;
  optionId: string;
  studentId: string;
  timestamp: string;
}

export interface SatisfactionRecord {
  id: string;
  date: string;
  rating: number; // 1-5
  tags: string[];
  comment: string;
  timestamp: string;
  menuName: string;
}

export interface EcoLeaderLog {
  id: string;
  studentName: string;
  grade: number;
  classNo: number;
  date: string;
  hasCleanPlate: boolean;
  carbonSaved: number; // kg CO2 e.g., 0.38 kg per clean plate
  waterSaved: number;  // Liters e.g., 120L per clean plate
  timestamp: string;
}

export interface CCPItem {
  id: string;
  title: string;
  requirement: string;
  standard: string;
  value: string;
  status: '적합' | '부적합' | '대기';
  remark: string;
}

export interface CCPChecklist {
  id: string;
  date: string;
  writer: string;
  items: CCPItem[];
  isSubmitted: boolean;
  submittedAt?: string;
}

export interface ClassroomEcoRank {
  gradeClass: string;
  cleanPlateCount: number;
  carbonSaved: number;
  participationRate: number;
}
