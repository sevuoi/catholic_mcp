/**
 * Catholic content types
 */

export interface DailyGospel {
  date: string;
  liturgicalSeason: string;
  reading: {
    reference: string;
    text: string;
  };
  gospel: {
    reference: string;
    text: string;
  };
  psalm?: {
    reference: string;
    text: string;
  };
}

export interface Prayer {
  id: string;
  name: string;
  nameKo: string;
  category: 'traditional' | 'liturgical' | 'devotional';
  text: string;
  textKo: string;
  occasions?: string[];
}

export interface Saint {
  date: string;
  name: string;
  nameKo: string;
  feast: string;
  feastKo: string;
  description?: string;
  descriptionKo?: string;
}

export interface Meditation {
  date: string;
  title: string;
  titleKo: string;
  content: string;
  contentKo: string;
  author?: string;
  source?: string;
}

export interface MeditationPrompt {
  bibleRef: string;
  verse: string;
  context: string;
  theme: string;
  reflectionQuestions: string[];
  prayerPoints?: string[];
}

export interface MassSchedule {
  church: string;
  churchKo: string;
  address: string;
  weekday: string[];
  sunday: string[];
  specialMass?: {
    type: string;
    schedule: string;
  }[];
}

export type LanguageCode = 'en' | 'ko';
