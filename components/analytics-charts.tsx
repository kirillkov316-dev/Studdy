"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Bar,
  BarChart,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
} from "recharts"
import type { Player, Goalkeeper } from "@/lib/types"

interface AnalyticsChartsProps {
  players: Player[]
  goalkeepers: Goalkeeper[]
}

const COLORS = [
  "var(--color-chart-1)",
  "var(--color-chart-2)",
  "var(--color-chart-3)",
  "var(--color-chart-4)",
  "var(--color-chart-5)",
]

export function AnalyticsCharts({ players, goalkeepers }: AnalyticsChartsProps) {
  const hasPlayers = players.length > 0
  const hasGoalkeepers = goalkeepers.length > 0

  // Prepare data for goals per player chart
  const goalsData = players.slice(0, 10).map((p) => ({
    name: p.name.length > 12 ? p.name.slice(0, 12) + "..." : p.name,
    goals: p.goals_scored,
    matches: p.matches_played,
  }))

  // Prepare data for clean sheets chart
  const cleanSheetsData = goalkeepers.slice(0, 10).map((g) => ({
    name: g.name.length > 12 ? g.name.slice(0, 12) + "..." : g.name,
    cleanSheets: g.clean_sheets,
    conceded: g.goals_conceded,
    matches: g.matches_played,
  }))

  // Prepare data for goals per match efficiency
  const efficiencyData = players
    .filter((p) => p.matches_played > 0)
    .map((p) => ({
      name: p.name.length > 12 ? p.name.slice(0, 12) + "..." : p.name,
      efficiency: Number((p.goals_scored / p.matches_played).toFixed(2)),
    }))
    .sort((a, b) => b.efficiency - a.efficiency)
    .slice(0, 10)

  // Prepare data for goalkeeper performance pie chart
  const totalCleanSheets = goalkeepers.reduce((sum, g) => sum + g.clean_sheets, 0)
  const totalConceded = goalkeepers.reduce((sum, g) => sum + g.goals_conceded, 0)
  const goalkeeperPieData = [
    { name: "Clean Sheets", value: totalCleanSheets },
    { name: "Goals Conceded", value: totalConceded },
  ]

  // Top performers leaderboard data
  const topScorers = [...players]
    .sort((a, b) => b.goals_scored - a.goals_scored)
    .slice(0, 5)

  const topKeepers = [...goalkeepers]
    .sort((a, b) => b.clean_sheets - a.clean_sheets)
    .slice(0, 5)

  if (!hasPlayers && !hasGoalkeepers) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-16">
          <p className="text-muted-foreground text-center">
            No data available yet. Add players and goalkeepers to see analytics.
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="grid gap-6">
      {/* Goals per Player Bar Chart */}
      {hasPlayers && (
        <Card>
          <CardHeader>
            <CardTitle className="text-foreground">Goals per Player</CardTitle>
            <CardDescription>Top scorers in the squad</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={goalsData} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis
                    dataKey="name"
                    tick={{ fill: "var(--color-muted-foreground)", fontSize: 12 }}
                    angle={-45}
                    textAnchor="end"
                    height={80}
                  />
                  <YAxis tick={{ fill: "var(--color-muted-foreground)", fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--color-card)",
                      border: "1px solid var(--color-border)",
                      borderRadius: "var(--radius)",
                      color: "var(--color-foreground)",
                    }}
                  />
                  <Bar dataKey="goals" fill="var(--color-chart-1)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        {/* Goal Efficiency Line Chart */}
        {hasPlayers && efficiencyData.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="text-foreground">Goals per Match</CardTitle>
              <CardDescription>Player scoring efficiency</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={efficiencyData} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                    <XAxis
                      dataKey="name"
                      tick={{ fill: "var(--color-muted-foreground)", fontSize: 10 }}
                      angle={-45}
                      textAnchor="end"
                      height={80}
                    />
                    <YAxis tick={{ fill: "var(--color-muted-foreground)", fontSize: 12 }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "var(--color-card)",
                        border: "1px solid var(--color-border)",
                        borderRadius: "var(--radius)",
                        color: "var(--color-foreground)",
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="efficiency"
                      stroke="var(--color-chart-2)"
                      strokeWidth={2}
                      dot={{ fill: "var(--color-chart-2)", strokeWidth: 2 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Goalkeeper Performance Pie Chart */}
        {hasGoalkeepers && (totalCleanSheets > 0 || totalConceded > 0) && (
          <Card>
            <CardHeader>
              <CardTitle className="text-foreground">Goalkeeper Performance</CardTitle>
              <CardDescription>Clean sheets vs goals conceded</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={goalkeeperPieData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {goalkeeperPieData.map((_, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "var(--color-card)",
                        border: "1px solid var(--color-border)",
                        borderRadius: "var(--radius)",
                        color: "var(--color-foreground)",
                      }}
                    />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Clean Sheets Bar Chart */}
      {hasGoalkeepers && (
        <Card>
          <CardHeader>
            <CardTitle className="text-foreground">Clean Sheets Comparison</CardTitle>
            <CardDescription>Goalkeeper clean sheet records</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={cleanSheetsData} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis
                    dataKey="name"
                    tick={{ fill: "var(--color-muted-foreground)", fontSize: 12 }}
                    angle={-45}
                    textAnchor="end"
                    height={80}
                  />
                  <YAxis tick={{ fill: "var(--color-muted-foreground)", fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--color-card)",
                      border: "1px solid var(--color-border)",
                      borderRadius: "var(--radius)",
                      color: "var(--color-foreground)",
                    }}
                  />
                  <Legend />
                  <Bar dataKey="cleanSheets" name="Clean Sheets" fill="var(--color-chart-1)" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="conceded" name="Goals Conceded" fill="var(--color-chart-4)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Leaderboards */}
      <div className="grid gap-6 md:grid-cols-2">
        {hasPlayers && (
          <Card>
            <CardHeader>
              <CardTitle className="text-foreground">Top Scorers Leaderboard</CardTitle>
              <CardDescription>Leading goal scorers</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topScorers.map((player, index) => (
                  <div
                    key={player.id}
                    className="flex items-center justify-between p-3 rounded-lg bg-secondary/50"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="flex h-8 w-8 items-center justify-center rounded-full font-bold text-sm"
                        style={{
                          backgroundColor: index < 3 ? COLORS[index] : "var(--color-muted)",
                          color: index < 3 ? "white" : "var(--color-muted-foreground)",
                        }}
                      >
                        {index + 1}
                      </div>
                      <span className="font-medium text-foreground">{player.name}</span>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-foreground">{player.goals_scored} goals</p>
                      <p className="text-xs text-muted-foreground">{player.matches_played} matches</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {hasGoalkeepers && (
          <Card>
            <CardHeader>
              <CardTitle className="text-foreground">Top Keepers Leaderboard</CardTitle>
              <CardDescription>Most clean sheets</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topKeepers.map((gk, index) => (
                  <div
                    key={gk.id}
                    className="flex items-center justify-between p-3 rounded-lg bg-secondary/50"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="flex h-8 w-8 items-center justify-center rounded-full font-bold text-sm"
                        style={{
                          backgroundColor: index < 3 ? COLORS[index] : "var(--color-muted)",
                          color: index < 3 ? "white" : "var(--color-muted-foreground)",
                        }}
                      >
                        {index + 1}
                      </div>
                      <span className="font-medium text-foreground">{gk.name}</span>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-foreground">{gk.clean_sheets} clean sheets</p>
                      <p className="text-xs text-muted-foreground">
                        {gk.matches_played > 0
                          ? ((gk.clean_sheets / gk.matches_played) * 100).toFixed(0)
                          : 0}% rate
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
