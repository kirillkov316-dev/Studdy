"use client"

import { useState } from "react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Pencil, Trash2 } from "lucide-react"
import { GoalkeeperForm } from "./goalkeeper-form"
import { DeleteDialog } from "./delete-dialog"
import type { Goalkeeper, GoalkeeperFormData } from "@/lib/types"

interface GoalkeepersTableProps {
  goalkeepers: Goalkeeper[]
  onUpdate: (id: string, data: GoalkeeperFormData) => Promise<void>
  onDelete: (id: string) => Promise<void>
}

export function GoalkeepersTable({ goalkeepers, onUpdate, onDelete }: GoalkeepersTableProps) {
  const [editGoalkeeper, setEditGoalkeeper] = useState<Goalkeeper | null>(null)
  const [deleteGoalkeeper, setDeleteGoalkeeper] = useState<Goalkeeper | null>(null)
  const [loading, setLoading] = useState(false)

  const handleUpdate = async (data: GoalkeeperFormData) => {
    if (editGoalkeeper) {
      await onUpdate(editGoalkeeper.id, data)
      setEditGoalkeeper(null)
    }
  }

  const handleDelete = async () => {
    if (deleteGoalkeeper) {
      setLoading(true)
      try {
        await onDelete(deleteGoalkeeper.id)
        setDeleteGoalkeeper(null)
      } finally {
        setLoading(false)
      }
    }
  }

  if (goalkeepers.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <p className="text-muted-foreground">No goalkeepers found. Add your first goalkeeper to get started.</p>
      </div>
    )
  }

  return (
    <>
      <div className="rounded-md border border-border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead className="text-center">Matches</TableHead>
              <TableHead className="text-center">Goals Conceded</TableHead>
              <TableHead className="text-center">Clean Sheets</TableHead>
              <TableHead className="text-center">CS %</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {goalkeepers.map((gk) => (
              <TableRow key={gk.id}>
                <TableCell className="font-medium">{gk.name}</TableCell>
                <TableCell className="text-center">{gk.matches_played}</TableCell>
                <TableCell className="text-center">{gk.goals_conceded}</TableCell>
                <TableCell className="text-center">{gk.clean_sheets}</TableCell>
                <TableCell className="text-center">
                  {gk.matches_played > 0
                    ? ((gk.clean_sheets / gk.matches_played) * 100).toFixed(1)
                    : "0.0"}%
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setEditGoalkeeper(gk)}
                    >
                      <Pencil className="h-4 w-4" />
                      <span className="sr-only">Edit</span>
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setDeleteGoalkeeper(gk)}
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                      <span className="sr-only">Delete</span>
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <GoalkeeperForm
        open={!!editGoalkeeper}
        onOpenChange={(open) => !open && setEditGoalkeeper(null)}
        goalkeeper={editGoalkeeper ?? undefined}
        onSubmit={handleUpdate}
      />

      <DeleteDialog
        open={!!deleteGoalkeeper}
        onOpenChange={(open) => !open && setDeleteGoalkeeper(null)}
        title="Delete Goalkeeper"
        description={`Are you sure you want to delete ${deleteGoalkeeper?.name}? This action cannot be undone.`}
        onConfirm={handleDelete}
        loading={loading}
      />
    </>
  )
}
