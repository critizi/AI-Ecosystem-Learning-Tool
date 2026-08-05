import type { ReactNode } from "react";
import type { EcosystemNode, Relationship } from "../schema/node";
import { layerInfo } from "../schema/layers";
import { nodeById } from "../data/nodes";
import { layerColor, edgeColor } from "../theme/layers";

interface NodeDetailProps {
  node: EcosystemNode;
  onSelect: (id: string) => void;
}

function isStale(asOfString: string): boolean {
  const asOf = new Date(asOfString);
  const today = new Date();
  const daysSince = Math.floor((today.getTime() - asOf.getTime()) / (1000 * 60 * 60 * 24));
  return daysSince > 180;
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-CA", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    timeZone: "UTC",
  });
}

function ChipLink({ id, onSelect }: { id: string; onSelect: (id: string) => void }) {
  const node = nodeById.get(id);

  // Resolved reference: clickable, in the interactive colour.
  if (node) {
    return (
      <button
        onClick={() => onSelect(id)}
        className="inline-flex items-center rounded px-2.5 py-1.5 text-[12.5px] font-medium text-link border transition-colors hover:text-link-hi"
        style={{ borderColor: "#79a9c959", backgroundColor: "#79a9c920" }}
      >
        {node.name}
      </button>
    );
  }

  // Ghost reference: not yet authored. Dashed and italic so it never reads as
  // a disabled button.
  return (
    <span className="inline-flex items-center rounded px-2.5 py-1.5 text-[12.5px] italic text-ink-3 border border-dashed border-rule-strong">
      {id}
    </span>
  );
}

function RelationshipKindBadge({ kind }: { kind: Relationship["kind"] }) {
  const c = edgeColor(kind);
  return (
    <span
      className="label inline-block text-[9.5px] px-1.5 py-0.5 rounded-sm border whitespace-nowrap"
      style={{ color: c, borderColor: c + "59", backgroundColor: c + "1f" }}
    >
      {kind.replace("_", " ")}
    </span>
  );
}

function Section({
  title,
  tag,
  children,
}: {
  title: string;
  tag?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="mb-7">
      <h2 className="rule-after label text-[11px] text-accent mb-2.5">
        <span>{title}</span>
        {tag}
      </h2>
      {children}
    </section>
  );
}

function Prose({ text }: { text: string }) {
  return (
    <div className="max-w-[68ch] space-y-3">
      {text.split("\n\n").map((para, idx) => (
        <p key={idx} className="text-[14.5px] leading-relaxed text-ink-2">
          {para}
        </p>
      ))}
    </div>
  );
}

function LinkList({ links }: { links: { label: string; url: string }[] }) {
  return (
    <ul className="space-y-2">
      {links.map((link, idx) => (
        <li key={idx}>
          <a
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[13px] text-link hover:text-link-hi underline underline-offset-2 decoration-rule-strong hover:decoration-link"
          >
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function NodeDetail({ node, onSelect }: NodeDetailProps) {
  const layer = layerInfo(node.layer);
  const palette = layerColor(node.layer);
  const nodeStale = isStale(node.asOf);
  const ticker = node.keyPlayers.find((p) => p.name === node.name)?.ticker;

  return (
    <article className="flex min-h-full">
      {/* Layer rail: position in the chain, visible the whole way down. */}
      <div
        className="w-[3px] shrink-0"
        style={{ backgroundColor: palette.fill }}
        aria-hidden="true"
      />

      <div className="flex-1 min-w-0 px-4 md:px-8 py-6 md:py-7 max-w-5xl">
        {/* Header */}
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 mb-3">
          <span className="label text-[10.5px]" style={{ color: palette.text }}>
            L{node.layer} &middot; {layer.name}
          </span>
          <span className="label text-[9px] text-ink-3 border border-rule-strong rounded-sm px-1.5 py-px">
            {node.type}
          </span>
        </div>

        <h1 className="text-[28px] md:text-[34px] font-semibold text-white leading-[1.06] tracking-tight text-balance mb-2.5">
          {node.name}
        </h1>

        <p className="text-[15px] md:text-base leading-normal text-ink-2 max-w-[60ch] mb-4">
          {node.oneLiner}
        </p>

        {/* Meta bar */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 py-2.5 border-y border-rule mb-6">
          {ticker && (
            <>
              <span className="label text-[10px] text-ink-3">Ticker</span>
              <span className="font-mono text-[12.5px] font-bold text-accent tabular-nums">
                {ticker}
              </span>
            </>
          )}
          <span className="label text-[10px] text-ink-3">Reviewed</span>
          <span className="font-mono text-[12px] text-ink-2 tabular-nums">
            {formatDate(node.asOf)}
          </span>
          {nodeStale && (
            <span
              className="label text-[9.5px] px-1.5 py-0.5 rounded-sm border"
              style={{ color: "#c4553d", borderColor: "#c4553d73", backgroundColor: "#c4553d1f" }}
            >
              stale &middot; review
            </span>
          )}
        </div>

        <Section title="Function">
          <Prose text={node.function} />
        </Section>

        <Section title="Position in the chain">
          <p className="label text-[10px] text-ink-3 mb-2">Serves</p>
          <div className="flex flex-wrap gap-1.5 mb-4">
            {node.serves.length > 0 ? (
              node.serves.map((id) => <ChipLink key={id} id={id} onSelect={onSelect} />)
            ) : (
              <span className="text-[13px] text-ink-3">None recorded</span>
            )}
          </div>

          <p className="label text-[10px] text-ink-3 mb-2">Supplied by</p>
          <div className="flex flex-wrap gap-1.5">
            {node.suppliedBy.length > 0 ? (
              node.suppliedBy.map((id) => <ChipLink key={id} id={id} onSelect={onSelect} />)
            ) : (
              <span className="text-[13px] text-ink-3">None recorded</span>
            )}
          </div>
        </Section>

        {node.keyPlayers.length > 0 && (
          <Section title="Key players">
            {/* Desktop: a real table. */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full border-collapse text-[13px]">
                <thead>
                  <tr className="border-b border-rule-strong">
                    <th className="label text-[9.5px] text-ink-3 text-left py-2 pr-3">Name</th>
                    <th className="label text-[9.5px] text-ink-3 text-left py-2 pr-3">Ticker</th>
                    <th className="label text-[9.5px] text-ink-3 text-left py-2 pr-3">Role</th>
                    <th className="label text-[9.5px] text-ink-3 text-left py-2">Position</th>
                  </tr>
                </thead>
                <tbody>
                  {node.keyPlayers.map((player, idx) => (
                    <tr key={idx} className="border-b border-rule hover:bg-raised transition-colors">
                      <td className="py-2.5 pr-3 text-ink font-medium align-top whitespace-nowrap">
                        {player.name}
                      </td>
                      <td className="py-2.5 pr-3 align-top">
                        {player.ticker ? (
                          <span className="font-mono text-[11.5px] font-bold text-accent tabular-nums">
                            {player.ticker}
                          </span>
                        ) : (
                          <span className="text-ink-3">&ndash;</span>
                        )}
                      </td>
                      <td className="py-2.5 pr-3 text-ink-2 align-top">{player.role}</td>
                      <td className="py-2.5 text-ink-2 align-top">
                        {player.position || <span className="text-ink-3">&ndash;</span>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Phones: four columns cannot survive, so each player is a record. */}
            <div className="md:hidden flex flex-col gap-2.5">
              {node.keyPlayers.map((player, idx) => (
                <div key={idx} className="rounded border border-rule bg-raised px-3 py-2.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-[13.5px] font-semibold text-ink">{player.name}</span>
                    {player.ticker && (
                      <span className="font-mono text-[10.5px] font-bold text-accent tabular-nums shrink-0">
                        {player.ticker}
                      </span>
                    )}
                  </div>
                  <p className="text-[12.5px] leading-snug text-ink-2 mt-1.5">{player.role}</p>
                  {player.position && (
                    <>
                      <p className="label text-[9px] text-ink-3 mt-2.5 mb-0.5">Position</p>
                      <p className="text-[12.5px] leading-snug text-ink-2">{player.position}</p>
                    </>
                  )}
                </div>
              ))}
            </div>
          </Section>
        )}

        <Section title="Chokepoint / moat">
          <Prose text={node.chokepointMoat} />
        </Section>

        <Section title="Economics">
          <Prose text={node.economics} />
        </Section>

        <Section title="Risks">
          <Prose text={node.risks} />
        </Section>

        <Section
          title="Current dynamics"
          tag={
            <span
              className="label text-[9px] px-1.5 py-0.5 rounded-sm border"
              style={{ color: "#c4553d", borderColor: "#c4553d59", backgroundColor: "#c4553d1a" }}
            >
              refresh-prone
            </span>
          }
        >
          <Prose text={node.currentDynamics} />
        </Section>

        <Section title="How to track">
          <ul className="space-y-2 max-w-[68ch]">
            {node.howToTrack.map((item, idx) => (
              <li key={idx} className="flex gap-2.5 text-[14px] leading-relaxed text-ink-2">
                <span
                  className="mt-[9px] h-px w-2.5 shrink-0"
                  style={{ backgroundColor: palette.fill }}
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-7">
          <Section title="Learn more">
            <LinkList links={node.learnMore} />
          </Section>
          <Section title="Sources">
            <LinkList links={node.sources} />
          </Section>
        </div>

        {node.relationships.length > 0 && (
          <Section title="Relationships">
            <div className="flex flex-col gap-3">
              {node.relationships.map((rel, idx) => (
                <div key={idx} className="flex flex-wrap items-start gap-2.5">
                  <div className="pt-1.5">
                    <RelationshipKindBadge kind={rel.kind} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <ChipLink id={rel.to} onSelect={onSelect} />
                    {rel.note && (
                      <p className="text-[12.5px] leading-snug text-ink-3 mt-1.5 max-w-[64ch]">
                        {rel.note}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Section>
        )}
      </div>
    </article>
  );
}
