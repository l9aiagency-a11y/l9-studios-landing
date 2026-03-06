"use client";

import { cn } from "@/lib/utils";
import { Sparkles } from "lucide-react";

interface DisplayCardProps {
  className?: string;
  icon?: React.ReactNode;
  title?: string;
  description?: string;
  date?: string;
}

function DisplayCard({
  className,
  icon = <Sparkles className="size-4 text-blue-300" />,
  title = "Featured",
  description = "Discover amazing content",
  date = "Just now",
}: DisplayCardProps) {
  return (
    <div
      className={cn(
        "relative flex h-40 w-[26rem] -skew-y-[6deg] select-none flex-col justify-between rounded-2xl px-6 py-5 transition-all duration-700",
        "border border-white/[0.07] bg-[#0D0D0D]",
        "after:absolute after:-right-1 after:top-[-5%] after:h-[110%] after:w-[28rem] after:bg-gradient-to-l after:from-[#050505] after:to-transparent after:content-[''] after:pointer-events-none",
        "hover:border-[#0077FF]/30",
        "[&>*]:flex [&>*]:items-center [&>*]:gap-3",
        className
      )}
    >
      {/* Top row: icon + title */}
      <div>
        <span
          className="relative inline-flex items-center justify-center rounded-full p-2"
          style={{
            background: 'rgba(0,119,255,0.12)',
            border: '1px solid rgba(0,119,255,0.2)',
            boxShadow: '0 0 12px rgba(0,119,255,0.15)',
          }}
        >
          {icon}
        </span>
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '15px',
            fontWeight: 600,
            letterSpacing: '-0.3px',
            color: '#FFFFFF',
          }}
        >
          {title}
        </p>
      </div>

      {/* Description */}
      <p
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: '14px',
          color: 'rgba(255,255,255,0.55)',
          lineHeight: 1.5,
          whiteSpace: 'nowrap',
        }}
      >
        {description}
      </p>

      {/* Date / sub-label */}
      <p
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: '11px',
          letterSpacing: '0.5px',
          color: 'rgba(255,255,255,0.2)',
          textTransform: 'uppercase',
        }}
      >
        {date}
      </p>
    </div>
  );
}

interface DisplayCardsProps {
  cards?: DisplayCardProps[];
}

export default function DisplayCards({ cards }: DisplayCardsProps) {
  const defaultCards = [
    {
      className:
        "[grid-area:stack] hover:-translate-y-10 before:absolute before:w-full before:h-full before:rounded-2xl before:content-[''] before:bg-[#050505]/70 before:left-0 before:top-0 grayscale-[80%] hover:grayscale-0 hover:before:opacity-0 before:transition-all before:duration-500",
    },
    {
      className:
        "[grid-area:stack] translate-x-12 translate-y-10 hover:-translate-y-1 before:absolute before:w-full before:h-full before:rounded-2xl before:content-[''] before:bg-[#050505]/50 before:left-0 before:top-0 grayscale-[50%] hover:grayscale-0 hover:before:opacity-0 before:transition-all before:duration-500",
    },
    {
      className:
        "[grid-area:stack] translate-x-24 translate-y-20 hover:translate-y-10",
    },
  ];

  const displayCards = cards || defaultCards;

  return (
    <div className="grid [grid-template-areas:'stack'] place-items-center animate-in fade-in-0 duration-700">
      {displayCards.map((cardProps, index) => (
        <DisplayCard key={index} {...cardProps} />
      ))}
    </div>
  );
}
