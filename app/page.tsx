import { createClient } from "@/lib/supabase/server"
import { DashboardNav } from "@/components/dashboard-nav"
import { HeroBanner } from "@/components/hero-banner"
import { StatCard } from "@/components/stat-card"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Shield, Target, Trophy } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import type { Player } from "@/lib/types"
import { isGoalkeeper } from "@/lib/types"

export default async function OverviewPage() {
  const supabase = await createClient()

  const { data: players } = await supabase
    .from("players")
    .select("*")
    .order("created_at", { ascending: false })

  const allPlayers = (players ?? []) as Player[]
  const outfieldPlayers = allPlayers.filter(p => !isGoalkeeper(p.position))
  const goalkeepers = allPlayers.filter(p => isGoalkeeper(p.position))

  const totalPlayers = outfieldPlayers.length
  const totalGoalkeepers = goalkeepers.length
  const totalGoals = outfieldPlayers.reduce((sum, p) => sum + p.goals_scored, 0)
  const totalCleanSheets = goalkeepers.reduce((sum, g) => sum + g.clean_sheets, 0)
  
  const topScorer = outfieldPlayers.length
    ? outfieldPlayers.reduce((max, p) => (p.goals_scored > max.goals_scored ? p : max), outfieldPlayers[0])
    : null

  const topKeeper = goalkeepers.length
    ? goalkeepers.reduce((max, g) => (g.clean_sheets > max.clean_sheets ? g : max), goalkeepers[0])
    : null

  return (
    <div className="min-h-screen bg-background">
      <DashboardNav />
      <HeroBanner />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Таблица успехов</h1>
          <p className="text-muted-foreground mt-1">
            Статистика лучших кабанчиков OMC
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
          <StatCard
            title="Outfield Players"
            value={totalPlayers}
            description="Forwards, midfielders, defenders"
            icon={Users}
          />
          <StatCard
            title="Goalkeepers"
            value={totalGoalkeepers}
            description="Goalkeepers in squad"
            icon={Shield}
          />
          <StatCard
            title="Total Goals"
            value={totalGoals}
            description="Goals scored this season"
            icon={Target}
          />
          <StatCard
            title="Clean Sheets"
            value={totalCleanSheets}
            description="Clean sheets this season"
            icon={Trophy}
          />
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-foreground">Top Scorer</CardTitle>
              <CardDescription>Highest goal scorer in the squad</CardDescription>
            </CardHeader>
            <CardContent>
              {topScorer ? (
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-2xl font-bold text-foreground">{topScorer.name}</p>
                      <Badge variant="secondary">{topScorer.position}</Badge>
                    </div>
                    <p className="text-muted-foreground">
                      {topScorer.goals_scored} goals in {topScorer.matches_played} matches
                    </p>
                  </div>
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <Target className="h-8 w-8 text-primary" />
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center py-4">
                  <p className="text-muted-foreground mb-4">No players added yet</p>
                  <Link href="/players">
                    <Button>Add Players</Button>
                  </Link>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-foreground">Top Goalkeeper</CardTitle>
              <CardDescription>Most clean sheets in the squad</CardDescription>
            </CardHeader>
            <CardContent>
              {topKeeper ? (
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-2xl font-bold text-foreground">{topKeeper.name}</p>
                      <Badge variant="secondary">{topKeeper.position}</Badge>
                    </div>
                    <p className="text-muted-foreground">
                      {topKeeper.clean_sheets} clean sheets in {topKeeper.matches_played} matches
                    </p>
                  </div>
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/10">
                    <Shield className="h-8 w-8 text-accent" />
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center py-4">
                  <p className="text-muted-foreground mb-4">No goalkeepers added yet</p>
                  <Link href="/players">
                    <Button>Add Goalkeeper</Button>
                  </Link>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
