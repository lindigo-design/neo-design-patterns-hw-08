import { RenderContext } from "../interfaces/RenderContext";
import { RenderEventSubscriber } from "../interfaces/RenderEventSubscriber";

// Підписник-продуктивність.
// Він збирає час рендерингу кожного елемента.
export class PerformanceSubscriber implements RenderEventSubscriber {
  private totalRenderTime = 0;

  public update(context: RenderContext): void {
    this.totalRenderTime += context.renderTime ?? 0;
  }

  // Викликаємо вручну в кінці, щоб показати загальний час.
  public printTotalTime(): void {
    console.log(
      `[Performance] Total render time: ${this.totalRenderTime}ms`
    );
  }
}
