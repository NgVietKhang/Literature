import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import ExamSelector from '../components/exams/ExamSelector.jsx';
import PassagePane from '../components/exams/PassagePane.jsx';
import RubricAnswerPane from '../components/exams/RubricAnswerPane.jsx';
import { exams } from '../data/index.js';
import { useReadingPreferences } from '../hooks/useReadingPreferences.js';
import { useStudyProgress } from '../hooks/useStudyProgress.js';

function isEditableElement(target) {
  if (!target || typeof target !== 'object') return false;
  const tag = target.tagName?.toLowerCase();
  if (tag === 'input' || tag === 'textarea' || tag === 'select') return true;
  if (target.isContentEditable) return true;
  return Boolean(target.closest?.('[contenteditable="true"]'));
}

export default function ExamsPage() {
  const { examId } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { progress, markExamViewed } = useStudyProgress();
  const { focusMode, toggleFocusMode } = useReadingPreferences();

  const activeExam = exams.find((item) => item.id === examId) ?? exams[0];
  const rawCauParam = searchParams.get('cau');
  const parsedCau = Number(rawCauParam);
  const questionCount = activeExam?.questions.length ?? 5;
  const activeQuestionNum =
    Number.isInteger(parsedCau) && parsedCau >= 1 && parsedCau <= questionCount
      ? parsedCau
      : 1;

  // Đánh dấu tự động "Đã xem" khi người học mở một đề mẫu
  useEffect(() => {
    if (activeExam?.id) {
      markExamViewed(activeExam.id);
    }
  }, [activeExam?.id, markExamViewed]);

  // Trạng thái Bút nhớ từ khóa & Xem đủ 5 câu (đồng bộ với phím tắt 1–5 và H)
  const [showKeywords, setShowKeywords] = useState(true);
  const [showAllState, setShowAllState] = useState({
    examId: activeExam?.id ?? '',
    enabled: false,
  });
  const showAllQuestions =
    showAllState.examId === activeExam?.id ? showAllState.enabled : false;

  const setShowAllQuestions = useCallback(
    (next) => {
      setShowAllState((prev) => {
        const currentVal =
          prev.examId === (activeExam?.id ?? '') ? prev.enabled : false;
        const resolved = typeof next === 'function' ? next(currentVal) : Boolean(next);
        return { examId: activeExam?.id ?? '', enabled: resolved };
      });
    },
    [activeExam?.id],
  );

  // Trạng thái dẫn chứng đang soi (gắn với exam.id để tự động xóa khi chuyển đề)
  const [inspection, setInspection] = useState(null);

  // Trên Mobile (<= 1120px): nếu vào bằng deep-link ?cau=N thì mở thẳng tab Câu hỏi & Đáp án
  const defaultMobileTab = rawCauParam ? 'questions' : 'passage';
  const [mobileTabState, setMobileTabState] = useState(() => ({
    examId: activeExam?.id ?? '',
    tab: defaultMobileTab,
  }));
  const [mobileReturnState, setMobileReturnState] = useState(null);

  const mobileTab =
    mobileTabState.examId === activeExam?.id
      ? mobileTabState.tab
      : defaultMobileTab;

  // Ghi nhớ vị trí cuộn của từng tab trên Mobile để chuyển qua lại không mất vị trí đang đọc
  const mobileScrollRef = useRef({ passage: null, questions: null });

  const activeInspection =
    inspection && inspection.examId === activeExam?.id ? inspection : null;
  const activeAnchorIds = activeInspection?.anchorIds ?? [];
  const mobileReturnQuestionNum =
    mobileReturnState && mobileReturnState.examId === activeExam?.id
      ? mobileReturnState.questionNumber
      : null;

  const handleSelectExam = useCallback(
    (nextExamId) => {
      if (!nextExamId || nextExamId === activeExam?.id) return;
      mobileScrollRef.current = { passage: null, questions: null };
      setInspection(null);
      setMobileReturnState(null);
      setShowAllState({ examId: nextExamId, enabled: false });
      setMobileTabState({ examId: nextExamId, tab: 'passage' });
      navigate(`/de-mau/${nextExamId}`);
    },
    [activeExam?.id, navigate],
  );

  const handleSelectQuestion = useCallback(
    (num) => {
      const nextParams = new URLSearchParams(searchParams);
      nextParams.set('cau', String(num));
      setSearchParams(nextParams, { replace: true });
      setShowAllQuestions(false);
      setInspection((prev) =>
        prev && prev.examId === activeExam?.id && prev.questionNumber !== num
          ? null
          : prev,
      );
    },
    [activeExam?.id, searchParams, setSearchParams, setShowAllQuestions],
  );

  const handleMobileTabSwitch = useCallback(
    (nextTab) => {
      if (!activeExam || nextTab === mobileTab) return;
      mobileScrollRef.current[mobileTab] = window.scrollY;
      setMobileTabState({ examId: activeExam.id, tab: nextTab });
      if (nextTab === 'questions') {
        setMobileReturnState(null);
      }

      const savedY = mobileScrollRef.current[nextTab];
      if (typeof savedY === 'number') {
        window.requestAnimationFrame(() => {
          window.scrollTo({ top: savedY, behavior: 'auto' });
        });
      }
    },
    [activeExam, mobileTab],
  );

  const handleInspectSegment = useCallback(
    (question, segment) => {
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

      // Trên Mobile, lưu vị trí đọc ở tab Câu hỏi rồi tự chuyển sang tab Ngữ liệu và hiện nút quay lại Câu N
      if (window.innerWidth <= 1120 && mobileTab !== 'passage') {
        mobileScrollRef.current.questions = window.scrollY;
        setMobileReturnState({
          examId: activeExam.id,
          questionNumber: question.number,
        });
        setMobileTabState({ examId: activeExam.id, tab: 'passage' });
      }
    },
    [activeExam, mobileTab],
  );

  const handleClearAnchors = useCallback(() => {
    setInspection(null);
    setMobileReturnState(null);
  }, []);

  const handleReturnToQuestionMobile = useCallback(() => {
    if (mobileReturnQuestionNum && mobileReturnQuestionNum !== activeQuestionNum) {
      handleSelectQuestion(mobileReturnQuestionNum);
    }
    handleMobileTabSwitch('questions');
  }, [
    activeQuestionNum,
    handleMobileTabSwitch,
    handleSelectQuestion,
    mobileReturnQuestionNum,
  ]);

  // Phím tắt thông minh: 1–5 nhảy Câu 1–5, H bật/tắt Bút nhớ, F bật/tắt Tập trung
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (isEditableElement(event.target)) return;
      if (document.querySelector('[role="dialog"]')) return;

      const key = event.key;
      if (key >= '1' && key <= String(questionCount)) {
        const num = Number(key);
        event.preventDefault();
        handleSelectQuestion(num);
        return;
      }

      const lower = key.toLowerCase();
      if (lower === 'h') {
        event.preventDefault();
        setShowKeywords((prev) => !prev);
        return;
      }

      if (lower === 'f') {
        event.preventDefault();
        toggleFocusMode();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleSelectQuestion, questionCount, toggleFocusMode]);

  const showMobileReturnFab =
    mobileTab === 'passage' &&
    Boolean(mobileReturnQuestionNum) &&
    activeAnchorIds.length > 0;

  return (
    <div className="exams-page">
      <h1 className="sr-only">
        Phòng Soi Đề mẫu Đọc hiểu 5,0 điểm
        {activeExam ? ` — ${activeExam.title}` : ''}
      </h1>

      <ExamSelector
        exams={exams}
        activeExam={activeExam}
        examProgressMap={progress.exams}
        onSelectExam={handleSelectExam}
        focusMode={focusMode}
        onToggleFocusMode={toggleFocusMode}
      />

      {activeExam && (
        <section
          className="exams-workspace"
          aria-label="Không gian soi đề Split-Pane"
        >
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
                <span
                  className="mobile-tab-badge"
                  aria-label="Đang có dẫn chứng tô sáng"
                >
                  ● Đang soi ({activeAnchorIds.length})
                </span>
              ) : (
                <span className="mobile-tab-meta font-mono">
                  {activeExam.wordCount} chữ
                </span>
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
                Câu {activeQuestionNum}/{questionCount}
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
                showKeywords={showKeywords}
                onToggleKeywords={() => setShowKeywords((prev) => !prev)}
                showAllQuestions={showAllQuestions}
                onSetShowAllQuestions={setShowAllQuestions}
              />
            </div>
          </div>

          {showMobileReturnFab && (
            <button
              type="button"
              className="mobile-return-question-fab"
              onClick={handleReturnToQuestionMobile}
              aria-label={`Quay lại Câu ${mobileReturnQuestionNum}`}
            >
              <span aria-hidden="true">←</span>
              <span>Quay lại Câu {mobileReturnQuestionNum}</span>
            </button>
          )}
        </section>
      )}
    </div>
  );
}
