/**
 * Meditation Service
 * Provides meditation prompts and reflection materials
 */

import { MeditationPrompt } from '../types/catholic.js';

/**
 * Sample meditation prompts database
 * TODO: Integrate with real Catholic Bible API
 */
const MEDITATION_PROMPTS: Record<string, MeditationPrompt> = {
  '마태 5,48': {
    bibleRef: '마태 5,48',
    verse: '하늘의 너희 아버지께서 완전하신 것처럼 너희도 완전한 사람이 되어라.',
    context: '예수님께서 산상 설교에서 원수 사랑과 완전함에 대해 가르치십니다. 이는 율법의 완성이며, 하느님 자녀로서의 삶의 기준을 제시합니다.',
    theme: '완전함, 하느님의 사랑, 거룩함',
    reflectionQuestions: [
      '내 삶에서 "완전함"이란 무엇을 의미하나요?',
      '하느님 아버지의 완전한 사랑을 어떻게 닮아갈 수 있을까요?',
      '오늘 누구에게 하느님의 사랑을 실천할 수 있을까요?',
      '나의 부족함을 인정하고 하느님의 은총을 청하고 있나요?',
    ],
    prayerPoints: [
      '하느님의 완전한 사랑을 깨달을 수 있는 은총',
      '원수까지도 사랑할 수 있는 넓은 마음',
      '매일 조금씩 성장하는 겸손한 자세',
    ],
  },
  '요한 3,16': {
    bibleRef: '요한 3,16',
    verse: '하느님께서는 세상을 너무나 사랑하신 나머지 외아들을 내주시어, 그를 믿는 사람은 누구나 멸망하지 않고 영원한 생명을 얻게 하셨다.',
    context: '니코데모와의 대화에서 예수님께서 하느님의 구원 계획을 설명하십니다. 이는 성경에서 가장 유명한 구절 중 하나로, 복음의 핵심을 담고 있습니다.',
    theme: '하느님의 사랑, 구원, 영원한 생명',
    reflectionQuestions: [
      '하느님의 사랑이 내 삶에서 구체적으로 어떻게 드러났나요?',
      '예수님을 "믿는다"는 것은 무엇을 의미할까요?',
      '영원한 생명을 향한 나의 믿음은 얼마나 견고한가요?',
      '이 사랑을 받은 나는 누구에게 그 사랑을 나누고 있나요?',
    ],
    prayerPoints: [
      '하느님의 무한한 사랑에 대한 감사',
      '예수 그리스도를 통한 구원의 은총',
      '영원한 생명을 향한 희망과 믿음',
    ],
  },
  '마태 6,33': {
    bibleRef: '마태 6,33',
    verse: '너희는 먼저 하느님의 나라와 그분의 의로움을 찾아라. 그러면 이 모든 것도 곁들여 받게 될 것이다.',
    context: '산상 설교에서 염려하지 말라는 가르침의 결론입니다. 예수님께서는 우선순위를 바로 세우라고 가르치십니다.',
    theme: '우선순위, 하느님 나라, 신뢰',
    reflectionQuestions: [
      '내 삶의 우선순위는 무엇인가요?',
      '하느님의 나라를 먼저 찾는다는 것이 구체적으로 무엇일까요?',
      '세상 것들에 대한 염려를 하느님께 맡기고 있나요?',
      '오늘 하느님의 뜻을 우선하는 선택을 할 수 있을까요?',
    ],
    prayerPoints: [
      '바른 우선순위를 세울 수 있는 지혜',
      '하느님 나라를 갈망하는 마음',
      '필요한 모든 것을 채워주시는 하느님께 대한 신뢰',
    ],
  },
};

/**
 * Get meditation prompt by Bible reference
 */
export function getMeditationPrompt(
  bibleRef: string,
  language: 'ko' | 'en' = 'ko'
): MeditationPrompt | null {
  // Normalize reference (remove spaces)
  const normalizedRef = bibleRef.replace(/\s+/g, '');

  // Try direct match
  const prompt = MEDITATION_PROMPTS[normalizedRef] || MEDITATION_PROMPTS[bibleRef];

  if (!prompt) {
    return null;
  }

  // TODO: Add English translation support
  if (language === 'en') {
    // For now, return Korean version
    // In future, add English translations
  }

  return prompt;
}

/**
 * Search meditation prompts by keyword
 */
export function searchMeditationPrompts(query: string): MeditationPrompt[] {
  const results: MeditationPrompt[] = [];

  for (const prompt of Object.values(MEDITATION_PROMPTS)) {
    const searchText = `${prompt.verse} ${prompt.context} ${prompt.theme}`.toLowerCase();
    if (searchText.includes(query.toLowerCase())) {
      results.push(prompt);
    }
  }

  return results;
}

/**
 * Get all available meditation prompts
 */
export function getAllMeditationPrompts(): MeditationPrompt[] {
  return Object.values(MEDITATION_PROMPTS);
}
