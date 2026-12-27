import type { ComponentType } from "react";
import type { Lang } from "@/i18n/config";
import type { VisualKey } from "@/content/projects";
import { AttendifyVisual } from "./AttendifyVisual";
import { CanVisual } from "./CanVisual";
import { GradiaVisual } from "./GradiaVisual";
import { LogitrackVisual } from "./LogitrackVisual";
import { DataPipelineVisual } from "./DataPipelineVisual";
import { ExtractionVisual } from "./ExtractionVisual";
import { OdooVisual } from "./OdooVisual";
import { RagVisual } from "./RagVisual";
import { VisualFrame } from "./VisualFrame";

const map: Record<VisualKey, ComponentType<{ lang: Lang }>> = {
  extraction: ExtractionVisual,
  dataPipeline: DataPipelineVisual,
  rag: RagVisual,
  can: CanVisual,
  attendify: AttendifyVisual,
  odoo: OdooVisual,
  logitrack: LogitrackVisual,
  gradia: GradiaVisual,
};

export function ProjectVisual({
  visual,
  label,
  caption,
  lang,
  zoom,
}: {
  visual: VisualKey;
  label: string;
  caption?: string;
  lang: Lang;
  zoom?: boolean;
}) {
  const V = map[visual];
  return (
    <VisualFrame label={label} caption={caption} zoom={zoom}>
      <V lang={lang} />
    </VisualFrame>
  );
}
