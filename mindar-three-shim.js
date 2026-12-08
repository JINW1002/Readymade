// MindAR 1.2.5는 예전 three.js의 sRGBEncoding을 불러오는데, three.js r162부터 이 이름이 없어졌다.
// MindAR에게만 이 파일을 "three"로 연결해서, 같은 three.js(0.169)를 그대로 쓰면서 빠진 이름만 채워 준다.
export * from 'https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.module.js';
export const sRGBEncoding = 3001;
export const LinearEncoding = 3000;
