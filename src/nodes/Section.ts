import { DocNode } from "../interfaces/DocNode";
import { DocRenderer } from "../interfaces/DocRenderer";
import { RenderEventPublisher } from "../RenderEventPublisher";

// Composite: Section може містити інші елементи документа.
// Це може бути Paragraph, List або ще одна Section.
export class Section implements DocNode {
  constructor(
    private title: string,
    private renderer: DocRenderer,
    private children: DocNode[] = [],
    private level: number = 1
  ) {}

  // Додає дочірній елемент.
  public add(child: DocNode): void {
    this.children.push(child);
  }

  public render(): string {
    const startTime = Date.now();

    // Спочатку рендеримо заголовок секції.
    const header = this.renderer.renderHeader(this.level, this.title);

    // Потім рендеримо всіх дітей у заданому порядку.
    const content = this.children
      .map(child => child.render())
      .join("");

    const result = header + content;
    const renderTime = Date.now() - startTime;

    // Повідомляємо підписників, що Section завершила роботу.
    // Важливо: це відбувається ПІСЛЯ дітей, тому лог буде знизу вгору.
    RenderEventPublisher.notify({
      type: "Section",
      content: this.title,
      level: this.level,
      renderTime,
    });

    return result;
  }
}
