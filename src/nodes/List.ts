import { DocNode } from "../interfaces/DocNode";
import { DocRenderer } from "../interfaces/DocRenderer";
import { RenderEventPublisher } from "../RenderEventPublisher";

// Простий елемент документа: список.
export class List implements DocNode {
  constructor(
    private items: string[],
    private renderer: DocRenderer
  ) {}

  public render(): string {
    const startTime = Date.now();

    // Рендеримо список через поточний renderer.
    const result = this.renderer.renderList(this.items);

    const renderTime = Date.now() - startTime;

    // Повідомляємо підписників, що List завершив роботу.
    RenderEventPublisher.notify({
      type: "List",
      content: this.items.join(", "),
      items: this.items,
      renderTime,
    });

    return result;
  }
}
