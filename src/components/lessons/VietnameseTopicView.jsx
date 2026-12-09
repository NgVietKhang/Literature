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
 * Hiển thị nội dung chi tiết 1 trong 4 chuyên đề Tiếng Việt Phụ lục 6:
 * - Bản chất & Dấu hiệu nhận diện
 * - Công thức điền khuyết tương tác (FormulaBox)
 * - Sơ đồ 3 bước trực quan cho từng kiểu lỗi (`subTypes` — Lỗi logic / Câu mơ hồ)
 * - Sơ đồ 3 bước trực quan cho từng ví dụ (`examples`, tách song song 2 cách hiểu khi có `interpretations`)
 * - Bẫy mất điểm & Liên kết tới đề mẫu có lồng ghép chuyên đề
 */
export default function VietnameseTopicView({ topic }) {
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

  return (
    <div
      key={topic.id}
      id={`vn-panel-${topic.id}`}
      role="tabpanel"
      aria-labelledby={`vn-tab-${topic.id}`}
      className="editorial-stack editorial-stack--lg"
    >
      {/* 1. Bản chất & Dấu hiệu nhận diện */}
      <div className="editorial-stack">
        <ReadingPaper
          eyebrow={topic.appendixRef}
          title={topic.title}
          sourceNote={topic.subtitle}
          showFontControls={false}
          headerExtra={
            <ScorePill
              label={isErrorTopic ? 'Nhận diện & Sửa trọn câu' : 'Biện pháp tu từ'}
              tone={isErrorTopic ? 'vermilion' : 'jade'}
              size="sm"
            />
          }
        >
          <p>{topic.definition}</p>
        </ReadingPaper>

        <section className="paper-card editorial-stack" aria-label="Dấu hiệu nhận diện chuyên đề">
          <div className="subcases-header">
            <div>
              <span className="section-kicker">Nhận diện trong phòng thi</span>
              <h3 className="subcases-title">
                Dấu hiệu nhận biết nhanh {topic.shortTitle}
              </h3>
            </div>
            <span className="meta-tag font-mono">
              {topic.recognitionCues.length} dấu hiệu
            </span>
          </div>
          <ul className="bullet-list">
            {topic.recognitionCues.map((cue, idx) => (
              <li key={idx}>{cue}</li>
            ))}
          </ul>
        </section>
      </div>

      {/* 2. Hộp Công thức điền khuyết tương tác */}
      <FormulaBox
        key={`formula-${topic.id}`}
        title={`Công thức làm bài chuyên đề ${topic.shortTitle}`}
        subtitle="Nhấn vào từng ô [vùng điền] để xem gợi ý và ví dụ thay thế đạt trọn điểm ba-rem."
        totalScore="1,0 điểm"
        tone={isErrorTopic ? 'vermilion' : 'jade'}
        steps={topic.formulaSteps}
      />

      {/* 3. Trực quan hóa từng kiểu lỗi (`subTypes`) theo sơ đồ 3 bước */}
      {subTypes.length > 0 && (
        <section className="section-block" aria-labelledby="vn-subtypes-heading">
          <div className="section-heading">
            <div className="section-heading-left">
              <span className="section-kicker">
                Sơ đồ 3 bước • Phân loại {subTypes.length} kiểu lỗi trọng tâm
              </span>
              <h2 id="vn-subtypes-heading">
                {topic.id === 'loi-logic'
                  ? '4 Kiểu Lỗi logic & Quy trình sửa trọn câu'
                  : '2 Kiểu Câu mơ hồ & Quy trình khử mơ hồ'}
              </h2>
            </div>
            <ScorePill label={`${subTypes.length} kiểu lỗi`} tone="vermilion" size="sm" />
          </div>

          <div className="editorial-stack">
            {subTypes.map((st, idx) => (
              <article key={st.id} className="paper-card flow-card">
                <div className="flow-card-head">
                  <div className="flow-card-title-row">
                    <span className="subcase-idx font-mono">0{idx + 1}</span>
                    <h3>{st.name}</h3>
                  </div>
                  <p className="text-secondary flow-card-desc">{st.description}</p>
                </div>

                <div className="three-step-flow" aria-label={`Sơ đồ 3 bước cho ${st.name}`}>
                  <div className="flow-step flow-step--source">
                    <div className="flow-step-badge">Bước 1 • Câu gốc có lỗi</div>
                    <p className="flow-step-quote">“{st.wrongSentence}”</p>
                  </div>

                  <div className="flow-arrow" aria-hidden="true">
                    →
                  </div>

                  <div className="flow-step flow-step--analysis">
                    <div className="flow-step-badge">Bước 2 • Phân tích bản chất</div>
                    <p className="flow-step-text">{st.diagnosis}</p>
                  </div>

                  <div className="flow-arrow" aria-hidden="true">
                    →
                  </div>

                  <div className="flow-step flow-step--fixed">
                    <div className="flow-step-badge">Bước 3 • Câu viết lại trọn vẹn</div>
                    <p className="flow-step-quote flow-step-quote--good">
                      “{st.fixedSentence}”
                    </p>
                    {st.explanation && (
                      <p className="flow-step-note">
                        <strong>Nguyên tắc sửa:</strong> {st.explanation}
                      </p>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* 4. Trực quan hóa các ví dụ mẫu (`examples`) theo sơ đồ 3 bước */}
      <section className="section-block" aria-labelledby="vn-examples-heading">
        <div className="section-heading">
          <div className="section-heading-left">
            <span className="section-kicker">
              Sơ đồ 3 bước • Phân tích ngữ liệu mẫu ({topic.examples.length} ví dụ)
            </span>
            <h2 id="vn-examples-heading">
              Ví dụ chuẩn ba-rem: Từ câu gốc đến diễn đạt trọn điểm
            </h2>
          </div>
        </div>

        <div className="editorial-stack">
          {topic.examples.map((ex, idx) => {
            const hasInterpretations =
              Array.isArray(ex.interpretations) && ex.interpretations.length > 0;
            const modelLines = String(ex.modelAnswer ?? '')
              .split('\n')
              .map((line) => line.trim())
              .filter(Boolean);

            return (
              <article key={ex.id} className="paper-card flow-card">
                <div className="flow-card-head">
                  <div className="flow-card-title-row">
                    <span className="subcase-idx font-mono">
                      VD {String(idx + 1).padStart(2, '0')}
                    </span>
                    {ex.source && (
                      <span className="flow-example-source">{ex.source}</span>
                    )}
                  </div>
                </div>

                <div className="three-step-flow three-step-flow--example">
                  {/* Bước 1: Câu gốc */}
                  <div className="flow-step flow-step--source">
                    <div className="flow-step-badge">
                      {isErrorTopic
                        ? 'Bước 1 • Câu gốc có lỗi'
                        : 'Bước 1 • Ngữ liệu gốc'}
                    </div>
                    <p className="flow-step-quote">“{ex.original}”</p>
                  </div>

                  <div className="flow-arrow" aria-hidden="true">
                    →
                  </div>

                  {/* Bước 2: Phân tích bản chất / 2 cách hiểu */}
                  <div className="flow-step flow-step--analysis">
                    <div className="flow-step-badge">
                      {hasInterpretations
                        ? 'Bước 2 • Phân tích & Tách 2 cách hiểu'
                        : 'Bước 2 • Phân tích bản chất'}
                    </div>

                    {hasInterpretations && (
                      <div className="interpretations-split">
                        {ex.interpretations.map((interp, iIdx) => (
                          <div key={iIdx} className="interpretation-box">
                            <span className="interpretation-num font-mono">
                              Nghĩa {iIdx + 1}
                            </span>
                            <p>{interp}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    <ul className="bullet-list flow-analysis-list">
                      {ex.analysisSteps.map((step, sIdx) => (
                        <li key={sIdx}>{step}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="flow-arrow" aria-hidden="true">
                    →
                  </div>

                  {/* Bước 3: Câu viết lại trọn vẹn / Diễn đạt ăn điểm */}
                  <div className="flow-step flow-step--fixed">
                    <div className="flow-step-badge">
                      {isErrorTopic
                        ? 'Bước 3 • Câu viết lại trọn vẹn'
                        : 'Bước 3 • Diễn đạt ăn trọn điểm'}
                    </div>
                    <div className="flow-model-lines">
                      {modelLines.map((line, lIdx) => (
                        <p
                          key={lIdx}
                          className={
                            line.startsWith('+')
                              ? 'flow-model-line flow-model-line--sub'
                              : 'flow-model-line'
                          }
                        >
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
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
        <ul className="bullet-list">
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
              <h3 id="vn-related-exams-heading" className="subcases-title">
                Đề mẫu có lồng ghép chuyên đề {topic.shortTitle} ({relatedExams.length} đề)
              </h3>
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
                    <ScorePill
                      label={groupMeta?.shortLabel ?? exam.group}
                      tone={groupMeta?.tone ?? 'neutral'}
                      size="sm"
                    />
                    <span className="meta-tag font-mono">{exam.wordCount} chữ</span>
                  </div>
                  <h4 className="related-exam-title">{exam.title}</h4>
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
                        label={`Câu ${q.number} • ${topic.shortTitle}`}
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
