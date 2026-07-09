/**
 * Prayer MCP Tool
 * Provides Catholic prayers in Korean and English
 */

import { prayerService } from '../services/prayer.service.js';
import { z } from 'zod';

export const prayerToolSchema = z.object({
  prayerId: z.string().optional().describe('Specific prayer ID (optional)'),
  category: z.enum(['traditional', 'liturgical', 'devotional']).optional().describe('Prayer category'),
  searchQuery: z.string().optional().describe('Search query for prayer name'),
  language: z.enum(['ko', 'en']).optional().default('ko').describe('Language preference')
});

export type PrayerToolInput = z.infer<typeof prayerToolSchema>;

export const prayerTool = {
  name: 'get-catholic-prayer',
  description: 'Get Catholic prayers including Our Father(주님의 기도), Hail Mary(성모송), Glory Be(영광송), Apostles Creed(사도신경) and more. Supports Korean(한국어) and English. Service: Catholic MCP Server(가톨릭)',
  inputSchema: prayerToolSchema,
  annotations: {
    title: 'Catholic Prayer',
    readOnlyHint: true,
    destructiveHint: false,
    openWorldHint: false,
    idempotentHint: true
  },
  async execute(input: PrayerToolInput) {
    try {
      let prayers;

      if (input.prayerId) {
        const prayer = await prayerService.getPrayerById(input.prayerId, input.language);
        prayers = prayer ? [prayer] : [];
      } else if (input.category) {
        prayers = await prayerService.getPrayersByCategory(input.category);
      } else if (input.searchQuery) {
        prayers = await prayerService.searchPrayers(input.searchQuery, input.language);
      } else {
        prayers = await prayerService.getAllPrayers(input.language);
      }

      if (prayers.length === 0) {
        return {
          content: [
            {
              type: 'text',
              text: input.language === 'ko'
                ? '요청하신 기도문을 찾을 수 없습니다.'
                : 'No prayers found matching your request.'
            }
          ]
        };
      }

      return {
        content: [
          {
            type: 'text',
            text: formatPrayerResponse(prayers, input.language || 'ko')
          }
        ]
      };
    } catch (error) {
      return {
        content: [
          {
            type: 'text',
            text: `Failed to retrieve prayer: ${error instanceof Error ? error.message : 'Unknown error'}`
          }
        ],
        isError: true
      };
    }
  }
};

function formatPrayerResponse(prayers: any[], language: string): string {
  const lang = language === 'ko' ? 'ko' : 'en';
  const title = lang === 'ko' ? '가톨릭 기도문' : 'Catholic Prayers';

  let response = `# ${title}\n\n`;

  prayers.forEach((prayer, index) => {
    const prayerName = lang === 'ko' ? prayer.nameKo : prayer.name;
    const prayerText = lang === 'ko' ? prayer.textKo : prayer.text;

    response += `## ${index + 1}. ${prayerName}\n\n`;
    response += `${prayerText}\n\n`;
    response += `---\n\n`;
  });

  response += lang === 'ko'
    ? '\n평화를 빕니다. 🙏'
    : '\nPeace be with you. 🙏';

  return response.trim();
}
