import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import VietnameseTopicView from '../components/lessons/VietnameseTopicView.jsx';
import { ScorePill } from '../components/ui/index.js';
import { vietnameseTopics } from '../data/index.js';

export default function VietnamesePage() {
  const { topicId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const requestedId = topicId ?? searchParams.get('topic') ?? vietnameseTopics[0]?.id;
  const activeTopic =
    vietnameseTopics.find((item) => item.id === requestedId) ?? vietnameseTopics[0];

  const handleSelectTopic = (nextId) => {
    navigate(`/tieng-viet/${nextId}`);
  };

  return (
    <div className="editorial-stack editorial-stack--lg">
      <header className="page-header">
        <div className="page-header-row">
          <div>
            <div className="page-eyebrow">Phụ lục 6 — Kiến thức Tiếng Việt Ngữ văn 12</div>
            <h1 className="page-title">4 Chuyên đề Tiếng Việt Trọng tâm</h1>
            <p className="page-subtitle">
              Trọn bộ 4 chuyên đề Sở GD&amp;ĐT TP.HCM thường lồng ghép vào Câu 3–4 (Thông hiểu
              1,0đ): Nói mỉa, Nghịch ngữ, 4 kiểu Lỗi logic và 2 kiểu Lỗi câu mơ hồ theo sơ đồ 3 bước
              rõ ràng từ câu gốc đến câu viết lại trọn vẹn.
            </p>
            <div className="page-header-meta">
              <ScorePill label="Biện pháp tu từ" points="2 chuyên đề" tone="jade" size="sm" />
              <ScorePill label="Chữa lỗi diễn đạt" points="2 chuyên đề" tone="vermilion" size="sm" />
            </div>
          </div>
        </div>
      </header>

      {/* Thanh 4 tab chuyên đề Phụ lục 6 */}
      <div
        className="vn-tabs-bar"
        role="tablist"
        aria-label="Chọn 1 trong 4 chuyên đề Tiếng Việt Phụ lục 6"
      >
        {vietnameseTopics.map((topic, idx) => {
          const isSelected = topic.id === activeTopic?.id;
          const subCount = topic.subTypes?.length ?? 0;
          const metaLabel =
            subCount > 0
              ? `${subCount} kiểu • ${topic.examples.length} VD`
              : `${topic.examples.length} ví dụ`;

          return (
            <button
              key={topic.id}
              id={`vn-tab-${topic.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`vn-panel-${topic.id}`}
              className="vn-tab-btn"
              data-active={isSelected ? 'true' : 'false'}
              onClick={() => handleSelectTopic(topic.id)}
            >
              <span className="vn-tab-top">
                <span className="vn-tab-num font-mono">0{idx + 1}</span>
                <span className="vn-tab-meta font-mono">{metaLabel}</span>
              </span>
              <span className="vn-tab-title">{topic.shortTitle}</span>
              <span className="vn-tab-sub">
                {subCount > 0 ? 'Nhận diện & Sửa câu' : 'Biện pháp tu từ'}
              </span>
            </button>
          );
        })}
      </div>

      <VietnameseTopicView topic={activeTopic} />
    </div>
  );
}
