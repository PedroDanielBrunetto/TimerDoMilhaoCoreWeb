import { Card as ShadCard, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  icon: LucideIcon;
  variationIcon: LucideIcon;
  variationText: string;
  variationColor?: string;
}

export default function Card({
  title,
  value,
  icon: Icon,
  variationIcon: VariationIcon,
  variationText,
  variationColor = "text-primary",
}: StatCardProps) {
  return (
    <ShadCard className="border-border bg-card">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-card-foreground">
          {title}
        </CardTitle>
        <Icon className="h-4 w-4 text-primary" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-card-foreground">{value}</div>
        <div className="flex items-center text-xs text-muted-foreground">
          <VariationIcon className={`mr-1 h-3 w-3 ${variationColor}`} />
          {variationText}
        </div>
      </CardContent>
    </ShadCard>
  );
}
