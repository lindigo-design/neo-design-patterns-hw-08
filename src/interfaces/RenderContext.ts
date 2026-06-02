// Описує інформацію про подію рендерингу.
// Це "листочок з деталями", який отримують усі підписники.
export interface RenderContext {
  type: "Section" | "Paragraph" | "List";
  content: string;
  level?: number;
  items?: string[];
  renderTime?: number;
} 