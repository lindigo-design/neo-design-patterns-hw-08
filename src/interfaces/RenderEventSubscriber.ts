import { RenderContext } from "./RenderContext";

// Інтерфейс для всіх підписників.
// Кожен підписник має метод update(), який викликається при події.
export interface RenderEventSubscriber {
  update(context: RenderContext): void;
} 