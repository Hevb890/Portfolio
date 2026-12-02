import { useEffect, useRef } from "react";
import { KIND_LABEL } from "@/components/graph/DetailLayer";
import type { DetailItem, GraphNode } from "@/types/portfolio";
import s from "../experience.module.css";
import { getHubOverview, getTopTechnologies } from "@/lib/projects";
import { externalLinkProps, isSafeUrl } from "@/lib/url";

interface InfoCardProps {
  nodes: readonly GraphNode[];
  node: GraphNode;
  neighbors: readonly GraphNode[];
  /** Currently selected detail item of `node`, if any. */
  detail: DetailItem | null;
  onSelect: (id: string) => void;
  onSelectDetail: (id: string | null) => void;
  onOpenProjects: () => void;
}

export function InfoCard({ nodes, node, neighbors, detail, onSelect, onSelectDetail, onOpenProjects }: InfoCardProps) {
  const cardRef = useRef<HTMLElement>(null);

  // The card scrolls, so return to the top whenever its content changes.
  useEffect(() => {
    cardRef.current?.scrollTo({ top: 0 });
  }, [node.id, detail?.id]);

  if (detail) {
    const detailUrl = detail.url && isSafeUrl(detail.url) ? detail.url : null;

    return (
      <section ref={cardRef} className={s.card} tabIndex={0} aria-live="polite" aria-labelledby="node-title">
        <small className={s.cardKicker}>{KIND_LABEL[detail.kind]} · {detail.year}</small>
        <h2 id="node-title" className={s.cardTitle}>{detail.title}</h2>
        <p className={s.cardMeta}>{detail.venue}</p>
        <p className={s.cardText}>{detail.summary}</p>
        {detail.awards?.length ? (
          <>
            <p className={s.sectionLabel}>Awards</p>
            <ul className={s.awards}>
              {detail.awards.map((award) => (
                <li key={award} className={s.award}>{award}</li>
              ))}
            </ul>
          </>
        ) : null}
        <div className={s.links}>
          {detailUrl ? (
            <a className={s.linkPrimary} href={detailUrl} {...externalLinkProps(detailUrl)}>Read →</a>
          ) : null}
          <button type="button" className={s.linkButton} onClick={() => onSelectDetail(null)}>
            ← Back to {node.label}
          </button>
        </div>
      </section>
    );
  }

  const overview = node.kind === "projectsHub" ? getHubOverview(nodes, node) : null;
  const technologies = node.collection ? getTopTechnologies(node.collection, 8) : (overview?.technologies ?? null);
  const contacts = node.contacts?.filter((contact) => isSafeUrl(contact.url)) ?? [];
  const details = node.details ?? [];
  return (
    <section ref={cardRef} className={s.card} tabIndex={0} aria-live="polite" aria-labelledby="node-title">
      <small className={s.cardKicker}>{node.label}</small>
      <h2 id="node-title" className={s.cardTitle}>{node.title}</h2>
      <p className={s.cardText}>{node.summary}</p>
      {node.metrics?.length ? (
        <dl className={s.metrics}>
          {node.metrics.map((metric) => (
            <div key={metric.label} className={s.metric}>
              <dt>{metric.label}</dt>
              <dd>{metric.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}
      {contacts.length > 0 ? (
        <>
          <p className={s.sectionLabel}>Get in touch</p>
          <div className={s.links} style={{ marginBottom: 12 }}>
            {contacts.map((contact, index) => (
              <a
                key={contact.url}
                className={index === 0 ? s.linkPrimary : s.linkButton}
                href={contact.url}
                {...externalLinkProps(contact.url)}
              >
                {contact.label} {contact.url.startsWith("http") ? "↗" : "→"}
              </a>
            ))}
          </div>
        </>
      ) : null}
      {technologies ? (
        <>
          <p className={s.sectionLabel}>Technologies used</p>
          <ul className={s.tech}>
            {technologies.top.map((tech) => (
              <li key={tech} className={s.techChip}>{tech}</li>
            ))}
            {technologies.remaining > 0 && <li className={s.techChip}>+{technologies.remaining} more</li>}
          </ul>
            {node.collection ? (
              <div className={s.links} style={{ margin: "12px 0" }}>
                <button type="button" className={s.linkPrimary} aria-haspopup="dialog" onClick={onOpenProjects}>
                  Open projects →
                </button>
              </div>
            ) : null}
        </>
      ) : null}
      {details.length ? (
        <>
            <p className={s.sectionLabel}>Explore</p>
            <div className={s.links}>
              {details.map((item) => (
                <button key={item.id} type="button" className={s.linkButton} onClick={() => onSelectDetail(item.id)}>
                  {item.label}
                </button>
              ))}
            </div>
        </>
      ) : null}
      {neighbors.length > 0 && (
        <div className={s.links} style={{ marginTop: details.length ? 12 : 0 }}>
          {neighbors.map((neighbor) => (
            <button key={neighbor.id} type="button" className={s.linkButton} onClick={() => onSelect(neighbor.id)}>
              → {neighbor.title}
            </button>
          ))}
        </div>
      )}
    </section>
  );
}