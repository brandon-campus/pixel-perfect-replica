import { useState } from "react";
import { occupancyLabels } from "@/data/places";
import { cn } from "@/lib/utils";

export function OccupancyChart({ values, compact = false }: { values: number[]; compact?: boolean }) {
  const [selected, setSelected] = useState(2);
  return (
    <div>
      <div className={cn("occupancy-chart", compact && "occupancy-chart-compact")} role="img" aria-label="Ocupación estimada por franja horaria">
        {values.map((value, index) => (
          <button key={occupancyLabels[index]} type="button" onClick={() => setSelected(index)} className="occupancy-column" aria-label={`${occupancyLabels[index]} horas: ${value}% ocupado`}>
            <span className="occupancy-value">{selected === index ? `${value}%` : ""}</span>
            <span className="occupancy-track"><span className={cn("occupancy-bar", selected === index && "occupancy-bar-active")} style={{ height: `${value}%` }} /></span>
            <span className="occupancy-label">{occupancyLabels[index]}</span>
          </button>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground"><span>Menos gente</span><span className="font-semibold text-foreground">{occupancyLabels[selected]} h · {values[selected]}% ocupado</span><span>Más gente</span></div>
    </div>
  );
}
