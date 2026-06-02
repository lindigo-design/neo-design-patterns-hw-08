import { writeFileSync } from "fs";
import { RendererFactory, RendererType } from "./factories/RendererFactory";
import { Section } from "./nodes/Section";
import { Paragraph } from "./nodes/Paragraph";
import { List } from "./nodes/List";
import { RenderEventPublisher } from "./RenderEventPublisher";
import { RenderLoggerSubscriber } from "./subscribers/RenderLoggerSubscriber";
import { SummaryCollector } from "./subscribers/SummaryCollector";
import { PerformanceSubscriber } from "./subscribers/PerformanceSubscriber";

// Створює дерево документа.
// Структура однакова, а формат змінюється через renderer.
function createDocument(format: RendererType): string {
  const renderer = RendererFactory.create(format);

  const doc = new Section("Структурні патерни", renderer, [], 1);

  const patterns = new Section(
    "Основні патерни",
    renderer,
    [
      new Paragraph("Розглянемо два важливих структурних патерни.", renderer),

      new Section(
        "Composite",
        renderer,
        [
          new Paragraph(
            "Дозволяє створювати деревоподібні структури об'єктів.",
            renderer
          ),
          new List(
            ["Спрощує структуру", "Гнучкий код", "Легка підтримка"],
            renderer
          ),
        ],
        2
      ),

      new Section(
        "Bridge",
        renderer,
        [
          new Paragraph("Розділяє абстракцію та реалізацію.", renderer),
          new List(["Незалежні зміни", "Краща масштабованість"], renderer),
        ],
        2
      ),
    ],
    2
  );

  doc.add(patterns);

  return doc.render();
}

// Перевіряє формат. Якщо формат неправильний — використовує markdown.
function normalizeFormat(format: string): RendererType {
  const supportedFormats = RendererFactory.getSupportedFormats();

  if (supportedFormats.includes(format as RendererType)) {
    return format as RendererType;
  }

  return "markdown";
}

const format = normalizeFormat(process.argv[2] || "markdown");
const output = process.argv[3];

// Створюємо підписників.
const logger = new RenderLoggerSubscriber();
const summary = new SummaryCollector();
const performance = new PerformanceSubscriber();

// Підписуємо їх на події рендерингу.
RenderEventPublisher.subscribe(logger);
RenderEventPublisher.subscribe(summary);
RenderEventPublisher.subscribe(performance);

const content = createDocument(format);

const renderer = RendererFactory.create(format);
const result = renderer.wrapDocument(content);

if (output) {
  writeFileSync(output, result, "utf-8");
  console.log(`Document saved to ${output}`);
} else {
  console.log(result);
}

// Після завершення рендерингу показуємо зібрану статистику.
summary.printSummary();
performance.printTotalTime();
