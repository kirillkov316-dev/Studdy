import { createClient } from "@/lib/supabase/server"
import { DashboardNav } from "@/components/dashboard-nav"
import { AnalyticsCharts } from "@/components/analytics-charts"
import { isGoalkeeper } from "@/lib/types"
import type { Player } from "@/lib/types"

export default async function AnalyticsPage() {
  const supabase = await createClient()

  const { data: allPlayers } = await supabase
    .from("players")
    .select("*")
    .order("goals_scored", { ascending: false })

  const players = (allPlayers ?? []) as Player[]
  const outfieldPlayers = players.filter(p => !isGoalkeeper(p.position))
  const goalkeepers = players.filter(p => isGoalkeeper(p.position))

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
          players={outfieldPlayers} 
          goalkeepers={goalkeepers} 
        />
      </main>
    </div>
  )
}
