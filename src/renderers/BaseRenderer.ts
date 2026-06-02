import { DocRenderer } from "../interfaces/DocRenderer";

// Базовий клас для всіх рендерів.
// Він задає спільну структуру і допоміжні методи.
export abstract class BaseRenderer implements DocRenderer {
  // Кожен конкретний renderer сам вирішує, як виглядає заголовок
  public abstract renderHeader(level: number, text: string): string;

  // Кожен concrete renderer сам вирішує, як виглядає параграф
  public abstract renderParagraph(text: string): string;

  // Кожен concrete renderer сам вирішує, як виглядає список
  public abstract renderList(items: string[]): string;

  // За замовчуванням документ не обгортається.
  // HTMLRenderer перевизначить цей метод.
  public wrapDocument(content: string): string {
    return content;
  }

  // Захищає HTML від спеціальних символів.
  // Наприклад: ' перетворюється на &#039;
  protected escape(text: string): string {
    return text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }
}