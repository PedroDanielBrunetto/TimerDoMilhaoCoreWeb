"use client";

import * as React from "react";
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const chartData = [
  { date: "2024-09", saida: 3200, entrada: 4000 },
  { date: "2024-10", saida: 2800, entrada: 4200 },
  { date: "2024-11", saida: 4000, entrada: 4500 },
  { date: "2024-12", saida: 3600, entrada: 4800 },
  { date: "2025-01", saida: 4500, entrada: 5000 },
  { date: "2025-02", saida: 3000, entrada: 3800 },
  { date: "2025-03", saida: 3800, entrada: 4100 },
  { date: "2025-04", saida: 500, entrada: 8000 },
  { date: "2025-05", saida: 4200, entrada: 4600 },
  { date: "2025-06", saida: 5400, entrada: 6000 },
  { date: "2025-07", saida: 6200, entrada: 6500 },
  { date: "2025-08", saida: 5200, entrada: 5800 },
  { date: "2025-09", saida: 1200, entrada: 6000 },
];

const chartConfig = {
  saida: {
    label: "Saída",
    color: "var(--chart-1)",
  },
  entrada: {
    label: "Entrada",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig;

export default function EntradaSaidaChart() {
  const [timeRange, setTimeRange] = React.useState("90d");

  const filteredData = chartData.filter((item) => {
    const date = new Date(item.date + "-01");
    const referenceDate = new Date(); // Data atual
    let monthsToSubtract = 3;
    if (timeRange === "180d") monthsToSubtract = 6;
    if (timeRange === "365d") monthsToSubtract = 12;

    const startDate = new Date(referenceDate);
    startDate.setMonth(startDate.getMonth() - monthsToSubtract);

    return date >= startDate;
  });

  const hasData = filteredData.length > 0;

  return (
    <Card className="pt-0">
      <CardHeader className="flex items-center gap-2 space-y-0 border-b py-5 sm:flex-row">
        <div className="grid flex-1 gap-1">
          <CardTitle>Gráfico - Entrada e Saída</CardTitle>
          <CardDescription>
            Visualize as entradas e saídas ao longo do tempo (mensal)
          </CardDescription>
        </div>
        <Select value={timeRange} onValueChange={setTimeRange}>
          <SelectTrigger
            className="hidden w-[160px] rounded-lg sm:ml-auto sm:flex"
            aria-label="Select a value"
          >
            <SelectValue placeholder="Últimos 3 meses" />
          </SelectTrigger>
          <SelectContent className="rounded-xl">
            <SelectItem value="90d">Últimos 3 meses</SelectItem>
            <SelectItem value="180d">Últimos 6 meses</SelectItem>
            <SelectItem value="365d">Últimos 12 meses</SelectItem>
          </SelectContent>
        </Select>
      </CardHeader>

      <CardContent className="px-2 pt-4 sm:px-6 sm:pt-6">
        <ChartContainer
          config={chartConfig}
          className="relative aspect-auto h-[250px] w-full"
        >
          {hasData ? (
            <AreaChart data={filteredData}>
              <defs>
                <linearGradient id="fillSaida" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="5%"
                    stopColor="var(--color-saida)"
                    stopOpacity={0.8}
                  />
                  <stop
                    offset="95%"
                    stopColor="var(--color-saida)"
                    stopOpacity={0.1}
                  />
                </linearGradient>
                <linearGradient id="fillEntrada" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="5%"
                    stopColor="var(--color-entrada)"
                    stopOpacity={0.8}
                  />
                  <stop
                    offset="95%"
                    stopColor="var(--color-entrada)"
                    stopOpacity={0.1}
                  />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="date"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                interval={0}
                padding={{ left: 24, right: 24 }}
                tick={({ x, y, payload }) => {
                  const [year, month] = payload.value.split("-");
                  const fullLabel = new Date(Number(year), Number(month) - 1).toLocaleDateString(
                    "pt-BR",
                    { month: "short", year: "2-digit" }
                  );
                  const shortLabel = new Date(Number(year), Number(month) - 1).toLocaleDateString(
                    "pt-BR",
                    { month: "short" }
                  );

                  return (
                    <text
                      x={x}
                      y={y + 16}
                      textAnchor="middle"
                      className="text-xs fill-current text-muted-foreground"
                    >
                      <tspan className="hidden md:inline">{fullLabel}</tspan>
                      <tspan className="inline md:hidden">{shortLabel}</tspan>
                    </text>
                  );
                }}
              />
              <ChartTooltip
                cursor={false}
                content={
                  <ChartTooltipContent
                    labelFormatter={(value) => {
                      const [year, month] = value.split("-");
                      return new Date(
                        Number(year),
                        Number(month) - 1
                      ).toLocaleDateString("pt-BR", {
                        month: "long",
                        year: "numeric",
                      });
                    }}
                    indicator="dot"
                  />
                }
              />
              <Area
                dataKey="entrada"
                type="natural"
                fill="url(#fillEntrada)"
                stroke="var(--color-entrada)"
                stackId="a"
              />
              <Area
                dataKey="saida"
                type="natural"
                fill="url(#fillSaida)"
                stroke="var(--color-saida)"
                stackId="a"
              />
              <ChartLegend content={<ChartLegendContent />} />
            </AreaChart>
          ) : (
            <div className="flex h-full items-center justify-center text-center text-sm text-muted-foreground">
              Não foi possível gerar o gráfico
            </div>
          )}
        </ChartContainer>

        {!hasData && (
          <p className="mt-4 text-center text-xs text-muted-foreground">
            Verifique se há dados preenchidos para o período selecionado.
          </p>
        )}
      </CardContent>
    </Card>
  );
}
