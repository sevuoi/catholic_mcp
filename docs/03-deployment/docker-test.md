# Docker 로컬 테스트

PlayMCP in KC 배포 전 Docker 이미지를 로컬에서 테스트합니다.

## 빌드 및 실행

```bash
# 1. Docker 이미지 빌드
docker build -t catholic-mcp:latest .

# 2. 컨테이너 실행
docker run -p 3000:3000 catholic-mcp:latest

# 3. 테스트 (다른 터미널)
curl http://localhost:3000/health
curl http://localhost:3000/
```

## 예상 출력

### Health Check
```json
{
  "status": "ok",
  "service": "catholic-mcp-server"
}
```

### Root Endpoint
```json
{
  "name": "catholic-mcp-server",
  "version": "1.0.0",
  "description": "Catholic content MCP server for PlayMCP",
  "tools": 2,
  "endpoints": {
    "health": "/health",
    "mcp": "/mcp"
  }
}
```

## 문제 해결

### 빌드 실패
```bash
# 로그 확인
docker build -t catholic-mcp:latest . --progress=plain

# 캐시 없이 빌드
docker build -t catholic-mcp:latest . --no-cache
```

### 실행 실패
```bash
# 컨테이너 로그 확인
docker logs <container-id>

# 포트 충돌 시 다른 포트 사용
docker run -p 3001:3000 catholic-mcp:latest
```

## PlayMCP in KC 배포

로컬 테스트 성공 후:
1. Docker 이미지를 레지스트리에 푸시 (PlayMCP in KC 가이드 참고)
2. PlayMCP in KC에서 이미지 URL로 배포
