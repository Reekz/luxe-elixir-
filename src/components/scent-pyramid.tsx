"use client";

import { cn } from "@/lib/utils";

interface ScentNote {
  name: string;
  noteType: "top" | "middle" | "base";
}

interface ScentPyramidProps {
  notes: ScentNote[];
  className?: string;
}

const tierConfig = {
  top: {
    label: "Top Notes",
    description: "The first impression — bright, fleeting",
    color: "from-yellow-500/20 to-amber-400/10",
    borderColor: "border-yellow-500/30",
    textColor: "text-yellow-200",
    width: "w-3/4",
  },
  middle: {
    label: "Middle Notes",
    description: "The heart — floral, rich, lingering",
    color: "from-rose-500/20 to-pink-400/10",
    borderColor: "border-rose-500/30",
    textColor: "text-rose-200",
    width: "w-full",
  },
  base: {
    label: "Base Notes",
    description: "The foundation — warm, deep, enduring",
    color: "from-amber-700/30 to-amber-900/20",
    borderColor: "border-amber-600/30",
    textColor: "text-amber-200",
    width: "w-5/6",
  },
};

export function ScentPyramid({ notes, className }: ScentPyramidProps) {
  const topNotes = notes.filter((n) => n.noteType === "top");
  const middleNotes = notes.filter((n) => n.noteType === "middle");
  const baseNotes = notes.filter((n) => n.noteType === "base");

  const tiers = [
    { type: "top" as const, notes: topNotes },
    { type: "middle" as const, notes: middleNotes },
    { type: "base" as const, notes: baseNotes },
  ];

  return (
    <div className={cn("space-y-3", className)}>
      <h3 className="font-display text-xl text-gold mb-4">Scent Pyramid</h3>
      <div className="flex flex-col items-center space-y-2">
        {tiers.map((tier) => {
          const config = tierConfig[tier.type];
          return (
            <div
              key={tier.type}
              className={cn(
                "relative rounded-lg border bg-gradient-to-b p-4 transition-all hover:shadow-gold",
                config.width,
                config.color,
                config.borderColor
              )}
            >
              <div className="text-center">
                <p className={cn("text-xs font-medium uppercase tracking-wider mb-1", config.textColor)}>
                  {config.label}
                </p>
                <p className="text-[10px] text-neutral-500 mb-2">{config.description}</p>
                <div className="flex flex-wrap justify-center gap-1.5">
                  {tier.notes.map((note) => (
                    <span
                      key={note.name}
                      className="px-2.5 py-1 rounded-full text-xs bg-black/20 text-cream-100 border border-white/10"
                    >
                      {note.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
