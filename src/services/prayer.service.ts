/**
 * Prayer Service
 * Provides Catholic prayers in Korean and English
 */

import type { Prayer } from '../types/catholic.js';

export class PrayerService {
  private prayers: Prayer[] = [
    {
      id: 'our-father',
      name: "Our Father",
      nameKo: "주님의 기도",
      category: 'traditional',
      text: "Our Father, who art in heaven, hallowed be thy name...",
      textKo: "하늘에 계신 우리 아버지, 아버지의 이름이 거룩히 빛나시며 아버지의 나라가 오시며 아버지의 뜻이 하늘에서와 같이 땅에서도 이루어지소서. 오늘 저희에게 일용할 양식을 주시고 저희에게 잘못한 이를 저희가 용서하오니 저희 죄를 용서하시고 저희를 유혹에 빠지지 않게 하시고 악에서 구하소서. 아멘."
    },
    {
      id: 'hail-mary',
      name: "Hail Mary",
      nameKo: "성모송",
      category: 'traditional',
      text: "Hail Mary, full of grace, the Lord is with thee...",
      textKo: "은총이 가득하신 마리아님, 기뻐하소서! 주님께서 함께 계시니 여인 중에 복되시며 태중의 아들 예수님 또한 복되시나이다. 천주의 성모 마리아님, 이제와 저희 죽을 때에 저희 죄인을 위하여 빌어 주소서. 아멘."
    },
    {
      id: 'glory-be',
      name: "Glory Be",
      nameKo: "영광송",
      category: 'traditional',
      text: "Glory be to the Father, and to the Son, and to the Holy Spirit...",
      textKo: "영광이 성부와 성자와 성령께 처음과 같이 이제와 항상 영원히. 아멘."
    },
    {
      id: 'apostles-creed',
      name: "Apostles' Creed",
      nameKo: "사도신경",
      category: 'traditional',
      text: "I believe in God, the Father almighty, Creator of heaven and earth...",
      textKo: "전능하신 천주 성부 천지의 창조주를 저는 믿나이다. 그 외아들 우리 주 예수 그리스도님 성령으로 인하여 동정 마리아께 잉태되어 나시고 본시오 빌라도 통치 아래서 난을 받으시고 십자가에 못 박혀 돌아가시고 묻히셨으며 저승에 가시어 사흗날에 죽은 이들 가운데서 부활하시고 하늘에 올라 전능하신 천주 성부 오른편에 앉으시며 그리로부터 산 이와 죽은 이를 심판하러 오시리라 믿나이다. 성령을 믿으며 거룩하고 보편된 교회와 모든 성인의 통공을 믿으며 죄의 용서와 육신의 부활을 믿으며 영원한 삶을 믿나이다. 아멘."
    },
    {
      id: 'angel-of-god',
      name: "Angel of God",
      nameKo: "수호천사께 바치는 기도",
      category: 'devotional',
      text: "Angel of God, my guardian dear, to whom God's love commits me here...",
      textKo: "저의 수호천사님, 하느님의 사랑으로 언제나 저를 지켜 주시고 이끌어 주시니 감사합니다. 오늘 하루도 저와 함께 계시어 저를 굽어보시고 다스리시며 보호하소서. 아멘."
    },
    {
      id: 'meal-prayer-before',
      name: "Grace Before Meals",
      nameKo: "식사 전 기도",
      category: 'liturgical',
      text: "Bless us, O Lord, and these thy gifts...",
      textKo: "주님, 저희에게 강복하시고 이 음식을 강복하소서. 저희 주 그리스도를 통하여 비나이다. 아멘.",
      occasions: ['before-meal']
    },
    {
      id: 'meal-prayer-after',
      name: "Grace After Meals",
      nameKo: "식사 후 기도",
      category: 'liturgical',
      text: "We give thee thanks, Almighty God, for all thy benefits...",
      textKo: "전능하신 주 하느님, 저희에게 베풀어 주신 모든 은혜에 감사하나이다. 아멘.",
      occasions: ['after-meal']
    }
  ];

  /**
   * Get all available prayers
   */
  async getAllPrayers(language: 'ko' | 'en' = 'ko'): Promise<Prayer[]> {
    return this.prayers;
  }

  /**
   * Get prayer by ID
   */
  async getPrayerById(id: string, language: 'ko' | 'en' = 'ko'): Promise<Prayer | null> {
    return this.prayers.find(p => p.id === id) || null;
  }

  /**
   * Search prayers by name or category
   */
  async searchPrayers(query: string, language: 'ko' | 'en' = 'ko'): Promise<Prayer[]> {
    const lowercaseQuery = query.toLowerCase();
    return this.prayers.filter(p =>
      p.name.toLowerCase().includes(lowercaseQuery) ||
      p.nameKo.includes(query) ||
      p.category.includes(lowercaseQuery)
    );
  }

  /**
   * Get prayers by category
   */
  async getPrayersByCategory(category: Prayer['category']): Promise<Prayer[]> {
    return this.prayers.filter(p => p.category === category);
  }

  /**
   * Get prayers for specific occasion
   */
  async getPrayersForOccasion(occasion: string): Promise<Prayer[]> {
    return this.prayers.filter(p => p.occasions?.includes(occasion));
  }
}

export const prayerService = new PrayerService();
