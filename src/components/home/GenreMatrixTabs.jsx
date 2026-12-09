import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  findExamsForMatrixGenre,
  GENRE_META,
} from '../../utils/vietnameseText.js';

const SHORT_TAB_LABELS = {
  'tieu-thuyet': 'Tiểu thuyết',
  'truyen-ngan': 'Truyện ngắn',
  'truyen-truyen-ki': 'Truyền kì',
  tho: 'Thơ',
  'nghi-luan-xa-hoi': 'NLXH',
};

export default function GenreMatrixTabs({ matrixGenres, excludedNote, exams }) {
  const [activeGenreId, setActiveGenreId] = useState(
    matrixGenres[0]?.id ?? 'tieu-thuyet',
  );

  const activeGenre =
    matrixGenres.find((item) => item.id === activeGenreId) ?? matrixGenres[0];
  const groupMeta = GENRE_META[activeGenre?.group] ?? GENRE_META.chung;
  const relatedExams = activeGenre ? findExamsForMatrixGenre(activeGenre, exams) : [];

  return (
    <section className="section-block" aria-labelledby="sec-matrix-genres">
      <div className="section-heading">
        <div className="section-heading-left">
          <span className="section-kicker">02 · Ma trận ngữ liệu Sở GD&amp;ĐT TP.HCM</span>
          <h2 id="sec-matrix-genres">5 Thể loại trọng tâm ngoài SGK (≤ 700 chữ)</h2>
        </div>
        <Link to="/tieng-viet" className="btn btn-ghost btn-sm">
          Phụ lục 6 Tiếng Việt →
        </Link>
      </div>

      {/* Dòng chú thích tinh tế về Không thi Hài kịch & Phụ lục 6 */}
      <div className="editorial-note genre-exclusion-note" role="note">
        <div className="genre-exclusion-content">
          <div className="genre-exclusion-headline">
            <span className="editorial-note-label">
              Không thi Hài kịch · Có thể lồng 1 câu Tiếng Việt Phụ lục 6
            </span>
          </div>
          <p className="genre-exclusion-text">{excludedNote}</p>
        </div>
      </div>

      <div className="paper-card genre-matrix-card">
        {/* Thanh 5 Tab chọn gọn */}
        <div
          className="segmented-tabs genre-tabs-bar"
          role="tablist"
          aria-label="5 thể loại ngữ liệu trọng tâm TP.HCM"
        >
          {matrixGenres.map((genreItem, idx) => {
            const isSelected = genreItem.id === activeGenre?.id;
            const shortLabel = SHORT_TAB_LABELS[genreItem.id] ?? genreItem.name;
            return (
              <button
                key={genreItem.id}
                type="button"
                role="tab"
                id={`genre-tab-${genreItem.id}`}
                aria-selected={isSelected}
                aria-controls={`genre-panel-${genreItem.id}`}
                className="segmented-tab genre-tab-btn"
                onClick={() => setActiveGenreId(genreItem.id)}
              >
                <span className="genre-tab-num font-mono">0{idx + 1}</span>
                <span>{shortLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Khung chi tiết thể loại đang chọn */}
        {activeGenre && (
          <div
            key={activeGenre.id}
            id={`genre-panel-${activeGenre.id}`}
            role="tabpanel"
            aria-labelledby={`genre-tab-${activeGenre.id}`}
            className="genre-panel panel-reveal"
          >
            <div className="genre-panel-head">
              <div className="meta-inline">
                <span className={`meta-inline-item meta-inline-item--${groupMeta.tone}`}>
                  Nhóm {groupMeta.label}
                </span>
                <span className="meta-inline-sep" aria-hidden="true">·</span>
                <span className="meta-inline-item font-mono">
                  {activeGenre.linkedLessonIds.length} dạng câu hỏi áp dụng
                </span>
              </div>
              <h3 className="genre-panel-title">{activeGenre.name}</h3>
              <p className="genre-panel-desc">{activeGenre.description}</p>
            </div>

            <div className="genre-signals-block">
              <div className="genre-signals-label">Tín hiệu ra đề cần bắt nhanh</div>
              <ul className="bullet-list">
                {activeGenre.keySignals.map((signal, sIdx) => (
                  <li key={sIdx}>{signal}</li>
                ))}
              </ul>
            </div>

            <div className="genre-panel-footer">
              <Link
                to={`/dang-bai?genre=${activeGenre.group}`}
                className="btn btn-secondary btn-sm"
              >
                Xem dạng bài {groupMeta.label} →
              </Link>

              {relatedExams.length > 0 && (
                <div className="genre-related-exams">
                  <span className="genre-related-label">Đề mẫu tương ứng:</span>
                  <div className="genre-related-links">
                    {relatedExams.map((exam) => (
                      <Link
                        key={exam.id}
                        to={`/de-mau/${exam.id}`}
                        className="genre-exam-link"
                        title={`${exam.title} (${exam.subGenre})`}
                      >
                        {exam.title} →
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
