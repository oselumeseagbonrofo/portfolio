import React from 'react';
import type { Project } from '@/content/site';

function McpFigure() {
  // Chart geometry inside a 640x210 viewBox
  const barX = 165;
  const maxBarW = 290; // represents 100%

  const rows = [
    {
      label: 'Mean tokens / run',
      mcpPct: 100,
      mcpText: '100% (baseline)',
      codePct: 62.4,
      codeText: '62.4% (−37.6%)',
    },
    {
      label: 'Mean cost / run',
      mcpPct: 100,
      mcpText: '100% (baseline)',
      codePct: 59.3,
      codeText: '59.3% (−40.7%; −70.6% GPT-5.4)',
    },
    {
      label: 'Model pass rate',
      mcpPct: 59.4,
      mcpText: '59.4%',
      codePct: 63.6,
      codeText: '63.6% (+4.2 pp)',
    },
  ];

  return (
    <figure className="mt-4 rounded-md border border-border bg-card p-3 sm:p-4">
      <svg
        viewBox="0 0 640 198"
        className="h-auto w-full"
        role="img"
        aria-label="Comparison of Native MCP vs Code Mode across 6 scenarios and 8 models: Code Mode reduces mean tokens by 37.6%, mean cost by 40.7%, and raises pass rate from 59.4% to 63.6%."
      >
        {/* Legend */}
        <g fontSize="11" fontFamily="var(--font-body-stack), sans-serif">
          <rect x={barX} y={6} width={12} height={10} rx={2} fill="hsl(var(--muted-foreground) / 0.45)" />
          <text x={barX + 18} y={15} fill="hsl(var(--muted-foreground))">
            Native MCP
          </text>
          <rect x={barX + 108} y={6} width={12} height={10} rx={2} fill="hsl(var(--primary))" />
          <text x={barX + 126} y={15} fill="hsl(var(--foreground))" fontWeight="600">
            Code Mode (TypeScript sandbox)
          </text>
        </g>

        {rows.map((row, idx) => {
          const y0 = 36 + idx * 54;
          const mcpW = (row.mcpPct / 100) * maxBarW;
          const codeW = (row.codePct / 100) * maxBarW;
          return (
            <g key={row.label}>
              <text
                x={0}
                y={y0 + 18}
                fontSize="12"
                fontWeight="500"
                fontFamily="var(--font-body-stack), sans-serif"
                fill="hsl(var(--foreground))"
              >
                {row.label}
              </text>

              {/* Native MCP bar */}
              <rect
                x={barX}
                y={y0}
                width={mcpW}
                height={13}
                rx={2}
                fill="hsl(var(--muted-foreground) / 0.45)"
              />
              <text
                x={barX + mcpW + 8}
                y={y0 + 10.5}
                fontSize="11"
                fontFamily="var(--font-mono-stack), monospace"
                fill="hsl(var(--muted-foreground))"
              >
                {row.mcpText}
              </text>

              {/* Code Mode bar */}
              <rect
                x={barX}
                y={y0 + 18}
                width={codeW}
                height={13}
                rx={2}
                fill="hsl(var(--primary))"
              />
              <text
                x={barX + codeW + 8}
                y={y0 + 28.5}
                fontSize="11"
                fontWeight="600"
                fontFamily="var(--font-mono-stack), monospace"
                fill="hsl(var(--foreground))"
              >
                {row.codeText}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption className="mt-2 border-t border-border pt-2 text-xs text-muted-foreground">
        Figure 1. Native MCP vs. TypeScript Code Mode across 6 agentic scenarios and 8 models (Mbat et al., IJCA 2026).
      </figcaption>
    </figure>
  );
}

function BizInsightFigure() {
  const barX = 165;
  const maxW = 280;
  // Scale model sizes against 2.5 GB max
  const q8W = (2.08 / 2.5) * maxW;
  const q4W = (1.31 / 2.5) * maxW;

  // Stacked 8 GB RAM budget bar (7.9 GB usable)
  const ramTotalW = 450;
  const ramUsedW = (2.0 / 7.9) * ramTotalW;
  const ramFreeW = ramTotalW - ramUsedW;

  return (
    <figure className="mt-4 rounded-md border border-border bg-card p-3 sm:p-4">
      <svg
        viewBox="0 0 640 165"
        className="h-auto w-full"
        role="img"
        aria-label="BizInsight footprint and memory budget: Q4_K_M imatrix reduces model size from 2.08 GB to 1.31 GB (−37%) and uses ~2.0 GB peak RAM out of 7.9 GB at 8.94 tokens per second."
      >
        {/* Panel 1: Model weight size */}
        <text
          x={0}
          y={16}
          fontSize="11"
          fontWeight="600"
          fontFamily="var(--font-body-stack), sans-serif"
          fill="hsl(var(--muted-foreground))"
        >
          MODEL WEIGHT SIZE (QWEN 3.5 2B)
        </text>

        <text
          x={0}
          y={40}
          fontSize="12"
          fontFamily="var(--font-body-stack), sans-serif"
          fill="hsl(var(--muted-foreground))"
        >
          Q8_0 baseline
        </text>
        <rect x={barX} y={29} width={q8W} height={14} rx={2} fill="hsl(var(--muted-foreground) / 0.45)" />
        <text
          x={barX + q8W + 8}
          y={40}
          fontSize="11"
          fontFamily="var(--font-mono-stack), monospace"
          fill="hsl(var(--muted-foreground))"
        >
          2.08 GB
        </text>

        <text
          x={0}
          y={63}
          fontSize="12"
          fontWeight="600"
          fontFamily="var(--font-body-stack), sans-serif"
          fill="hsl(var(--foreground))"
        >
          Q4_K_M imatrix
        </text>
        <rect x={barX} y={52} width={q4W} height={14} rx={2} fill="hsl(var(--primary))" />
        <text
          x={barX + q4W + 8}
          y={63}
          fontSize="11"
          fontWeight="600"
          fontFamily="var(--font-mono-stack), monospace"
          fill="hsl(var(--foreground))"
        >
          1.31 GB (−37%, matches Q8_0 quality)
        </text>

        {/* Divider */}
        <line x1={0} y1={84} x2={640} y2={84} stroke="hsl(var(--border))" strokeWidth={1} />

        {/* Panel 2: 8 GB Laptop RAM Budget */}
        <text
          x={0}
          y={104}
          fontSize="11"
          fontWeight="600"
          fontFamily="var(--font-body-stack), sans-serif"
          fill="hsl(var(--muted-foreground))"
        >
          8 GB LAPTOP RAM BUDGET (HP ELITEBOOK, INTEL IGPU)
        </text>

        <text
          x={0}
          y={128}
          fontSize="12"
          fontFamily="var(--font-body-stack), sans-serif"
          fill="hsl(var(--foreground))"
        >
          7.9 GB system RAM
        </text>

        <rect x={barX} y={115} width={ramUsedW} height={18} rx={2} fill="hsl(var(--primary))" />
        <rect
          x={barX + ramUsedW + 2}
          y={115}
          width={ramFreeW - 2}
          height={18}
          rx={2}
          fill="hsl(var(--secondary))"
          stroke="hsl(var(--border))"
        />

        <text
          x={barX + 8}
          y={127.5}
          fontSize="10.5"
          fontWeight="600"
          fontFamily="var(--font-mono-stack), monospace"
          fill="hsl(var(--primary-foreground))"
        >
          ~2.0 GB
        </text>
        <text
          x={barX + ramUsedW + 12}
          y={127.5}
          fontSize="11"
          fontFamily="var(--font-mono-stack), monospace"
          fill="hsl(var(--muted-foreground))"
        >
          ~5.9 GB free for POS / inventory software
        </text>

        <text
          x={barX}
          y={154}
          fontSize="11"
          fontWeight="600"
          fontFamily="var(--font-mono-stack), monospace"
          fill="hsl(var(--primary))"
        >
          Throughput: 8.94 tokens/s on CPU (llama.cpp)
        </text>
      </svg>
      <figcaption className="mt-2 border-t border-border pt-2 text-xs text-muted-foreground">
        Figure 2. Activation-aware quantisation footprint and on-device CPU RAM budget on an 8 GB RAM laptop.
      </figcaption>
    </figure>
  );
}

function SoundPulseFigure() {
  const barX = 165;
  const maxW = 280;

  // Macro-F1 (0..1 scale, shown cleanly relative to 0.70 max for readability)
  const f1Max = 0.7;
  const tinyF1W = (0.26 / f1Max) * maxW;
  const yamF1W = (0.52 / f1Max) * maxW;

  // Latency (ms, relative to 550 ms max)
  const latMax = 550;
  const tinyLatW = (484 / latMax) * maxW;
  const yamLatW = (81 / latMax) * maxW;

  return (
    <figure className="mt-4 rounded-md border border-border bg-card p-3 sm:p-4">
      <svg
        viewBox="0 0 640 165"
        className="h-auto w-full"
        role="img"
        aria-label="SoundPulse benchmark on Samsung Galaxy A14: YAMNet doubles Macro-F1 from 0.26 to 0.52 across 10 classes and cuts median inference latency from 484 ms to 81 ms with a 14 MB model."
      >
        {/* Legend */}
        <g fontSize="11" fontFamily="var(--font-body-stack), sans-serif">
          <rect x={barX} y={4} width={12} height={10} rx={2} fill="hsl(var(--muted-foreground) / 0.45)" />
          <text x={barX + 18} y={13} fill="hsl(var(--muted-foreground))">
            TinyCNN baseline (7.6 MB)
          </text>
          <rect x={barX + 178} y={4} width={12} height={10} rx={2} fill="hsl(var(--primary))" />
          <text x={barX + 196} y={13} fill="hsl(var(--foreground))" fontWeight="600">
            YAMNet backbone (14 MB)
          </text>
        </g>

        {/* Row 1: Macro-F1 */}
        <text
          x={0}
          y={52}
          fontSize="12"
          fontWeight="500"
          fontFamily="var(--font-body-stack), sans-serif"
          fill="hsl(var(--foreground))"
        >
          Macro-F1 (10 classes)
        </text>
        <text
          x={0}
          y={67}
          fontSize="10.5"
          fontFamily="var(--font-body-stack), sans-serif"
          fill="hsl(var(--muted-foreground))"
        >
          higher is better
        </text>

        <rect x={barX} y={35} width={tinyF1W} height={13} rx={2} fill="hsl(var(--muted-foreground) / 0.45)" />
        <text
          x={barX + tinyF1W + 8}
          y={45.5}
          fontSize="11"
          fontFamily="var(--font-mono-stack), monospace"
          fill="hsl(var(--muted-foreground))"
        >
          0.26
        </text>

        <rect x={barX} y={53} width={yamF1W} height={13} rx={2} fill="hsl(var(--primary))" />
        <text
          x={barX + yamF1W + 8}
          y={63.5}
          fontSize="11"
          fontWeight="600"
          fontFamily="var(--font-mono-stack), monospace"
          fill="hsl(var(--foreground))"
        >
          0.52 (2× TinyCNN)
        </text>

        {/* Divider */}
        <line x1={0} y1={85} x2={640} y2={85} stroke="hsl(var(--border))" strokeWidth={1} />

        {/* Row 2: Median inference latency */}
        <text
          x={0}
          y={116}
          fontSize="12"
          fontWeight="500"
          fontFamily="var(--font-body-stack), sans-serif"
          fill="hsl(var(--foreground))"
        >
          Median inference latency
        </text>
        <text
          x={0}
          y={131}
          fontSize="10.5"
          fontFamily="var(--font-body-stack), sans-serif"
          fill="hsl(var(--muted-foreground))"
        >
          lower is better
        </text>

        <rect x={barX} y={100} width={tinyLatW} height={13} rx={2} fill="hsl(var(--muted-foreground) / 0.45)" />
        <text
          x={barX + tinyLatW + 8}
          y={110.5}
          fontSize="11"
          fontFamily="var(--font-mono-stack), monospace"
          fill="hsl(var(--muted-foreground))"
        >
          484 ms
        </text>

        <rect x={barX} y={118} width={yamLatW} height={13} rx={2} fill="hsl(var(--primary))" />
        <text
          x={barX + yamLatW + 8}
          y={128.5}
          fontSize="11"
          fontWeight="600"
          fontFamily="var(--font-mono-stack), monospace"
          fill="hsl(var(--foreground))"
        >
          81 ms (6× faster)
        </text>
      </svg>
      <figcaption className="mt-2 border-t border-border pt-2 text-xs text-muted-foreground">
        Figure 3. Shared-cap test split (528 clips) and on-device latency on a Samsung Galaxy A14 (Android 14).
      </figcaption>
    </figure>
  );
}

export function ProjectFigure({ id }: { id: Project['id'] }) {
  if (id === 'mcp') return <McpFigure />;
  if (id === 'bizinsight') return <BizInsightFigure />;
  return <SoundPulseFigure />;
}
