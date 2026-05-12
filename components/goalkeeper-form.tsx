"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import type { Goalkeeper, GoalkeeperFormData } from "@/lib/types"

interface GoalkeeperFormProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  goalkeeper?: Goalkeeper
  onSubmit: (data: GoalkeeperFormData) => Promise<void>
}

export function GoalkeeperForm({
  open,
  onOpenChange,
  goalkeeper,
  onSubmit,
}: GoalkeeperFormProps) {
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState<GoalkeeperFormData>({
    name: goalkeeper?.name ?? "",
    position: "Goalkeeper",
    matches_played: goalkeeper?.matches_played ?? 0,
    goals_scored: goalkeeper?.goals_scored ?? 0,
    goals_conceded: goalkeeper?.goals_conceded ?? 0,
    clean_sheets: goalkeeper?.clean_sheets ?? 0,
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      await onSubmit(formData)
      onOpenChange(false)
      setFormData({ name: "", position: "Goalkeeper", matches_played: 0, goals_scored: 0, goals_conceded: 0, clean_sheets: 0 })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="text-foreground">
            {goalkeeper ? "Edit Goalkeeper" : "Add New Goalkeeper"}
          </DialogTitle>
          <DialogDescription>
            {goalkeeper
              ? "Update the goalkeeper details below."
              : "Enter the details for the new goalkeeper."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="Enter goalkeeper name"
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="matches">Matches Played</Label>
              <Input
                id="matches"
                type="number"
                min="0"
                value={formData.matches_played}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    matches_played: parseInt(e.target.value) || 0,
                  })
                }
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="conceded">Goals Conceded</Label>
              <Input
                id="conceded"
                type="number"
                min="0"
                value={formData.goals_conceded}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    goals_conceded: parseInt(e.target.value) || 0,
                  })
                }
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="cleansheets">Clean Sheets</Label>
              <Input
                id="cleansheets"
                type="number"
                min="0"
                value={formData.clean_sheets}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    clean_sheets: parseInt(e.target.value) || 0,
                  })
                }
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Saving..." : goalkeeper ? "Update" : "Add Goalkeeper"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
