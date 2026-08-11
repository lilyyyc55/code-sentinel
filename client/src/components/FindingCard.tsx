import type { Finding } from "../../../server/types/index.ts";

interface FindingCardProps {
  finding: Finding;
}

export default function FindingCard({ finding }: FindingCardProps) {
  return (
    <div className={`finding-card finding-card--${finding.severity}`}>
      <div className="finding-card__header">
        <h3 className="finding-card__name">{finding.name}</h3>
        <span className={`finding-card__badge finding-card__badge--${finding.severity}`}>
          {finding.severity}
        </span>
      </div>
      {finding.owasp_category && (
        <p className="finding-card__category">{finding.owasp_category}</p>
      )}
      <p className="finding-card__explanation">{finding.explanation}</p>
      <div className="finding-card__fix">{finding.fix}</div>
    </div>
  );
}
