import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { getNextStudyStep } from '../../utils/studyRecommender.js';

export default function NextStepCard({ progress, summary }) {
  const recommendation = useMemo(() => getNextStudyStep(progress), [progress]);

  return (
    <section
      className="paper-card next-step-card"
      data-tone={recommendation.tone}
      aria-labelledby="next-step-title"
    >
      <div className="next-step-main">
        <div className="next-step-copy">
          <div className="next-step-kicker">
            <span className="next-step-dot" aria-hidden="true" />
            <span>Bước học tiếp theo</span>
            <span className="meta-inline-sep" aria-hidden="true">·</span>
            <span className="next-step-badge-text">{recommendation.badge}</span>
          </div>

          <h2 id="next-step-title" className="next-step-title">
            {recommendation.title}
          </h2>
          <p className="next-step-reason">{recommendation.reason}</p>
        </div>

        <div className="next-step-actions">
          <Link to={recommendation.primaryAction.to} className="btn btn-primary">
            {recommendation.primaryAction.label} →
          </Link>
          {recommendation.secondaryAction && (
            <Link to={recommendation.secondaryAction.to} className="btn btn-ghost btn-sm">
              {recommendation.secondaryAction.label}
            </Link>
          )}
        </div>
      </div>

      <div className="next-step-progress" aria-label="Tiến độ tổng thể ôn tập">
        <div className="next-step-progress-row">
          <span className="next-step-progress-label">Tiến độ ôn tập</span>
          <div
            className="next-step-progress-track"
            role="progressbar"
            aria-valuenow={summary.overallPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Tiến độ ôn tập tổng thể ${summary.overallPercent}%`}
          >
            <div
              className="next-step-progress-fill"
              style={{ width: `${Math.min(100, Math.max(0, summary.overallPercent))}%` }}
            />
          </div>
          <span className="next-step-progress-pct font-mono">{summary.overallPercent}%</span>
        </div>

        <div className="next-step-metrics meta-inline">
          <Link to="/dang-bai" className="next-step-metric-link">
            <span className="font-mono">
              {summary.masteredLessonsCount}/{summary.totalLessons}
            </span>{' '}
            dạng
          </Link>
          <span className="meta-inline-sep" aria-hidden="true">·</span>
          <Link to="/de-mau" className="next-step-metric-link">
            <span className="font-mono">
              {summary.gradedExamsCount}/{summary.totalExams}
            </span>{' '}
            đề
          </Link>
          <span className="meta-inline-sep" aria-hidden="true">·</span>
          <Link to="/luyen-tap?tab=essay" className="next-step-metric-link">
            <span className="font-mono">
              {summary.gradedEssaysCount}/{summary.totalEssays}
            </span>{' '}
            Câu 5
          </Link>
          <span className="meta-inline-sep" aria-hidden="true">·</span>
          <Link to="/on-cap-toc?tool=flashcards" className="next-step-metric-link">
            <span className="font-mono">
              {summary.knownFlashcardsCount}/{summary.totalFlashcards}
            </span>{' '}
            thẻ
          </Link>
        </div>
      </div>
    </section>
  );
}
