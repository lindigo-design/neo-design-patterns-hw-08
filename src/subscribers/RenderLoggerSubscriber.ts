import { RenderContext } from "../interfaces/RenderContext";
import { RenderEventSubscriber } from "../interfaces/RenderEventSubscriber";

// Підписник-логер.
// Він просто пише в консоль, який елемент був відрендерений.
export class RenderLoggerSubscriber implements RenderEventSubscriber {
  public update(context: RenderContext): void {
    if (context.type === "Paragraph") {
      console.log(
        `[Log] Rendered Paragraph (${context.content.length} chars)`
      );
      return;
    }

    if (context.type === "List") {
      console.log(
        `[Log] Rendered List (${context.items?.length ?? 0} items)`
      );
      return;
    }

    if (context.type === "Section") {
      console.log(
        `[Log] Rendered Section ("${context.content}", level ${context.level})`
      );
    }
  }
}
