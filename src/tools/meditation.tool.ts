/**
 * Meditation Prompt Tool
 * Provides meditation materials and reflection questions
 */

import { z } from 'zod';
import { getMeditationPrompt } from '../services/meditation.service.js';

/**
 * Input schema for meditation prompt tool
 */
export const meditationPromptSchema = z.object({
  bibleRef: z.string().describe('Bible reference (e.g., "마태 5,48" or "요한 3,16")'),
  language: z.enum(['ko', 'en']).optional().default('ko').describe('Response language'),
});

export type MeditationPromptInput = z.infer<typeof meditationPromptSchema>;

/**
 * Execute meditation prompt tool
 */
async function execute(input: MeditationPromptInput) {
  const prompt = getMeditationPrompt(input.bibleRef, input.language);

  if (!prompt) {
    return {
      content: [
        {
          type: 'text' as const,
          text: `묵상 자료를 찾을 수 없습니다: ${input.bibleRef}\n\n현재 제공 가능한 성경 구절:\n- 마태 5,48\n- 요한 3,16\n- 마태 6,33`,
        },
      ],
    };
  }

  // Format meditation prompt as markdown
  const markdown = `# 📖 ${prompt.bibleRef}

## 말씀
> ${prompt.verse}

## 말씀의 배경
${prompt.context}

## 주제
${prompt.theme}

## 묵상 질문

${prompt.reflectionQuestions.map((q, i) => `${i + 1}. ${q}`).join('\n')}

${
  prompt.prayerPoints
    ? `
## 기도 지향

${prompt.prayerPoints.map((p, i) => `${i + 1}. ${p}`).join('\n')}
`
    : ''
}

---

*이 묵상 재료를 바탕으로 자유롭게 묵상하실 수 있습니다.*
*PlayMCP의 AI가 여러분의 상황에 맞는 묵상을 도와드립니다.*
`;

  return {
    content: [
      {
        type: 'text' as const,
        text: markdown,
      },
    ],
  };
}

/**
 * Meditation prompt tool definition
 */
export const meditationTool = {
  name: 'get-meditation-prompt',
  description:
    'Get meditation prompts and reflection questions for a Bible verse. Provides verse text, context, themes, and guided questions for personal meditation. The AI can use these materials to help generate personalized meditation reflections.',
  inputSchema: meditationPromptSchema,
  execute,
  annotations: {
    title: 'Get Meditation Prompt',
    readOnlyHint: true,
    destructiveHint: false,
    openWorldHint: false,
    idempotentHint: true,
  },
};
