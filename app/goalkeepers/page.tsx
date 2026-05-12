"use client"

import { useState, useEffect, useCallback } from "react"
import { createClient } from "@/lib/supabase/client"
import { DashboardNav } from "@/components/dashboard-nav"
import { GoalkeepersTable } from "@/components/goalkeepers-table"
import { GoalkeeperForm } from "@/components/goalkeeper-form"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import type { Goalkeeper, GoalkeeperFormData } from "@/lib/types"

export default function GoalkeepersPage() {
  const [goalkeepers, setGoalkeepers] = useState<Goalkeeper[]>([])
  const [loading, setLoading] = useState(true)
  const [showAddForm, setShowAddForm] = useState(false)
  const supabase = createClient()

  const fetchGoalkeepers = useCallback(async () => {
    const { data } = await supabase
      .from("players")
      .select("*")
      .eq("position", "Goalkeeper")
      .order("clean_sheets", { ascending: false })
    setGoalkeepers(data ?? [])
    setLoading(false)
  }, [supabase])

  useEffect(() => {
    fetchGoalkeepers()
  }, [fetchGoalkeepers])

  const handleAdd = async (data: GoalkeeperFormData) => {
    await supabase.from("players").insert({ ...data, position: "Goalkeeper" })
    fetchGoalkeepers()
  }

  const handleUpdate = async (id: string, data: GoalkeeperFormData) => {
    await supabase.from("players").update(data).eq("id", id)
    fetchGoalkeepers()
  }

  const handleDelete = async (id: string) => {
    await supabase.from("players").delete().eq("id", id)
    fetchGoalkeepers()
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardNav />
      <main className="container py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Goalkeepers</h1>
            <p className="text-muted-foreground mt-1">
              Manage your goalkeepers and track their performance
            </p>
          </div>
          <Button onClick={() => setShowAddForm(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Add Goalkeeper
          </Button>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          </div>
        ) : (
          <GoalkeepersTable
            goalkeepers={goalkeepers}
            onUpdate={handleUpdate}
            onDelete={handleDelete}
          />
        )}

        <GoalkeeperForm
          open={showAddForm}
          onOpenChange={setShowAddForm}
          onSubmit={handleAdd}
        />
      </main>
    </div>
  )
}
