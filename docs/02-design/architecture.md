# Catholic MCP Server - Architecture Design

## 시스템 아키텍처

```
┌─────────────────────────────────────────────────────────┐
│                   PlayMCP Platform                       │
│              (KakaoTalk Integration)                     │
└────────────────────┬────────────────────────────────────┘
                     │ MCP Protocol
                     │ (Streamable HTTP)
                     ▼
┌─────────────────────────────────────────────────────────┐
│              Catholic MCP Server                         │
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │           MCP Protocol Handler                    │  │
│  │  - ListTools: 도구 목록 제공                      │  │
│  │  - CallTool: 도구 실행                            │  │
│  └──────────────────┬───────────────────────────────┘  │
│                     │                                   │
│  ┌──────────────────┴───────────────────────────────┐  │
│  │              MCP Tools Layer                      │  │
│  │                                                   │  │
│  │  ┌─────────────┐  ┌──────────────┐             │  │
│  │  │ Gospel Tool │  │ Prayer Tool  │  ...        │  │
│  │  └──────┬──────┘  └──────┬───────┘             │  │
│  └─────────┼────────────────┼────────────────────  │  │
│            │                │                       │  │
│  ┌─────────┴────────────────┴────────────────────┐ │  │
│  │           Business Logic Layer                 │ │  │
│  │                                                │ │  │
│  │  ┌──────────────┐  ┌───────────────┐         │ │  │
│  │  │Gospel Service│  │ Prayer Service│  ...    │ │  │
│  │  └──────┬───────┘  └───────┬───────┘         │ │  │
│  └─────────┼──────────────────┼─────────────────┘ │  │
│            │                  │                    │  │
│  ┌─────────┴──────────────────┴─────────────────┐ │  │
│  │              Data Layer                       │ │  │
│  │                                               │ │  │
│  │  ┌──────────┐  ┌─────────┐  ┌────────────┐ │ │  │
│  │  │  Static  │  │External │  │  Database  │ │ │  │
│  │  │   Data   │  │   API   │  │ (Optional) │ │ │  │
│  │  └──────────┘  └─────────┘  └────────────┘ │ │  │
│  └───────────────────────────────────────────── ┘ │  │
└─────────────────────────────────────────────────────────┘
```

## 디렉토리 구조

```
catholic_mcp/
├── src/
│   ├── index.ts              # MCP 서버 진입점
│   ├── tools/                # MCP 도구 정의
│   │   ├── gospel.tool.ts    # 복음 말씀 도구
│   │   └── prayer.tool.ts    # 기도문 도구
│   ├── services/             # 비즈니스 로직
│   │   ├── gospel.service.ts
│   │   └── prayer.service.ts
│   ├── types/                # TypeScript 타입
│   │   └── catholic.ts
│   └── utils/                # 유틸리티 함수
├── docs/                     # 프로젝트 문서
│   ├── 01-plan/
│   ├── 02-design/
│   └── 03-analysis/
├── tests/                    # 테스트 파일
├── dist/                     # 빌드 출력
└── node_modules/            # 의존성
```

## MCP 도구 명세

### 1. get-daily-gospel

**목적**: 매일의 가톨릭 전례 복음 말씀 제공

**Input Schema**:
```typescript
{
  date?: string;      // YYYY-MM-DD (optional)
  language?: 'ko' | 'en';  // default: 'ko'
}
```

**Output**: Markdown 형식의 복음 말씀
- 날짜
- 전례 시기
- 제1독서
- 화답송
- 복음

**Annotations**:
- readOnly: true
- destructive: false
- openWorld: false
- idempotent: true

### 2. get-catholic-prayer

**목적**: 가톨릭 기도문 제공

**Input Schema**:
```typescript
{
  prayerId?: string;           // 특정 기도문 ID
  category?: 'traditional' | 'liturgical' | 'devotional';
  searchQuery?: string;        // 검색어
  language?: 'ko' | 'en';     // default: 'ko'
}
```

**Output**: Markdown 형식의 기도문
- 기도문 이름 (한글/영문)
- 기도문 본문
- 카테고리 정보

**Annotations**:
- readOnly: true
- destructive: false
- openWorld: false
- idempotent: true

## 데이터 모델

### DailyGospel
```typescript
interface DailyGospel {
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
```

### Prayer
```typescript
interface Prayer {
  id: string;
  name: string;
  nameKo: string;
  category: 'traditional' | 'liturgical' | 'devotional';
  text: string;
  textKo: string;
  occasions?: string[];
}
```

## 기술적 결정 사항

### 1. Stateless 설계
- 모든 요청은 독립적으로 처리
- 서버 재시작 시에도 영향 없음
- 수평 확장 가능

### 2. TypeScript 사용
- 타입 안정성 확보
- 개발 생산성 향상
- IDE 지원 강화

### 3. Zod 스키마 검증
- 런타임 입력 검증
- 타입 추론 자동화
- 명확한 에러 메시지

### 4. 모듈화 설계
- Tool - Service - Data 레이어 분리
- 테스트 용이성
- 유지보수성 향상

## 성능 고려사항

### 응답 시간 목표
- 평균: < 100ms
- p99: < 3000ms

### 최적화 전략
1. **캐싱**: 자주 요청되는 데이터 캐싱
2. **지연 로딩**: 필요한 데이터만 로드
3. **압축**: 응답 데이터 압축
4. **CDN**: 정적 데이터 CDN 활용

### 모니터링
- 응답 시간 측정
- 에러율 추적
- 리소스 사용량 모니터링

## 보안 고려사항

### 인증
- OAuth 2.0 (향후 구현)
- 커스텀 헤더 인증

### 데이터 보호
- 개인정보 최소화
- HTTPS 통신
- 입력 검증

### 에러 처리
- 상세한 에러 메시지 제공
- 사용자 친화적 응답
- 로깅 및 모니터링

## 향후 확장 계획

### Phase 2
- 성인 전례력 도구
- 묵상 자료 도구
- 미사 시간 안내 도구

### Phase 3
- 다국어 지원 확대
- 이미지/오디오 콘텐츠
- 개인화 기능

### Phase 4
- AI 기반 묵상 생성
- 커뮤니티 기능
- 통계 및 분석
