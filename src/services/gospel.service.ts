/**
 * Daily Gospel Service
 * Provides daily Catholic gospel readings
 */

import type { DailyGospel } from '../types/catholic.js';

export class GospelService {
  /**
   * Get today's gospel reading
   */
  async getTodayGospel(language: 'ko' | 'en' = 'ko'): Promise<DailyGospel> {
    const today = new Date();
    const dateStr = today.toISOString().split('T')[0];

    // TODO: Integrate with actual Catholic API or database
    // For now, return sample data
    return {
      date: dateStr,
      liturgicalSeason: language === 'ko' ? '연중 제19주일' : 'Nineteenth Sunday in Ordinary Time',
      reading: {
        reference: language === 'ko' ? '1열왕 19,9ㄱ.11-13ㄱ' : '1 Kings 19:9a, 11-13a',
        text: language === 'ko'
          ? '그때에 엘리야는 호렙 산 동굴에 이르러 그곳에서 밤을 지냈다...'
          : 'At Horeb, the mountain of God, Elijah came to a cave where he took shelter...'
      },
      gospel: {
        reference: language === 'ko' ? '마태 14,22-33' : 'Matthew 14:22-33',
        text: language === 'ko'
          ? '그때에 예수님께서는 제자들을 재촉하시어 배에 태워 건너편으로 먼저 가게 하시고...'
          : 'After he had fed the people, Jesus made the disciples get into a boat...'
      },
      psalm: {
        reference: language === 'ko' ? '시편 85(84)' : 'Psalm 85',
        text: language === 'ko'
          ? '주님, 당신 땅에 호의를 베푸시고...'
          : 'O Lord, you have favored your land...'
      }
    };
  }

  /**
   * Get gospel for specific date
   */
  async getGospelByDate(date: string, language: 'ko' | 'en' = 'ko'): Promise<DailyGospel> {
    // TODO: Implement date-specific gospel retrieval
    return this.getTodayGospel(language);
  }

  /**
   * Get current liturgical season
   */
  async getLiturgicalSeason(): Promise<string> {
    // TODO: Calculate actual liturgical season
    return '연중 시기 (Ordinary Time)';
  }
}

export const gospelService = new GospelService();
