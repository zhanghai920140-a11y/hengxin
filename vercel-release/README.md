# Vercel 涓婄嚎鍖咃紙鍚櫥褰?+ 鏈嶅姟绔?API Key 浠ｇ悊锛?
## 1) 閮ㄧ讲姝ラ
1. 灏嗘湰鐩綍涓婁紶鍒?GitHub 浠撳簱
2. 鍦?Vercel 瀵煎叆璇ヤ粨搴?3. 鍦?Vercel 椤圭洰 `Settings -> Environment Variables` 涓厤缃互涓嬪彉閲忥細
   - `UPSTREAM_API_URL`
   - `UPSTREAM_API_KEY`
   - `VIEWER_USERNAME`
   - `VIEWER_PASSWORD`
   - `VIEWER_TOKEN_SECRET`
4. 閲嶆柊閮ㄧ讲锛圧edeploy锛?
## 2) 鐧诲綍璁块棶
- 鎵撳紑绔欑偣鍚庝細鍏堝嚭鐜扮櫥褰曟
- 杈撳叆 `VIEWER_USERNAME / VIEWER_PASSWORD` 鍚庡彲鏌ョ湅鏁版嵁
- 鍓嶇涓嶄細鏆撮湶鐪熷疄 `UPSTREAM_API_KEY`

## 3) 璇存槑
- 椤甸潰涓殑 API URL / API Key 杈撳叆妗嗗凡鏀逛负鍙锛岀粺涓€璧板悓婧?`/api/*`
- 宸蹭唬鐞嗘帴鍙ｏ細
  - `/api/account-config`
  - `/api/summary`
  - `/api/accounts`
  - `/api/positions`
  - `/api/trades`
- WebSocket `/ws` 涓嶈蛋 Vercel Serverless锛屾湰鍖呬緷璧栭〉闈㈢幇鏈夎疆璇㈠埛鏂版満鍒舵樉绀烘暟鎹?
## 4) 鐢熶骇寤鸿
- `UPSTREAM_API_URL` 寤鸿鏀逛负 `https` 鍦板潃
- 瀹氭湡杞崲 `UPSTREAM_API_KEY`
- 灏?`VIEWER_PASSWORD` 璁句负楂樺己搴﹀瘑鐮?