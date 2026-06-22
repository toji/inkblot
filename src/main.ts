import { WebGPURenderer } from "./webgpu-renderer.ts";

class WebGPUDemo extends WebGPURenderer {
  async onInit() {

  }

  onResize(width: number, height: number) {
    this.canvas.width = width;
    this.canvas.height = height;
  }

  onFrame(timestamp: number, delta: number) {
    const colorTexture = this.context.getCurrentTexture();

    const commandEncoder = this.device.createCommandEncoder();
    const renderPass = commandEncoder.beginRenderPass({
      colorAttachments: [{
        view: colorTexture,
        loadOp: 'clear',
        clearValue: [0, Math.sin(timestamp / 1000), 1, 1],
        storeOp: 'store',
      }],
    });
    renderPass.end();
    this.device.queue.submit([commandEncoder.finish()]);
  }
}

(function main() {
  const canvas = document.querySelector("canvas") as HTMLCanvasElement;
  const renderer = new WebGPUDemo({ canvas });
})();
