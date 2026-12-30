# 붉은 능선 — 3D 공중전

## 실행
1. https://nodejs.org 에서 **LTS** 버전을 설치합니다(처음 한 번).
2. 이 폴더에서 터미널을 열고 차례로 입력합니다.
   - `npm.cmd install` (처음 한 번)
   - `npm.cmd run dev`
3. PC 브라우저에서 `http://localhost:5173` 을 엽니다.
4. 폰은 PC와 같은 와이파이에 연결하고, 터미널에 나온 `Network:` 주소를 폰 브라우저에 입력합니다.
   집 와이파이라면 먼저 Windows 설정 → 네트워크 및 인터넷 → Wi-Fi → 연결된 와이파이 속성에서 **개인 네트워크**로 바꾸고,
   방화벽 창이 뜨면 **개인 네트워크**를 허용하세요. '공용'으로 되어 있으면 폰 접속이 막힐 수 있습니다.

## 인터넷에 올리기
`npm.cmd run build` 를 실행하면 `dist` 폴더가 생깁니다. 그 안의 파일을 정적 웹 호스팅에 올리면 됩니다.
(`dist/index.html`을 더블클릭하면 열리지 않습니다. `npm.cmd run preview` 로 확인하세요.)

## 전투기 모델 바꾸기 (GLB)
`public/models/fighter.glb` 이름으로 넣으면 자동으로 사용합니다.
- 크기·방향·불꽃 위치: `src/config.js`의 `model`. 뒤로 날면 `rotation: [0, 0, 0]`으로 바꾸세요.
- Draco 압축 GLB는 읽지 못합니다. 폰에서는 삼각형 5만 개, 10MB 이하를 권합니다.

## 하늘 바꾸기 (HDRI)
`public/hdri/sunset.hdr` 이름으로 넣으면 자동으로 사용합니다. 가로로 긴 파노라마(2:1) `.hdr`, 2K 크기를 권합니다.
사진 속 태양 위치를 찾아 햇빛 방향도 맞춥니다.

파일을 넣거나 바꾼 뒤 배포하려면 `npm.cmd run build`를 다시 실행하세요. 받은 파일의 사용 허가(라이선스)도 확인하세요.

## 파일 안내
| 파일 (src) | 역할 |
|---|---|
| config.js | 속도·체력·연사 간격 등 모든 수치 |
| flight.js / camera.js / controls.js | 비행 / 카메라 / 조작 |
| enemies.js / weapons.js / game.js | 적기 / 무기 / 점수·충돌 규칙 |
| terrain.js / sky.js / clouds.js / atmosphere.js | 지형 / 하늘 / 구름 / 안개색 |
| aircraft.js | 전투기 모델 |
| effects.js / postfx.js | 입자·속도선 / 빛 번짐·모션 블러 |
| quality.js | 자동 화질 |
| ui.js, style.css | 화면 표시 |

주소 뒤에 `?debug`를 붙이면 fps가 보이고, `?quality=0`~`5`로 화질을 고정할 수 있습니다.
자동 점검: 게임을 켜 둔 채 `npm.cmd run check` (Chrome 필요)
