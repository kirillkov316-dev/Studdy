"use client"

import { useState, useEffect } from "react"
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import type { Player, PlayerFormData, PlayerPosition } from "@/lib/types"
import { POSITIONS, isGoalkeeper } from "@/lib/types"

interface PlayerFormProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  player?: Player
  onSubmit: (data: PlayerFormData) => Promise<void>
}

export function PlayerForm({
  open,
  onOpenChange,
  player,
  onSubmit,
}: PlayerFormProps) {
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState<PlayerFormData>({
    name: "",
    position: "Forward",
    matches_played: 0,
    goals_scored: 0,
    goals_conceded: 0,
    clean_sheets: 0,
  })

  useEffect(() => {
    if (player) {
      setFormData({
        name: player.name,
        position: player.position,
        matches_played: player.matches_played,
        goals_scored: player.goals_scored,
        goals_conceded: player.goals_conceded,
        clean_sheets: player.clean_sheets,
      })
    } else {
      setFormData({
        name: "",
        position: "Forward",
        matches_played: 0,
        goals_scored: 0,
        goals_conceded: 0,
        clean_sheets: 0,
      })
    }
  }, [player, open])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      await onSubmit(formData)
      onOpenChange(false)
    } finally {
      setLoading(false)
    }
  }

  const showGoalkeeperFields = isGoalkeeper(formData.position)
  const showOutfieldFields = !showGoalkeeperFields

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="text-foreground">
            {player ? "Edit Player" : "Add New Player"}
          </DialogTitle>
          <DialogDescription>
            {player
              ? "Update the player details below."
              : "Enter the details for the new player."}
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
                placeholder="Enter player name"
                required
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="position">Position</Label>
              <Select
                value={formData.position}
                onValueChange={(value: PlayerPosition) =>
                  setFormData({
                    ...formData,
                    position: value,
                    // Reset position-specific fields when changing position
                    goals_scored: isGoalkeeper(value) ? 0 : formData.goals_scored,
                    goals_conceded: isGoalkeeper(value) ? formData.goals_conceded : 0,
                    clean_sheets: isGoalkeeper(value) ? formData.clean_sheets : 0,
                  })
                }
              >
                <SelectTrigger id="position">
                  <SelectValue placeholder="Select position" />
                </SelectTrigger>
                <SelectContent>
                  {POSITIONS.map((pos) => (
                    <SelectItem key={pos} value={pos}>
                      {pos}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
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

            {showOutfieldFields && (
              <div className="grid gap-2">
                <Label htmlFor="goals">Goals Scored</Label>
                <Input
                  id="goals"
                  type="number"
                  min="0"
                  value={formData.goals_scored}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      goals_scored: parseInt(e.target.value) || 0,
                    })
                  }
                />
              </div>
            )}

            {showGoalkeeperFields && (
              <>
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
              </>
            )}
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Saving..." : player ? "Update" : "Add Player"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
