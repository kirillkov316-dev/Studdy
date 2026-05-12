import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import type { LucideIcon } from "lucide-react"

interface StatCardProps {
  title: string
  value: string | number
  description?: string
  icon: LucideIcon
  trend?: {
    value: number
    positive: boolean
  }
  className?: string
}

export function StatCard({
  title,
  value,
  description,
  icon: Icon,
  trend,
  className,
}: StatCardProps) {
  return (
    <Card className={cn(
      "relative overflow-hidden",
      "bg-card/50 backdrop-blur-md border-border/50",
      "transition-all duration-300 ease-out",
      "hover:scale-[1.02] hover:shadow-lg hover:shadow-primary/10 hover:border-primary/30",
      className
    )}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-foreground">{value}</div>
        {description && (
          <p className="text-xs text-muted-foreground mt-1">{description}</p>
        )}
        {trend && (
          <p
            className={cn(
              "text-xs mt-1 font-medium",
              trend.positive ? "text-primary" : "text-destructive"
            )}
          >
            {trend.positive ? "+" : "-"}{Math.abs(trend.value)}%{" "}
            <span className="text-muted-foreground font-normal">from last month</span>
          </p>
        )}
      </CardContent>
    </Card>
  )
}
