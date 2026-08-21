import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronLeft, BookOpen, Clock, CheckCircle2, Lightbulb } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import lessonsData from '../data/lessons.json';

function DayView() {
  const { dayId } = useParams();
  const [showDeepDive, setShowDeepDive] = useState(false);
  
  const lesson = lessonsData.find(l => l.day === parseInt(dayId));

  if (!lesson) {
    return (
      <div>
        <h2>Không tìm thấy bài học</h2>
        <Link to="/" className="btn btn-secondary">Về trang chủ</Link>
      </div>
    );
  }

  return (
    <div>
      <div className="nav-bar">
        <Link to="/" className="nav-link">
          <ChevronLeft size={20} /> Quay lại lộ trình
        </Link>
      </div>

      <div className="glass-card">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
          <Clock size={20} color="var(--accent)" />
          <span style={{ color: 'var(--accent)', fontWeight: '600' }}>Bài học 5 phút - Ngày {lesson.day}</span>
        </div>
        
        <h2>{lesson.title}</h2>

        <p style={{ fontSize: '1.1rem', color: 'var(--text-main)' }}>{lesson.short_content}</p>

        <div className="question-box">
          <h3><CheckCircle2 size={18} style={{ display: 'inline', marginRight: '5px' }} /> Câu hỏi ôn tập</h3>
          <p style={{ margin: 0, color: 'var(--text-main)' }}>{lesson.questions}</p>
        </div>

        <div style={{ marginTop: '2rem' }}>
          <button 
            className="btn btn-primary"
            onClick={() => setShowDeepDive(!showDeepDive)}
          >
            <BookOpen size={18} />
            {showDeepDive ? 'Đóng phần đọc sâu' : 'Đọc Sâu (Deep Dive)'}
          </button>
        </div>

        {showDeepDive && (
          <div className="deep-dive markdown-content">
            <ReactMarkdown>{lesson.detailed_content}</ReactMarkdown>
            
            {lesson.image_url && (
              <div style={{ margin: '2rem 0', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 4px 15px rgba(0,0,0,0.3)' }}>
                <img src={lesson.image_url} alt={lesson.title} style={{ width: '100%', height: 'auto', display: 'block' }} />
              </div>
            )}

            {lesson.answer_explanation && (
              <div style={{ marginTop: '2rem', padding: '1.5rem', background: 'rgba(56, 189, 248, 0.1)', border: '1px solid var(--accent)', borderRadius: '8px' }}>
                <h3 style={{ color: 'var(--accent)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: 0 }}>
                  <Lightbulb size={20} /> Đáp án & Giải thích
                </h3>
                <p style={{ margin: 0 }}>{lesson.answer_explanation}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default DayView;
