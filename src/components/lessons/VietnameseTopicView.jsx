import { useState } from 'react';
import { Link } from 'react-router-dom';
import { getExamById } from '../../data/index.js';
import {
  CollapsibleSection,
  FormulaBox,
  ReadingPaper,
  ScorePill,
} from '../ui/index.js';
import { EXAM_GROUP_META } from '../../utils/vietnameseText.js';

/**
 * Hiển thị nội dung chi tiết 1 trong 4 chuyên đề Tiếng Việt Phụ lục 6 (Warm Editorial 2.0):
 * - Bản chất & Dấu hiệu nhận diện
 * - FormulaBox 2.0 (Điền sẵn ví dụ & Sao chép công thức)
 * - Tiến trình 3 tầng dọc thoáng rộng có trục nối (Vertical Editorial Flow)
 *   kèm 2 thẻ cách hiểu song song rộng rãi và nút "Tự sửa nhẩm trước / Hiện câu sửa chuẩn"
 * - Bẫy mất điểm & Liên kết tới đề mẫu có lồng ghép chuyên đề
 */
export default function VietnameseTopicView({ topic }) {
  const [selfTestMode, setSelfTestMode] = useState(false);
  const [toggledStepIds, setToggledStepIds] = useState(() => new Set());

  if (!topic) return null;

  const isErrorTopic = topic.id === 'loi-logic' || topic.id === 'cau-mo-ho';
  const subTypes = topic.subTypes ?? [];

  const relatedExams = (topic.relatedExamIds ?? [])
    .map((examId) => {
      const exam = getExamById(examId);
      if (!exam) return null;
      const matchingQuestions = exam.questions.filter(
        (q) => q.hasVietnameseTopic === topic.id,
      );
      return { exam, matchingQuestions };
    })
    .filter(Boolean);

  const isStep3Revealed = (cardKey) =>
    selfTestMode ? toggledStepIds.has(cardKey) : !toggledStepIds.has(cardKey);

  const handleToggleCardStep3 = (cardKey) => {
    setToggledStepIds((prev) => {
      const next = new Set(prev);
      if (next.has(cardKey)) {
        next.delete(cardKey);
      } else {
        next.add(cardKey);
      }
      return next;
    });
  };

  const handleToggleSelfTestAll = () => {
    setSelfTestMode((prev) => !prev);
    setToggledStepIds(new Set());
  };

  const revealActionLabel = isErrorTopic
    ? 'Hiện câu sửa chuẩn'
    : 'Hiện diễn đạt chuẩn';

  return (
    <div
      id={`vn-panel-${topic.id}`}
      role="tabpanel"
      aria-labelledby={`vn-tab-${topic.id}`}
      className="vn-topic-view"
    >
      {/* 1. Bản chất & Dấu hiệu nhận diện */}
      <div className="vn-intro-stack">
        <ReadingPaper
          eyebrow={topic.appendixRef}
          title={topic.title}
          sourceNote={topic.subtitle}
          showFontControls={false}
          headerExtra={
            <ScorePill
              label={isErrorTopic ? 'Nhận diện & Sửa câu' : 'Biện pháp tu từ'}
              tone={isErrorTopic ? 'vermilion' : 'jade'}
              size="sm"
            />
          }
        >
          <p>{topic.definition}</p>
        </ReadingPaper>

        <section
          className="lesson-cues-section"
          aria-label="Dấu hiệu nhận diện chuyên đề"
        >
          <div className="vn-cues-head">
            <h2 className="lesson-section-heading">
              Dấu hiệu nhận biết nhanh {topic.shortTitle}
            </h2>
            <span className="meta-inline font-mono">
              {topic.recognitionCues.length} dấu hiệu
            </span>
          </div>
          <ul className="bullet-list lesson-cues-list">
            {topic.recognitionCues.map((cue, idx) => (
              <li key={idx}>{cue}</li>
            ))}
          </ul>
        </section>
      </div>

      {/* 2. Hộp Công thức điền khuyết 2.0 */}
      <FormulaBox
        key={`formula-${topic.id}`}
        title={`Công thức làm bài chuyên đề ${topic.shortTitle}`}
        subtitle="Bấm vào từng vùng điền để xem gợi ý, hoặc bật “Điền sẵn ví dụ” để xem câu hoàn chỉnh."
        totalScore="1,0 điểm"
        tone={isErrorTopic ? 'vermilion' : 'jade'}
        steps={topic.formulaSteps}
      />

      {/* 3. Phân loại kiểu lỗi (`subTypes` — Lỗi logic / Câu mơ hồ) theo Tiến trình 3 tầng dọc */}
      {subTypes.length > 0 && (
        <section className="vn-flow-section" aria-labelledby="vn-subtypes-heading">
          <div className="vn-flow-section-head">
            <div className="section-heading-left">
              <span className="section-kicker">
                Tiến trình 3 bước · {subTypes.length} kiểu lỗi trọng tâm
              </span>
              <h2 id="vn-subtypes-heading" className="vn-flow-section-title">
                {topic.id === 'loi-logic'
                  ? '4 Kiểu Lỗi logic & Quy trình sửa trọn câu'
                  : '2 Kiểu Câu mơ hồ & Quy trình khử mơ hồ'}
              </h2>
            </div>

            <button
              type="button"
              className={`btn btn-sm ${
                selfTestMode ? 'btn-active' : 'btn-secondary'
              }`}
              aria-pressed={selfTestMode}
              onClick={handleToggleSelfTestAll}
            >
              {selfTestMode
                ? 'Đang ẩn Bước 3 để tự sửa nhẩm'
                : 'Tự sửa nhẩm trước (Ẩn Bước 3)'}
            </button>
          </div>

          <div className="vn-flow-list">
            {subTypes.map((st, idx) => {
              const cardKey = `subtype-${st.id}`;
              const revealed = isStep3Revealed(cardKey);

              return (
                <article key={st.id} className="paper-card vn-flow-card">
                  <header className="vn-flow-card-head">
                    <div className="vn-flow-title-row">
                      <span className="subcase-idx font-mono">0{idx + 1}</span>
                      <h3 className="vn-flow-card-title">{st.name}</h3>
                    </div>
                    <p className="vn-flow-card-desc">{st.description}</p>
                  </header>

                  <ol
                    className="vn-flow-timeline"
                    aria-label={`Tiến trình 3 bước cho ${st.name}`}
                  >
                    {/* Tầng 1: Câu gốc có lỗi */}
                    <li className="vn-tier vn-tier--source">
                      <span className="vn-tier-node font-mono" aria-hidden="true">
                        1
                      </span>
                      <div className="vn-tier-body">
                        <div className="vn-tier-label">
                          Bước 1 · Câu gốc có lỗi
                        </div>
                        <p className="vn-tier-quote">“{st.wrongSentence}”</p>
                      </div>
                    </li>

                    {/* Tầng 2: Phân tích bản chất (toàn chiều ngang) */}
                    <li className="vn-tier vn-tier--analysis">
                      <span className="vn-tier-node font-mono" aria-hidden="true">
                        2
                      </span>
                      <div className="vn-tier-body">
                        <div className="vn-tier-label">
                          Bước 2 · Phân tích bản chất
                        </div>
                        <p className="vn-tier-text">{st.diagnosis}</p>
                      </div>
                    </li>

                    {/* Tầng 3: Câu viết lại trọn vẹn + nút Tự sửa nhẩm trước / Hiện câu sửa chuẩn */}
                    <li className="vn-tier vn-tier--fixed">
                      <span className="vn-tier-node font-mono" aria-hidden="true">
                        3
                      </span>
                      <div className="vn-tier-body">
                        <div className="vn-tier-label-row">
                          <span className="vn-tier-label">
                            Bước 3 · Câu viết lại trọn vẹn
                          </span>
                          <button
                            type="button"
                            className="vn-reveal-toggle"
                            aria-expanded={revealed}
                            onClick={() => handleToggleCardStep3(cardKey)}
                          >
                            {revealed ? 'Tự sửa nhẩm trước' : revealActionLabel}
                          </button>
                        </div>

                        {revealed ? (
                          <div className="vn-fixed-surface">
                            <p className="vn-tier-quote vn-tier-quote--good">
                              “{st.fixedSentence}”
                            </p>
                            {st.explanation && (
                              <p className="vn-fixed-note">
                                <strong>Nguyên tắc sửa:</strong> {st.explanation}
                              </p>
                            )}
                          </div>
                        ) : (
                          <div className="vn-self-test-prompt">
                            <p>
                              Hãy thử tự sửa nhẩm câu gốc ở Bước 1 theo phân tích ở
                              Bước 2, rồi đối chiếu đáp án chuẩn.
                            </p>
                            <button
                              type="button"
                              className="btn btn-secondary btn-sm"
                              onClick={() => handleToggleCardStep3(cardKey)}
                            >
                              {revealActionLabel}
                            </button>
                          </div>
                        )}
                      </div>
                    </li>
                  </ol>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* 4. Ví dụ chuẩn ba-rem (`examples`) theo Tiến trình 3 tầng dọc */}
      <section className="vn-flow-section" aria-labelledby="vn-examples-heading">
        <div className="vn-flow-section-head">
          <div className="section-heading-left">
            <span className="section-kicker">
              Tiến trình 3 bước · {topic.examples.length} ví dụ chuẩn ba-rem
            </span>
            <h2 id="vn-examples-heading" className="vn-flow-section-title">
              Từ ngữ liệu gốc đến diễn đạt trọn điểm
            </h2>
          </div>

          {subTypes.length === 0 && (
            <button
              type="button"
              className={`btn btn-sm ${
                selfTestMode ? 'btn-active' : 'btn-secondary'
              }`}
              aria-pressed={selfTestMode}
              onClick={handleToggleSelfTestAll}
            >
              {selfTestMode
                ? 'Đang ẩn Bước 3 để tự nhẩm'
                : 'Tự sửa nhẩm trước (Ẩn Bước 3)'}
            </button>
          )}
        </div>

        <div className="vn-flow-list">
          {topic.examples.map((ex, idx) => {
            const cardKey = `example-${ex.id}`;
            const revealed = isStep3Revealed(cardKey);
            const hasInterpretations =
              Array.isArray(ex.interpretations) && ex.interpretations.length > 0;
            const modelLines = String(ex.modelAnswer ?? '')
              .split('\n')
              .map((line) => line.trim())
              .filter(Boolean);

            return (
              <article key={ex.id} className="paper-card vn-flow-card">
                <header className="vn-flow-card-head">
                  <div className="vn-flow-title-row">
                    <span className="subcase-idx font-mono">
                      VD {String(idx + 1).padStart(2, '0')}
                    </span>
                    {ex.source && (
                      <h3 className="vn-flow-example-source">{ex.source}</h3>
                    )}
                  </div>
                </header>

                <ol
                  className="vn-flow-timeline"
                  aria-label={`Tiến trình 3 bước cho ví dụ ${idx + 1}`}
                >
                  {/* Tầng 1: Câu gốc / Ngữ liệu gốc (Lora lớn thoáng) */}
                  <li className="vn-tier vn-tier--source">
                    <span className="vn-tier-node font-mono" aria-hidden="true">
                      1
                    </span>
                    <div className="vn-tier-body">
                      <div className="vn-tier-label">
                        {isErrorTopic
                          ? 'Bước 1 · Câu gốc có lỗi'
                          : 'Bước 1 · Ngữ liệu gốc'}
                      </div>
                      <p className="vn-tier-quote">“{ex.original}”</p>
                    </div>
                  </li>

                  {/* Tầng 2: Phân tích bản chất (toàn chiều ngang + 2 thẻ song song nếu có interpretations) */}
                  <li className="vn-tier vn-tier--analysis">
                    <span className="vn-tier-node font-mono" aria-hidden="true">
                      2
                    </span>
                    <div className="vn-tier-body">
                      <div className="vn-tier-label">
                        {hasInterpretations
                          ? 'Bước 2 · Phân tích & Tách 2 cách hiểu'
                          : 'Bước 2 · Phân tích bản chất'}
                      </div>

                      {hasInterpretations && (
                        <div className="vn-interpretations-grid">
                          {ex.interpretations.map((interp, iIdx) => (
                            <div key={iIdx} className="vn-interpretation-card">
                              <span className="vn-interpretation-num font-mono">
                                Cách hiểu {iIdx + 1}
                              </span>
                              <p>{interp}</p>
                            </div>
                          ))}
                        </div>
                      )}

                      <ul className="bullet-list vn-analysis-list">
                        {ex.analysisSteps.map((step, sIdx) => (
                          <li key={sIdx}>{step}</li>
                        ))}
                      </ul>
                    </div>
                  </li>

                  {/* Tầng 3: Câu viết lại ăn điểm / Diễn đạt trọn điểm + Tự sửa nhẩm */}
                  <li className="vn-tier vn-tier--fixed">
                    <span className="vn-tier-node font-mono" aria-hidden="true">
                      3
                    </span>
                    <div className="vn-tier-body">
                      <div className="vn-tier-label-row">
                        <span className="vn-tier-label">
                          {isErrorTopic
                            ? 'Bước 3 · Câu viết lại trọn vẹn'
                            : 'Bước 3 · Diễn đạt ăn trọn điểm'}
                        </span>
                        <button
                          type="button"
                          className="vn-reveal-toggle"
                          aria-expanded={revealed}
                          onClick={() => handleToggleCardStep3(cardKey)}
                        >
                          {revealed ? 'Tự sửa nhẩm trước' : revealActionLabel}
                        </button>
                      </div>

                      {revealed ? (
                        <div className="vn-fixed-surface">
                          <div className="vn-model-lines">
                            {modelLines.map((line, lIdx) => (
                              <p
                                key={lIdx}
                                className={
                                  line.startsWith('+')
                                    ? 'vn-model-line vn-model-line--sub'
                                    : 'vn-model-line'
                                }
                              >
                                {line}
                              </p>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <div className="vn-self-test-prompt">
                          <p>
                            {isErrorTopic
                              ? 'Hãy tự nhẩm câu viết lại rõ nghĩa, đúng logic trước khi đối chiếu đáp án chuẩn.'
                              : 'Hãy tự nhẩm đủ 3 lớp ý (chỉ ra biểu hiện, tác dụng nghệ thuật/nội dung, thái độ tác giả) trước khi đối chiếu.'}
                          </p>
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            onClick={() => handleToggleCardStep3(cardKey)}
                          >
                            {revealActionLabel}
                          </button>
                        </div>
                      )}
                    </div>
                  </li>
                </ol>
              </article>
            );
          })}
        </div>
      </section>

      {/* 5. Bẫy mất điểm cần tránh */}
      <CollapsibleSection
        key={`pitfalls-${topic.id}`}
        title={`Bẫy mất điểm cần tránh ở chuyên đề ${topic.shortTitle}`}
        subtitle={`${topic.pitfalls.length} lỗi thí sinh thường mắc khi gặp câu Phụ lục 6`}
        defaultOpen
        badge={<ScorePill label="Cảnh báo" tone="vermilion" size="sm" />}
      >
        <ul className="bullet-list lesson-pitfalls-list">
          {topic.pitfalls.map((pitfall, idx) => (
            <li key={idx}>{pitfall}</li>
          ))}
        </ul>
      </CollapsibleSection>

      {/* 6. Đề mẫu có lồng ghép chuyên đề */}
      {relatedExams.length > 0 && (
        <section
          className="paper-card editorial-stack"
          aria-labelledby="vn-related-exams-heading"
        >
          <div className="subcases-header">
            <div>
              <span className="section-kicker">Thực chiến trong bộ 9 đề mẫu</span>
              <h2 id="vn-related-exams-heading" className="subcases-title">
                Đề mẫu có lồng ghép chuyên đề {topic.shortTitle} ({relatedExams.length}{' '}
                đề)
              </h2>
            </div>
            <Link to="/de-mau" className="btn btn-ghost btn-sm">
              Mở Phòng Soi đề →
            </Link>
          </div>

          <div className="related-exams-grid">
            {relatedExams.map(({ exam, matchingQuestions }) => {
              const groupMeta = EXAM_GROUP_META[exam.group];
              const firstQ = matchingQuestions[0];
              const targetUrl = firstQ
                ? `/de-mau/${exam.id}?cau=${firstQ.number}`
                : `/de-mau/${exam.id}`;
              return (
                <Link key={exam.id} to={targetUrl} className="related-exam-card">
                  <div className="related-exam-top">
                    <span className="related-exam-group">
                      {groupMeta?.shortLabel ?? exam.group}
                    </span>
                    <span className="related-exam-words font-mono">
                      {exam.wordCount} chữ
                    </span>
                  </div>
                  <h3 className="related-exam-title">{exam.title}</h3>
                  <p className="related-exam-sub">{exam.subGenre}</p>
                  {firstQ && (
                    <p className="related-exam-prompt">
                      <strong>Câu {firstQ.number}:</strong> {firstQ.prompt}
                    </p>
                  )}
                  <div className="related-exam-questions">
                    {matchingQuestions.map((q) => (
                      <ScorePill
                        key={q.number}
                        label={`Câu ${q.number} · ${topic.shortTitle}`}
                        points={q.points}
                        tone={q.level}
                        size="sm"
                      />
                    ))}
                  </div>
                  <span className="related-exam-cta">
                    Soi câu {firstQ?.number ?? ''} trong ngữ liệu →
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
