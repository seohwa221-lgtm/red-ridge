import { defineConfig } from 'vite';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

// public 폴더에 GLB/HDRI 파일이 있는지 확인해서 게임에 알려줍니다.
// (없는 파일을 요청해서 생기는 404 오류를 막습니다.)
function optionalAssets() {
  const id = 'virtual:optional-assets';
  const files = {
    fighter: resolve(import.meta.dirname, 'public/models/fighter.glb'),
    hdri: resolve(import.meta.dirname, 'public/hdri/sunset.hdr'),
  };
  return {
    name: 'optional-assets',
    resolveId: (s) => (s === id ? '\0' + id : null),
    load(s) {
      if (s !== '\0' + id) return null;
      return `export const hasFighter=${existsSync(files.fighter)};export const hasHdri=${existsSync(files.hdri)};`;
    },
    configureServer(server) {
      const refresh = (path) => {
        if (!Object.values(files).includes(resolve(path))) return;
        const mod = server.moduleGraph.getModuleById('\0' + id);
        if (mod) server.moduleGraph.invalidateModule(mod);
        server.ws.send({ type: 'full-reload' });
      };
      server.watcher.on('add', refresh).on('unlink', refresh);
    },
  };
}

export default defineConfig({
  base: './',                 // 어느 폴더에 올려도 동작
  plugins: [optionalAssets()],
  // GLB/HDRI를 나중에 넣어도 바로 읽을 수 있게 미리 준비합니다.
  optimizeDeps: { include: ['three', 'three/addons/loaders/GLTFLoader.js', 'three/addons/loaders/HDRLoader.js', 'three/addons/libs/meshopt_decoder.module.js', 'three/addons/utils/BufferGeometryUtils.js'] },
  server: { host: true },     // 같은 와이파이의 폰에서 접속 허용
  preview: { host: true },
  build: { chunkSizeWarningLimit: 900 },
});
