# ngrok으로 PlayMCP 테스트 등록

## 1. ngrok 설치 및 설정

```bash
# Homebrew로 설치
brew install ngrok

# 계정 등록 후 authtoken 설정
# https://dashboard.ngrok.com/get-started/your-authtoken
ngrok config add-authtoken YOUR_AUTH_TOKEN
```

## 2. 로컬 서버 실행

```bash
# Catholic MCP 서버 시작 (포트 3000)
npm run dev
```

## 3. ngrok 터널 생성

```bash
# 다른 터미널에서
ngrok http 3000
```

출력 예시:
```
Forwarding  https://abcd-1234-5678.ngrok-free.app -> http://localhost:3000
```

## 4. PlayMCP 등록 정보

### 서버 URL
```
https://your-ngrok-url.ngrok-free.app/mcp
```

### Health Check
```
https://your-ngrok-url.ngrok-free.app/health
```

### 서비스 정보
```json
{
  "name": "catholic-mcp-server",
  "version": "1.0.0",
  "description": "Catholic content MCP server for PlayMCP",
  "tools": [
    {
      "name": "get-daily-gospel",
      "description": "Get Catholic daily gospel readings in Korean and English"
    },
    {
      "name": "get-catholic-prayer",
      "description": "Get Catholic prayers (Our Father, Hail Mary, etc.)"
    }
  ]
}
```

## 5. PlayMCP 개발자 콘솔에서 등록

1. **PlayMCP Developer Console** 접속
2. **새 MCP 서버 등록** 클릭
3. 입력 정보:
   - **서버 이름**: Catholic MCP Server
   - **MCP 엔드포인트**: `https://your-ngrok-url.ngrok-free.app/mcp`
   - **설명**: 가톨릭 묵상, 기도문, 복음 말씀 제공
   - **카테고리**: Religion / Spirituality
   - **도구 개수**: 2개

4. **등록 완료** 후 MCP ID 발급

## 6. KakaoTalk 연동 테스트

PlayMCP 콘솔에서 테스트:
1. 등록된 MCP 서버 선택
2. KakaoTalk 채널 연결
3. 도구 호출 테스트:
   ```
   get-daily-gospel
   get-catholic-prayer
   ```

## ⚠️ 주의사항

### ngrok 무료 플랜 제약
- URL이 세션마다 변경됨 (재시작 시 새 URL)
- 동시 연결 제한
- 8시간 세션 제한

### 프로덕션 배포 필요
ngrok은 **개발/테스트 전용**입니다. 
실제 서비스는 **Vercel/Railway/Render** 등에 배포 필요.

## 7. ngrok URL 고정 (Pro 플랜)

무료 플랜에서는 URL이 매번 바뀌므로, 프로덕션용으로는:

```bash
# Pro 플랜 - 고정 도메인
ngrok http 3000 --domain=catholic-mcp.ngrok.app
```

## 다음 단계

1. ✅ ngrok으로 로컬 테스트
2. ⬜ PlayMCP 개발자 콘솔 등록
3. ⬜ KakaoTalk 연동 테스트
4. ⬜ 실제 Catholic 데이터 API 연동
5. ⬜ Vercel/Railway 프로덕션 배포
