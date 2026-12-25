# 1분응모 Web 배포 패키지

포함 파일:
- `index.html` — 최신 `1분응모` 정적 빌드 (경유 링크 0건, 체크·가계부·1원 단위·건별 삭제·시간/정답 배지·가격 숨김 적용)
- `rec_0.jpg ~ rec_4.jpg` — 기본 폴백용 쿠팡 추천 상품 이미지
- `functions/go/[token].js` — Cloudflare Pages Functions 일회용 링크 이동(`/go/{token}`) 템플릿

## 실제 광고·봇 차단 켜는 방법 (5분)
1. **구글 애드센스**
   - `index.html` 상단 `<script>` 주석 해제
   - `ca-pub-XXXXXXXXXXXXXXXX` 및 `data-ad-slot`을 본인 발급 코드로 교체
2. **쿠팡 파트너스 다이나믹 배너**
   - 쿠팡 파트너스 콘솔에서 다이나믹 배너 ID 발급
   - `ONEMIN_CONFIG.COUPANG_DYNAMIC_ID` 교체 + 발급받은 iframe/script 태그를 `.web-ad-slot` 안에 삽입
3. **봇·크롤링 원천 차단 (Cloudflare Turnstile)**
   - `ONEMIN_CONFIG.TURNSTILE_SITE_KEY` 교체 및 Turnstile 스크립트 주석 해제
   - `functions/go/[token].js`와 KV 바인딩(`LINK_MAP`) 연결 시 HTML에 원본 URL 노출 0건
