"use client";

import { useState } from "react";
import { AVATARS, Avatar } from "@/lib/avatars";

export function AvatarPicker({
  name = "avatarId",
  defaultValue,
}: {
  name?: string;
  defaultValue?: string;
}) {
  const [selected, setSelected] = useState(defaultValue ?? "");

  return (
    <div>
      <input type="hidden" name={name} value={selected} />
      <div className="grid grid-cols-4 gap-3 sm:grid-cols-8">
        {AVATARS.map((def) => {
          const isSelected = selected === def.id;
          return (
            <button
              type="button"
              key={def.id}
              onClick={() => setSelected(def.id)}
              className={`rounded-2xl p-1.5 transition-all cursor-pointer ${
                isSelected
                  ? "bg-amber-300 ring-4 ring-amber-400 scale-105"
                  : "bg-white/70 hover:bg-white ring-2 ring-transparent hover:scale-105"
              }`}
              aria-pressed={isSelected}
              aria-label={`Avatar ${def.id}`}
            >
              <Avatar def={def} size={56} />
            </button>
          );
        })}
      </div>
    </div>
  );
}
