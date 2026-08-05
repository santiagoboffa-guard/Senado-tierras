import { countByVoto } from "@/data/senadores";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

const MAYORIA = 37;

export function TallyBar() {
  const { contra, indeciso, favor, total } = countByVoto();
  const markerLeft = `${(MAYORIA / total) * 100}%`;

  return (
    <Card className="rounded-xl border-2 border-border bg-white shadow-none ring-0">
      <CardHeader className="flex flex-row flex-wrap items-baseline justify-between gap-2 pb-0">
        <span className="label-tech text-muted-foreground">
          Estado del Senado · {total} bancas
        </span>
        <span className="label-tech text-indeciso">
          Mayoría: {MAYORIA}
        </span>
      </CardHeader>
      <CardContent>
        <div className="relative pt-9">
          <div
            className="pointer-events-none absolute top-6 bottom-0 z-[1] w-0.5 bg-foreground"
            style={{ left: markerLeft }}
            aria-hidden
          >
            <span className="absolute -top-7 left-1/2 -translate-x-1/2 font-display text-base font-extrabold leading-none whitespace-nowrap text-foreground sm:text-lg">
              {MAYORIA}
            </span>
          </div>
          <div
            className="flex h-9 overflow-hidden rounded-md border-2 border-border"
            role="img"
            aria-label={`${favor} a favor, ${indeciso} indecisos, ${contra} en contra`}
          >
            <div
              className="h-full bg-favor"
              style={{ width: `${(favor / total) * 100}%` }}
            />
            <div
              className="h-full bg-indeciso"
              style={{ width: `${(indeciso / total) * 100}%` }}
            />
            <div
              className="h-full bg-contra"
              style={{ width: `${(contra / total) * 100}%` }}
            />
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
          <LegendBlock color="bg-favor" label="A favor" count={favor} />
          <LegendBlock
            color="bg-indeciso"
            label="Indecisos"
            count={indeciso}
            dark
          />
          <LegendBlock color="bg-contra" label="En contra" count={contra} />
        </div>
      </CardContent>
    </Card>
  );
}

function LegendBlock({
  color,
  label,
  count,
  dark = false,
}: {
  color: string;
  label: string;
  count: number;
  dark?: boolean;
}) {
  return (
    <div
      className={`${color} flex flex-col gap-0.5 rounded-md px-3 py-2 ${dark ? "text-foreground" : "text-white"}`}
    >
      <span className="label-tech opacity-90">{label}</span>
      <span className="font-display text-xl font-extrabold leading-none">
        {count}
      </span>
    </div>
  );
}
