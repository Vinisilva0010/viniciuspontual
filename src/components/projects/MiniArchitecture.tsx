"use client";
import { useEffect, useState } from "react";

// Mini quadradinho interativo: desenho da arquitetura com nós acendendo em sequência.
// Clique/toque avança um passo. Loop automático, dessincronizado por `offset`.
export default function MiniArchitecture({
  nodes,
  accent,
  paper,
  label,
  offset = 0,
}: {
  nodes: string[];
  accent: string;
  paper: string;
  label: string;
  offset?: number;
}) {
  const [i, setI] = useState(0);
  useEffect(() => {
    let id: ReturnType<typeof setInterval> | undefined;
    const start = setTimeout(() => {
      id = setInterval(() => setI((v) => (v + 1) % nodes.length), 1500);
    }, offset * 420);
    return () => {
      clearTimeout(start);
      if (id) clearInterval(id);
    };
  }, [nodes.length, offset]);

  // Serpente: 3 em cima, 2 embaixo voltando — cabe em quadradinho pequeno.
  const pos = [
    { x: 18, y: 24 },
    { x: 50, y: 24 },
    { x: 82, y: 24 },
    { x: 66, y: 72 },
    { x: 34, y: 72 },
  ].slice(0, nodes.length);

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={() => setI((v) => (v + 1) % nodes.length)}
      className="relative block w-full aspect-square border-2 border-black overflow-hidden cursor-pointer shrink-0"
      style={{ background: paper }}
    >
      <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full" aria-hidden="true">
        {pos.slice(0, -1).map((p, idx) => {
          const n = pos[idx + 1];
          const done = idx < i;
          return (
            <line
              key={idx}
              x1={p.x}
              y1={p.y}
              x2={n.x}
              y2={n.y}
              stroke={done ? accent : "#000"}
              strokeWidth={done ? 2.4 : 1.2}
              strokeDasharray={done ? "none" : "3 3"}
              opacity={done ? 1 : 0.45}
              style={{ transition: "all .4s" }}
            />
          );
        })}
        {pos.map((p, idx) => (
          <g key={idx} style={{ transition: "all .4s" }}>
            <rect
              x={p.x - 14}
              y={p.y - 10}
              width="28"
              height="20"
              fill={idx === i ? accent : "#fff"}
              stroke="#000"
              strokeWidth={idx === i ? 2.2 : 1.4}
              style={{ transition: "all .4s" }}
            />
            <text
              x={p.x}
              y={p.y + 2.6}
              textAnchor="middle"
              fontSize="5.6"
              fontWeight="900"
              fontFamily="ui-monospace, monospace"
              fill={idx === i ? "#fff" : "#000"}
              style={{ textTransform: "uppercase" }}
            >
              {nodes[idx]}
            </text>
          </g>
        ))}
      </svg>
      <span className="absolute bottom-1 right-1.5 font-mono text-[10px] font-black" style={{ color: accent }}>
        {i + 1}/{nodes.length}
      </span>
    </button>
  );
}
