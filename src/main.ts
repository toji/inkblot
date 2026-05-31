import { WebGPURenderer } from './gpu-renderer.ts';

(function main() {
    const canvas = document.querySelector('canvas') as HTMLCanvasElement;
    const renderer = new WebGPURenderer(canvas);
})();