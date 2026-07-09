# PlayMCP in KC 배포 가이드

## ⚠️ 중요: Agentic Player 10 공모전 참가 필수 요구사항

- **PlayMCP in KC** (MCP 서버 클라우드) 사용 필수
- 개인 서버나 클라우드(Vercel, Railway 등) 사용 불가
- Git 소스 또는 컨테이너 이미지로 배포

## 배포 순서

### 1. PlayMCP in KC 이용 가이드 확인

PlayMCP in KC 가이드 문서 참고 필요:
- 가이드 URL 또는 문서 확인

### 2. 배포 방법 선택

#### A) Git 소스 배포 (추천)

현재 프로젝트 구조:
```
catholic_mcp/
├── src/
│   ├── server.ts         # HTTP/SSE 서버
│   ├── tools/            # MCP 도구
│   └── services/         # 비즈니스 로직
├── package.json
├── tsconfig.json
└── .gitignore
```

**필요한 설정**:
- `package.json`의 `start` 스크립트: ✅ 이미 설정됨
- 환경변수: `PORT` (기본값 3000)

#### B) 컨테이너 이미지 배포

Dockerfile 필요 (아래 작성 필요)

### 3. PlayMCP in KC에 배포

1. **PlayMCP in KC 콘솔** 접속
2. **새 MCP 서버 생성** 클릭
3. 배포 방식 선택:
   - **Git 소스**: GitHub 저장소 URL 입력
   - **컨테이너**: Docker 이미지 URL 입력
4. **배포 완료** 후 **MCP Endpoint URL** 발급
   - 예: `https://catholic-mcp.playmcp-kc.kakao.com/mcp`

### 4. PlayMCP 개발자 콘솔에 등록

1. [PlayMCP](https://playmcp.kakao.com) 로그인
2. **개발자 콘솔** → **새로운 MCP 서버 등록**
3. 정보 입력:
   - **MCP Endpoint**: PlayMCP in KC에서 발급받은 URL
   - **정보 불러오기** 클릭 (성공해야 함)
4. ⚠️ **임시 등록** 클릭 (지금은 심사요청 X)

### 5. 정보 불러오기 성공 확인

PlayMCP이 다음 정보를 자동으로 가져옵니다:

```json
{
  "name": "catholic-mcp-server",
  "version": "1.0.0",
  "description": "Catholic content MCP server for PlayMCP",
  "tools": [
    {
      "name": "get-daily-gospel",
      "description": "Get Catholic daily gospel readings in Korean and English",
      "inputSchema": { ... }
    },
    {
      "name": "get-catholic-prayer",
      "description": "Get Catholic prayers (Our Father, Hail Mary, etc.)",
      "inputSchema": { ... }
    }
  ]
}
```

## 배포 체크리스트

- [ ] PlayMCP in KC 가이드 문서 확인
- [ ] Git 저장소 준비 (GitHub/GitLab)
- [ ] package.json 스크립트 확인
  - `npm run build` (TypeScript 컴파일)
  - `npm start` (프로덕션 서버 실행)
- [ ] 환경변수 설정 (PORT)
- [ ] PlayMCP in KC에 배포
- [ ] MCP Endpoint URL 발급 확인
- [ ] PlayMCP 개발자 콘솔에서 "정보 불러오기" 성공
- [ ] 임시 등록 완료

## 다음 단계

1. PlayMCP in KC 가이드 문서 확인 필요
2. GitHub 저장소에 코드 푸시
3. PlayMCP in KC 배포
4. MCP Endpoint URL 획득
5. PlayMCP에 임시 등록

## 로컬 테스트

배포 전 로컬에서 테스트:

```bash
# 빌드
npm run build

# 프로덕션 모드 실행
npm start

# 테스트
curl http://localhost:3000/health
curl http://localhost:3000/
```

## 참고

- ngrok: 로컬 테스트 전용
- PlayMCP in KC: 공모전 참가 필수
- Vercel/Railway: 공모전 참가 불가
