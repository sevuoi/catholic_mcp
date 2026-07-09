/**
 * Gospel MCP Tool
 * Provides daily gospel readings through MCP protocol
 */

import { gospelService } from '../services/gospel.service.js';
import { z } from 'zod';

export const gospelToolSchema = z.object({
  date: z.string().optional().describe('Date in YYYY-MM-DD format (optional, defaults to today)'),
  language: z.enum(['ko', 'en']).optional().default('ko').describe('Language for the gospel text')
});

export type GospelToolInput = z.infer<typeof gospelToolSchema>;

export const gospelTool = {
  name: 'get-daily-gospel',
  description: 'Get Catholic daily gospel readings from Vatican for meditation and prayer. Provides Korean(한국어) and English readings. Service: Catholic MCP Server(가톨릭)',
  inputSchema: gospelToolSchema,
  annotations: {
    title: 'Daily Gospel Reading',
    readOnlyHint: true,
    destructiveHint: false,
    openWorldHint: false,
    idempotentHint: true
  },
  async execute(input: GospelToolInput) {
    try {
      const gospel = input.date
        ? await gospelService.getGospelByDate(input.date, input.language)
        : await gospelService.getTodayGospel(input.language);

      return {
        content: [
          {
            type: 'text',
            text: formatGospelResponse(gospel, input.language || 'ko')
          }
        ]
      };
    } catch (error) {
      return {
        content: [
          {
            type: 'text',
            text: `Failed to retrieve gospel: ${error instanceof Error ? error.message : 'Unknown error'}`
          }
        ],
        isError: true
      };
    }
  }
};

function formatGospelResponse(gospel: any, language: string): string {
  const lang = language === 'ko' ? 'ko' : 'en';

  return `
# ${lang === 'ko' ? '오늘의 복음' : 'Daily Gospel'} (${gospel.date})

**${lang === 'ko' ? '전례 시기' : 'Liturgical Season'}**: ${gospel.liturgicalSeason}

## ${lang === 'ko' ? '제1독서' : 'First Reading'}
**${gospel.reading.reference}**

${gospel.reading.text}

${gospel.psalm ? `
## ${lang === 'ko' ? '화답송' : 'Responsorial Psalm'}
**${gospel.psalm.reference}**

${gospel.psalm.text}
` : ''}

## ${lang === 'ko' ? '복음' : 'Gospel'}
**${gospel.gospel.reference}**

${gospel.gospel.text}

---
${lang === 'ko' ? '가톨릭 교회의 말씀으로 은총을 받으시길 바랍니다.' : 'May you receive grace through the Word of the Catholic Church.'}
`.trim();
}
