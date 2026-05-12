"use client"

import { useState, useEffect, useCallback } from "react"
import { createClient } from "@/lib/supabase/client"
import { DashboardNav } from "@/components/dashboard-nav"
import { PlayersTable } from "@/components/players-table"
import { PlayerForm } from "@/components/player-form"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import type { Player, PlayerFormData } from "@/lib/types"

export default function PlayersPage() {
  const [players, setPlayers] = useState<Player[]>([])
  const [loading, setLoading] = useState(true)
  const [showAddForm, setShowAddForm] = useState(false)
  const supabase = createClient()

  const fetchPlayers = useCallback(async () => {
    const { data } = await supabase
      .from("players")
      .select("*")
      .neq("position", "Goalkeeper")
      .order("goals_scored", { ascending: false })
    setPlayers(data ?? [])
    setLoading(false)
  }, [supabase])

  useEffect(() => {
    fetchPlayers()
  }, [fetchPlayers])

  const handleAdd = async (data: PlayerFormData) => {
    await supabase.from("players").insert(data)
    fetchPlayers()
  }

  const handleUpdate = async (id: string, data: PlayerFormData) => {
    await supabase.from("players").update(data).eq("id", id)
    fetchPlayers()
  }

  const handleDelete = async (id: string) => {
    await supabase.from("players").delete().eq("id", id)
    fetchPlayers()
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardNav />
      <main className="container py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Players</h1>
            <p className="text-muted-foreground mt-1">
              Manage your outfield players and track their statistics
            </p>
          </div>
          <Button onClick={() => setShowAddForm(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Add Player
          </Button>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          </div>
        ) : (
          <PlayersTable
            players={players}
            onUpdate={handleUpdate}
            onDelete={handleDelete}
          />
        )}

        <PlayerForm
          open={showAddForm}
          onOpenChange={setShowAddForm}
          onSubmit={handleAdd}
        />
      </main>
    </div>
  )
}
