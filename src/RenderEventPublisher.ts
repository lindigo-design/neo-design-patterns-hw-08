import { RenderContext } from "./interfaces/RenderContext";
import { RenderEventSubscriber } from "./interfaces/RenderEventSubscriber";

// Центральний "дзвоник" системи.
// Він зберігає підписників і повідомляє їх про події.
export class RenderEventPublisher {
  private static subscribers: RenderEventSubscriber[] = [];

  // Додає нового підписника.
  public static subscribe(subscriber: RenderEventSubscriber): void {
    if (!RenderEventPublisher.subscribers.includes(subscriber)) {
      RenderEventPublisher.subscribers.push(subscriber);
    }
  }

  // Видаляє підписника.
  public static unsubscribe(subscriber: RenderEventSubscriber): void {
    RenderEventPublisher.subscribers =
      RenderEventPublisher.subscribers.filter(
        currentSubscriber => currentSubscriber !== subscriber
      );
  }

  // Повідомляє всіх підписників про подію.
  public static notify(context: RenderContext): void {
    for (const subscriber of RenderEventPublisher.subscribers) {
      subscriber.update(context);
    }
  }
}
