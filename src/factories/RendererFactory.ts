import { DocRenderer } from "../interfaces/DocRenderer";
import { HTMLRenderer } from "../renderers/HTMLRenderer";
import { MarkdownRenderer } from "../renderers/MarkdownRenderer";
import { PlainTextRenderer } from "../renderers/PlainTextRenderer";

export type RendererType = "html" | "markdown" | "plain";

export class RendererFactory {
  // Створює потрібний renderer залежно від формату
  public static create(type: string): DocRenderer {
    switch (type) {
      case "html":
        return new HTMLRenderer();

      case "plain":
        return new PlainTextRenderer();

      case "markdown":
        return new MarkdownRenderer();

      default:
        return new MarkdownRenderer();
    }
  }

  // Повертає список форматів, які підтримує програма
  public static getSupportedFormats(): RendererType[] {
    return ["html", "markdown", "plain"];
  }
}
