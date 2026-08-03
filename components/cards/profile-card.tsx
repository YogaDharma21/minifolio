"use client"

import { User } from "lucide-react"

export function ProfileCard({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      className="bento-card bento-card--profile"
      onClick={onClick}
    >
      <div className="profile__placeholder">
        <User className="size-12" />
      </div>
    </button>
  )
}
