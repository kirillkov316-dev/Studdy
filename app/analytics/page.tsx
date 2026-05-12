import { createClient } from "@/lib/supabase/server"
import { DashboardNav } from "@/components/dashboard-nav"
import { AnalyticsCharts } from "@/components/analytics-charts"

export default async function AnalyticsPage() {
  const supabase = await createClient()

  const [{ data: players }, { data: goalkeepers }] = await Promise.all([
    supabase.from("players").select("*").order("goals_scored", { ascending: false }),
    supabase.from("goalkeepers").select("*").order("clean_sheets", { ascending: false }),
  ])

  return (
    <div className="min-h-screen bg-background">
      <DashboardNav />
      <main className="container py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Analytics</h1>
          <p className="text-muted-foreground mt-1">
            Visual insights into your team&apos;s performance
          </p>
        </div>

        <AnalyticsCharts 
          players={players ?? []} 
          goalkeepers={goalkeepers ?? []} 
        />
      </main>
    </div>
  )
}
