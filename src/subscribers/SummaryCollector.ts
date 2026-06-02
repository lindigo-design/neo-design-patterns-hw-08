import { RenderContext } from "../interfaces/RenderContext";
import { RenderEventSubscriber } from "../interfaces/RenderEventSubscriber";

// Підписник-статистика.
// Він рахує, скільки було Section, Paragraph і List.
export class SummaryCollector implements RenderEventSubscriber {
  private sections = 0;
  private paragraphs = 0;
  private lists = 0;

  public update(context: RenderContext): void {
    switch (context.type) {
      case "Section":
        this.sections += 1;
        break;

      case "Paragraph":
        this.paragraphs += 1;
        break;

      case "List":
        this.lists += 1;
        break;
    }
  }

  // Викликаємо вручну в кінці, коли документ вже готовий.
  public printSummary(): void {
    console.log(
      `[Summary] Rendered ${this.sections} sections, ${this.paragraphs} paragraphs, ${this.lists} lists`
    );
  }
}