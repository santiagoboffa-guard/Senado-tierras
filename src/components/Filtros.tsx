"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

type Props = {
  filterOn: boolean;
  onToggleFilter: (next: boolean) => void;
  provincias: string[];
  provincia: string;
  onProvinciaChange: (value: string) => void;
};

export function Filtros({
  filterOn,
  onToggleFilter,
  provincias,
  provincia,
  onProvinciaChange,
}: Props) {
  return (
    <div className="flex flex-col items-stretch gap-4 rounded-xl border-2 border-border bg-white p-4">
      <p className="label-tech text-muted-foreground">Filtros</p>
      <div className="flex min-h-11 items-center gap-3">
        <Switch
          id="filtro-voto"
          checked={filterOn}
          onCheckedChange={onToggleFilter}
          aria-label="Mostrar solo a favor e indecisos"
          className="data-checked:bg-azul"
        />
        <Label
          htmlFor="filtro-voto"
          className="text-sm leading-snug font-normal text-muted-foreground"
        >
          Mostrar solo <span className="font-semibold text-foreground">a favor</span> e{" "}
          <span className="font-semibold text-foreground">indecisos</span>
        </Label>
      </div>

      <Select
        value={provincia || "todas"}
        onValueChange={(value) =>
          onProvinciaChange(!value || value === "todas" ? "" : String(value))
        }
      >
        <SelectTrigger
          aria-label="Filtrar por provincia"
          className="h-12 w-full touch-manipulation border-2 bg-white text-base"
        >
          <SelectValue placeholder="Todas las provincias" />
        </SelectTrigger>
        <SelectContent alignItemWithTrigger={false} align="end">
          <SelectItem value="todas">Todas las provincias</SelectItem>
          {provincias.map((p) => (
            <SelectItem key={p} value={p}>
              {p}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
