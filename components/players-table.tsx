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
import { Badge } from "@/components/ui/badge"
import { Pencil, Trash2 } from "lucide-react"
import { PlayerForm } from "./player-form"
import { DeleteDialog } from "./delete-dialog"
import type { Player, PlayerFormData, PlayerPosition } from "@/lib/types"
import { isGoalkeeper } from "@/lib/types"

interface PlayersTableProps {
  players: Player[]
  onUpdate: (id: string, data: PlayerFormData) => Promise<void>
  onDelete: (id: string) => Promise<void>
  filterPosition?: PlayerPosition | "all"
}

const positionColors: Record<PlayerPosition, string> = {
  Forward: "bg-chart-4 text-white",
  Midfielder: "bg-chart-2 text-white",
  Defender: "bg-chart-3 text-white",
  Goalkeeper: "bg-chart-1 text-white",
}

export function PlayersTable({ players, onUpdate, onDelete, filterPosition = "all" }: PlayersTableProps) {
  const [editPlayer, setEditPlayer] = useState<Player | null>(null)
  const [deletePlayer, setDeletePlayer] = useState<Player | null>(null)
  const [loading, setLoading] = useState(false)

  const filteredPlayers = filterPosition === "all" 
    ? players 
    : players.filter(p => p.position === filterPosition)

  const handleUpdate = async (data: PlayerFormData) => {
    if (editPlayer) {
      await onUpdate(editPlayer.id, data)
      setEditPlayer(null)
    }
  }

  const handleDelete = async () => {
    if (deletePlayer) {
      setLoading(true)
      try {
        await onDelete(deletePlayer.id)
        setDeletePlayer(null)
      } finally {
        setLoading(false)
      }
    }
  }

  if (filteredPlayers.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <p className="text-muted-foreground">
          {filterPosition === "all" 
            ? "No players found. Add your first player to get started."
            : `No ${filterPosition.toLowerCase()}s found.`}
        </p>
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
              <TableHead>Position</TableHead>
              <TableHead className="text-center">Matches</TableHead>
              <TableHead className="text-center">Goals</TableHead>
              <TableHead className="text-center">Conceded</TableHead>
              <TableHead className="text-center">Clean Sheets</TableHead>
              <TableHead className="text-center">Ratio</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredPlayers.map((player) => {
              const isGK = isGoalkeeper(player.position)
              const ratio = player.matches_played > 0
                ? isGK
                  ? ((player.clean_sheets / player.matches_played) * 100).toFixed(0) + "%"
                  : (player.goals_scored / player.matches_played).toFixed(2)
                : isGK ? "0%" : "0.00"

              return (
                <TableRow key={player.id}>
                  <TableCell className="font-medium">{player.name}</TableCell>
                  <TableCell>
                    <Badge className={positionColors[player.position]} variant="secondary">
                      {player.position}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-center">{player.matches_played}</TableCell>
                  <TableCell className="text-center">
                    {isGK ? "-" : player.goals_scored}
                  </TableCell>
                  <TableCell className="text-center">
                    {isGK ? player.goals_conceded : "-"}
                  </TableCell>
                  <TableCell className="text-center">
                    {isGK ? player.clean_sheets : "-"}
                  </TableCell>
                  <TableCell className="text-center">
                    <span className="text-muted-foreground text-sm">
                      {ratio}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setEditPlayer(player)}
                      >
                        <Pencil className="h-4 w-4" />
                        <span className="sr-only">Edit</span>
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setDeletePlayer(player)}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                        <span className="sr-only">Delete</span>
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </div>

      <PlayerForm
        open={!!editPlayer}
        onOpenChange={(open) => !open && setEditPlayer(null)}
        player={editPlayer ?? undefined}
        onSubmit={handleUpdate}
      />

      <DeleteDialog
        open={!!deletePlayer}
        onOpenChange={(open) => !open && setDeletePlayer(null)}
        title="Delete Player"
        description={`Are you sure you want to delete ${deletePlayer?.name}? This action cannot be undone.`}
        onConfirm={handleDelete}
        loading={loading}
      />
    </>
  )
}
