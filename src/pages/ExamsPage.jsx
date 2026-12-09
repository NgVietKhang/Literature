import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import ExamSelector from '../components/exams/ExamSelector.jsx';
import PassagePane from '../components/exams/PassagePane.jsx';
import RubricAnswerPane from '../components/exams/RubricAnswerPane.jsx';
import { ScorePill } from '../components/ui/index.js';
import { exams } from '../data/index.js';
import { useStudyProgress } from '../hooks/useStudyProgress.js';
import { EXAM_GROUP_META } from '../utils/vietnameseText.js';

export default function ExamsPage() {
  const { examId } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { progress, summary, markExamViewed } = useStudyProgress();

  const activeExam = exams.find((item) => item.id === examId) ?? exams[0];
  const rawCauParam = searchParams.get('cau');
  const parsedCau = Number(rawCauParam);
  const activeQuestionNum =
    Number.isInteger(parsedCau) &&
    parsedCau >= 1 &&
    parsedCau <= (activeExam?.questions.length ?? 5)
      ? parsedCau
      : 1;

  // Đánh dấu tự động "Đã xem" khi người học mở một đề mẫu
  useEffect(() => {
    if (activeExam?.id) {
      markExamViewed(activeExam.id);
    }
  }, [activeExam?.id, markExamViewed]);

  // Trạng thái dẫn chứng đang soi (gắn với exam.id để tự động xóa khi chuyển đề)
  const [inspection, setInspection] = useState(null);

  // Trên Mobile (<= 1120px): nếu vào bằng deep-link ?cau=N thì mở thẳng tab Câu hỏi & Đáp án
  const defaultMobileTab = rawCauParam ? 'questions' : 'passage';
  const [mobileTabState, setMobileTabState] = useState(() => ({
    examId: activeExam?.id ?? '',
    tab: defaultMobileTab,
  }));

  const mobileTab =
    mobileTabState.examId === activeExam?.id
      ? mobileTabState.tab
      : defaultMobileTab;

  // Ghi nhớ vị trí cuộn của từng tab trên Mobile để chuyển qua lại không mất vị trí đang đọc
  const mobileScrollRef = useRef({ passage: null, questions: null });

  const activeInspection =
    inspection && inspection.examId === activeExam?.id ? inspection : null;
  const activeAnchorIds = activeInspection?.anchorIds ?? [];

  const handleSelectExam = (nextExamId) => {
    if (!nextExamId || nextExamId === activeExam?.id) return;
    mobileScrollRef.current = { passage: null, questions: null };
    setInspection(null);
    setMobileTabState({ examId: nextExamId, tab: 'passage' });
    navigate(`/de-mau/${nextExamId}`);
  };

  const handleSelectQuestion = (num) => {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set('cau', String(num));
    setSearchParams(nextParams, { replace: true });
    if (activeInspection && activeInspection.questionNumber !== num) {
      setInspection(null);
    }
  };

  const handleMobileTabSwitch = (nextTab) => {
    if (nextTab === mobileTab) return;
    mobileScrollRef.current[mobileTab] = window.scrollY;
    setMobileTabState({ examId: activeExam.id, tab: nextTab });

    const savedY = mobileScrollRef.current[nextTab];
    if (typeof savedY === 'number') {
      window.requestAnimationFrame(() => {
        window.scrollTo({ top: savedY, behavior: 'auto' });
      });
    }
  };

  const handleInspectSegment = (question, segment) => {
    if (!activeExam || !segment?.passageAnchorIds?.length) return;

    setInspection((prev) => ({
      examId: activeExam.id,
      questionNumber: question.number,
      segmentId: segment.id,
      layerLabel: segment.layerLabel,
      points: segment.points,
      anchorIds: segment.passageAnchorIds,
      nonce: (prev?.nonce ?? 0) + 1,
    }));

    // Trên Mobile, lưu vị trí đọc ở tab Câu hỏi rồi tự chuyển sang tab Ngữ liệu để cuộn tới dẫn chứng
    if (window.innerWidth <= 1120 && mobileTab !== 'passage') {
      mobileScrollRef.current.questions = window.scrollY;
      setMobileTabState({ examId: activeExam.id, tab: 'passage' });
    }
  };

  const handleClearAnchors = () => {
    setInspection(null);
  };

  const groupMeta = EXAM_GROUP_META[activeExam?.group];
  const totalQuestionsCount = exams.reduce(
    (sum, item) => sum + item.questions.length,
    0,
  );

  return (
    <div className="editorial-stack editorial-stack--lg exams-page">
      <header className="page-header">
        <div className="page-header-row">
          <div>
            <div className="page-eyebrow">
              Phòng Soi 9 Đề mẫu Split-Pane • Đồng bộ dẫn chứng hai chiều
            </div>
            <h1 className="page-title">Phòng Soi Đề mẫu Đọc hiểu 5,0 điểm</h1>
            <p className="page-subtitle">
              Chọn 1 trong 9 đề chuẩn Sở GD&amp;ĐT TP.HCM (3 Truyện, 3 Thơ, 3 Nghị luận xã hội —{' '}
              {totalQuestionsCount} câu hỏi). Luyện theo lộ trình tự học 4 nấc, bật Bút nhớ từ khóa
              ăn điểm và bấm <strong>Soi dẫn chứng</strong> để tô sáng tức thời ngay trên ngữ liệu.
            </p>
            <div className="page-header-meta">
              <ScorePill label="Truyện" points="3 đề" tone="jade" size="sm" />
              <ScorePill label="Thơ" points="3 đề" tone="ochre" size="sm" />
              <ScorePill label="NLXH" points="3 đề" tone="vermilion" size="sm" />
              <ScorePill
                label="Đã tự chấm"
                points={`${summary.gradedExamsCount}/${summary.totalExams} đề`}
                tone={summary.gradedExamsCount > 0 ? 'jade' : 'neutral'}
                size="sm"
              />
              {groupMeta && activeExam && (
                <span className="meta-tag font-mono">
                  Đang mở: {activeExam.id} • Câu {activeQuestionNum}/5
                </span>
              )}
            </div>
          </div>
        </div>
      </header>

      <ExamSelector
        exams={exams}
        activeExam={activeExam}
        examProgressMap={progress.exams}
        onSelectExam={handleSelectExam}
      />

      {activeExam && (
        <section className="exams-workspace" aria-label="Không gian soi đề Split-Pane">
          {/* Thanh chuyển tab nhanh trên Mobile giữ nguyên vị trí đọc */}
          <div
            className="split-pane-mobile-tabs"
            role="tablist"
            aria-label="Chuyển đổi cột xem Ngữ liệu và Câu hỏi trên điện thoại"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mobileTab === 'passage'}
              className="mobile-tab-btn"
              onClick={() => handleMobileTabSwitch('passage')}
            >
              <span className="mobile-tab-title">Ngữ liệu</span>
              {activeAnchorIds.length > 0 ? (
                <span className="mobile-tab-badge" aria-label="Đang có dẫn chứng tô sáng">
                  ● Đang soi ({activeAnchorIds.length})
                </span>
              ) : (
                <span className="mobile-tab-meta font-mono">{activeExam.wordCount} chữ</span>
              )}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mobileTab === 'questions'}
              className="mobile-tab-btn"
              onClick={() => handleMobileTabSwitch('questions')}
            >
              <span className="mobile-tab-title">Câu hỏi &amp; Đáp án</span>
              <span className="mobile-tab-meta font-mono">
                Câu {activeQuestionNum}/5
              </span>
            </button>
          </div>

          <div className="split-pane" data-mobile-tab={mobileTab}>
            <div className="split-pane-left split-pane-sticky">
              <PassagePane
                key={activeExam.id}
                exam={activeExam}
                activeAnchorIds={activeAnchorIds}
                activeInspection={activeInspection}
                inspectNonce={activeInspection?.nonce ?? 0}
                onClearAnchors={handleClearAnchors}
              />
            </div>

            <div className="split-pane-right">
              <RubricAnswerPane
                exam={activeExam}
                activeQuestionNum={activeQuestionNum}
                onSelectQuestion={handleSelectQuestion}
                activeAnchorIds={activeAnchorIds}
                activeSegmentId={activeInspection?.segmentId ?? null}
                onInspectSegment={handleInspectSegment}
                onClearAnchors={handleClearAnchors}
              />
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
