"use client"

import { User } from "lucide-react"

export function ProfileCard() {
  return (
    <div className="bento-card bento-card--profile cursor-default">
      <div className="profile__placeholder">
        <User className="size-14 opacity-50 text-muted-foreground" />
      </div>
    </div>
  )
}



