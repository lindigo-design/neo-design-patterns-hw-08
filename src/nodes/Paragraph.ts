import { DocNode } from "../interfaces/DocNode";
import { DocRenderer } from "../interfaces/DocRenderer";
import { RenderEventPublisher } from "../RenderEventPublisher";

// Простий елемент документа: параграф.
export class Paragraph implements DocNode {
  constructor(
    private text: string,
    private renderer: DocRenderer
  ) {}

  public render(): string {
    const startTime = Date.now();

    // Рендеримо параграф через поточний renderer.
    const result = this.renderer.renderParagraph(this.text);

    const renderTime = Date.now() - startTime;

    // Повідомляємо підписників, що Paragraph завершив роботу.
    RenderEventPublisher.notify({
      type: "Paragraph",
      content: this.text,
      renderTime,
    });

    return result;
  }
}
