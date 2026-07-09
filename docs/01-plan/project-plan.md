# Catholic MCP Server - Project Plan

## 프로젝트 개요

### 목표
가톨릭 신자들을 위한 영적 자료를 PlayMCP 플랫폼을 통해 제공하는 MCP 서버 구축

### 주요 기능
1. **오늘의 복음** - 매일의 가톨릭 전례 복음 말씀 제공
2. **기도문 제공** - 주요 가톨릭 기도문 (주님의 기도, 성모송, 사도신경 등)
3. **성인 전례력** - 오늘의 성인과 축일 정보
4. **묵상 자료** - 일일 영적 묵상 콘텐츠
5. **미사 시간** - 지역별 미사 시간 안내

## 기술 스택

### 백엔드
- **Runtime**: Node.js 18+
- **Language**: TypeScript
- **MCP SDK**: @modelcontextprotocol/sdk
- **Validation**: Zod

### 데이터 소스
- Vatican News API (검토 중)
- 한국 천주교 주교회의 공식 자료
- Catholic Bible API
- 자체 데이터베이스 (기도문, 묵상 등)

## 개발 단계

### Phase 1: 기본 구조 (1주)
- [x] 프로젝트 초기 설정
- [x] TypeScript 설정
- [x] MCP 서버 기본 구조
- [ ] 기본 도구 2개 구현

### Phase 2: 핵심 기능 (2주)
- [ ] 복음 말씀 서비스
- [ ] 기도문 서비스
- [ ] 데이터 검증 및 에러 처리
- [ ] 단위 테스트

### Phase 3: 추가 기능 (1주)
- [ ] 성인 전례력
- [ ] 묵상 자료
- [ ] 다국어 지원 개선

### Phase 4: PlayMCP 연동 (1주)
- [ ] OAuth 인증 구현
- [ ] PlayMCP 플랫폼 등록
- [ ] KakaoTalk 연동 테스트
- [ ] 성능 최적화

### Phase 5: 배포 및 운영 (진행 중)
- [ ] 프로덕션 서버 배포
- [ ] 모니터링 설정
- [ ] 문서화 완성
- [ ] 사용자 피드백 수집

## PlayMCP 요구사항 체크리스트

### 서버 구성
- [x] MCP 버전: 2025-03-26 ~ 2025-11-25
- [x] Streamable HTTP 방식
- [x] Remote MCP 서버
- [x] Stateless 설계
- [ ] OAuth 인증 또는 커스텀 헤더
- [ ] MCP Inspector 테스트 완료

### 도구 구성
- [x] 도구 이름: 영문/숫자/언더스코어/하이픈
- [x] 도구 개수: 3-10개 (현재 2개, 추가 예정)
- [x] 필수 property: name, description, inputSchema, annotations
- [x] Description: 서비스 이름 포함
- [x] Annotations: 모든 힌트 포함

### 성능
- [ ] 평균 응답 시간 <100ms
- [ ] p99 응답 시간 <3000ms
- [ ] 부하 테스트 완료

## 리스크 및 대응

### 데이터 소스
- **리스크**: 공식 API 부재
- **대응**: 자체 데이터베이스 구축, 웹 스크래핑 고려

### 성능
- **리스크**: 응답 시간 초과
- **대응**: 캐싱 전략, CDN 활용

### 인증
- **리스크**: OAuth 구현 복잡도
- **대응**: 단계적 구현, 초기에는 커스텀 헤더 방식

## 다음 단계

1. 복음 말씀 API 연동 또는 데이터베이스 구축
2. 기도문 데이터베이스 확장
3. 성인 전례력 데이터 수집
4. MCP Inspector로 도구 테스트
5. PlayMCP 플랫폼 등록 준비

## 참고 자료

- [MCP Specification](https://spec.modelcontextprotocol.io/)
- [PlayMCP 개발 가이드](제공된 문서)
- [한국 천주교 주교회의](http://www.cbck.or.kr/)
- [Vatican News](https://www.vaticannews.va/)
