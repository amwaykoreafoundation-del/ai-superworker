/* 나도 AI 슈퍼워커 · 웹 배포 설정 (이 파일만 고치면 됩니다)
 * 주소를 넣고 저장한 뒤 다시 올리면 바로 적용돼요. 비워 두면 '미리보기 모드'로 동작해요.
 */
window.WELLY_CONFIG = {
  // ① 그림 서버(Cloudflare Worker) 주소. 예: "https://welly-image.이름.workers.dev"
  IMAGE_API: "https://welly-image.amwaykoreafoundation.workers.dev",
  // ② 결과 모으기(Apps Script 웹앱) 주소. 예: "https://script.google.com/macros/s/……/exec"
  SUBMIT_URL: "https://script.google.com/macros/s/AKfycbw897wT4oWTnL6oSOHob1qsYZjg9M7CFDxRqS1gbqQmDNCEGQFmgiilpBlhDqPx3ko/exec"
};
