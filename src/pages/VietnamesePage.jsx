import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import VietnameseTopicView from '../components/lessons/VietnameseTopicView.jsx';
import { vietnameseTopics } from '../data/index.js';

export default function VietnamesePage() {
  const { topicId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const requestedId =
    topicId ?? searchParams.get('topic') ?? vietnameseTopics[0]?.id;
  const activeTopic =
    vietnameseTopics.find((item) => item.id === requestedId) ??
    vietnameseTopics[0];

  const handleSelectTopic = (nextId) => {
    navigate(`/tieng-viet/${nextId}`);
  };

  return (
    <div className="vn-page">
      {/* Đầu trang gọn nhẹ chuẩn Warm Editorial 2.0 */}
      <header className="vn-header">
        <div className="meta-inline vn-header-meta">
          <span className="meta-inline-item--vermilion">Phụ lục 6 · Sở GD&amp;ĐT TP.HCM</span>
          <span className="meta-inline-sep" aria-hidden="true">
            ·
          </span>
          <span>Câu 3–4 Thông hiểu</span>
          <span className="meta-inline-sep" aria-hidden="true">
            ·
          </span>
          <span className="font-mono">1,0 điểm</span>
          <span className="meta-inline-sep" aria-hidden="true">
            ·
          </span>
          <span>2 biện pháp tu từ &amp; 2 chữa lỗi diễn đạt</span>
        </div>

        <h1 className="vn-page-title">4 Chuyên đề Tiếng Việt Trọng tâm</h1>
        <p className="vn-page-subtitle">
          Lý thuyết tinh gọn, công thức điền khuyết và tiến trình 3 bước dọc từ câu gốc
          đến diễn đạt ăn trọn điểm ba-rem.
        </p>

        {/* Thanh Segmented Tab 4 chuyên đề thanh lịch */}
        <div
          className="segmented-tabs segmented-tabs--full vn-segmented-tabs"
          role="tablist"
          aria-label="Chọn 1 trong 4 chuyên đề Tiếng Việt Phụ lục 6"
        >
          {vietnameseTopics.map((topic, idx) => {
            const isSelected = topic.id === activeTopic?.id;
            return (
              <button
                key={topic.id}
                id={`vn-tab-${topic.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`vn-panel-${topic.id}`}
                className="segmented-tab vn-seg-tab"
                onClick={() => handleSelectTopic(topic.id)}
              >
                <span className="vn-seg-num font-mono">0{idx + 1}</span>
                <span className="vn-seg-label">{topic.shortTitle}</span>
              </button>
            );
          })}
        </div>
      </header>

      <VietnameseTopicView key={activeTopic?.id} topic={activeTopic} />
    </div>
  );
}
