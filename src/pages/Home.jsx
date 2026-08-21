import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen } from 'lucide-react';
import lessonsData from '../data/lessons.json';

function Home() {
  return (
    <div>
      <h1>CCNA 5-Minute Roadmap</h1>
      <p>Lộ trình học CCNA thiết kế theo phương pháp "Học ít nhưng đều". Mỗi ngày 5 phút để thành thạo mạng máy tính.</p>
      
      <div className="lessons-grid">
        {lessonsData.map((lesson) => (
          <Link to={`/day/${lesson.day}`} key={lesson.id} className="glass-card lesson-card">
            <span className="lesson-day-badge">Ngày {lesson.day}</span>
            <h3>{lesson.title}</h3>
            <div style={{ marginTop: 'auto', paddingTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent)', fontSize: '0.9rem', fontWeight: '500' }}>
              <BookOpen size={16} /> Bắt đầu học
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Home;
