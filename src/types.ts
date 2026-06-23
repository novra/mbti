/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Dimension = 'EI' | 'SN' | 'TF' | 'JP';

export interface Question {
  id: number;
  text: string;
  dimension: Dimension;
  direction: 1 | -1; // 1 means answer towards Left (E/S/T/J), -1 means Left is (I/N/F/P)
  leftLabel: string; // Friendly text representing Left preference
  rightLabel: string; // Friendly text representing Right preference
  category: string;
}

export type MBTIType =
  | 'INTJ'
  | 'INTP'
  | 'ENTJ'
  | 'ENTP'
  | 'INFJ'
  | 'INFP'
  | 'ENFJ'
  | 'ENFP'
  | 'ISTJ'
  | 'ISFJ'
  | 'ESTJ'
  | 'ESFJ'
  | 'ISTP'
  | 'ISFP'
  | 'ESTP'
  | 'ESFP';

export interface DimensionBreakdown {
  scoreA: number; // E / S / T / J score
  scoreB: number; // I / N / F / P score
  percentageA: number;
  percentageB: number;
  dominant: string; // e.g. 'I' or 'E'
}

export interface MBTIResult {
  type: MBTIType;
  dimensions: {
    EI: DimensionBreakdown;
    SN: DimensionBreakdown;
    TF: DimensionBreakdown;
    JP: DimensionBreakdown;
  };
}

export interface ProfileDetails {
  type: MBTIType;
  title: string;
  badge: string; // Emoji or short description
  shortDesc: string;
  longDesc: string;
  strengths: string[];
  weaknesses: string[];
  careers: string[];
  famousPeople: string[];
  relationships: string;
  color: string; // Tailwind border/bg class configuration
}

export interface QuizAttempt {
  id: string;
  timestamp: number;
  type: MBTIType;
  scores: {
    EI: number; // Percentage of E
    SN: number; // Percentage of S
    TF: number; // Percentage of T
    JP: number; // Percentage of J
  };
}
