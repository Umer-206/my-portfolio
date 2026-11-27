import type { Category } from "./projects.data";

export type Filter = Category | "All";

export const FILTERS: { id: Filter; label: string; icon: string }[] = [
  { id: "All", label: "All Work", icon: "grid_view" },
  { id: "AI", label: "AI & Agents", icon: "smart_toy" },
  { id: "Web", label: "Web Apps", icon: "language" },
  { id: "Desktop", label: "Desktop", icon: "desktop_windows" },
  { id: "ML", label: "Machine Learning", icon: "model_training" },
];

export const filterLabel = (id: Filter) => FILTERS.find((f) => f.id === id)!.label;
