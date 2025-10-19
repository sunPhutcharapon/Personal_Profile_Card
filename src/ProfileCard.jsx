import React, { useState } from 'react';
import './ProfileCard.css';

function ProfileCard({ profile }) {
  // 🎨 State: dark mode toggle
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [viewCount, setViewCount] = useState(0);
  const [favoriteHobbies, setFavoriteHobbies] = useState([]);
  const [showContactForm, setShowContactForm] = useState(false);

  // 🎯 Toggle Dark Mode
  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  // 🎯 Avatar: ตัวอักษรแรกของชื่อ
  const getInitials = (name) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase();
  };

  // 🎯 กดที่การ์ด -> นับวิว
  const handleCardClick = () => setViewCount(prev => prev + 1);

  // 🎯 คลิก hobby เพื่อชอบ/เลิกชอบ
  const toggleFavoriteHobby = (hobby) => {
    setFavoriteHobbies(prev =>
      prev.includes(hobby)
        ? prev.filter(h => h !== hobby)
        : [...prev, hobby]
    );
  };

  // 🎯 คลิก skill
  const handleSkillClick = (skill) => {
    alert(`${profile.name} มีความเชี่ยวชาญใน ${skill}!`);
  };

  // 🎯 เปิด/ปิดฟอร์มติดต่อ
  const handleContactClick = () => setShowContactForm(!showContactForm);

  // 🎯 ส่งข้อความจากฟอร์ม
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('ส่งข้อความเรียบร้อยแล้ว ขอบคุณที่ติดต่อ!');
    setShowContactForm(false);
  };

  // 🎨 Class สำหรับ Dark Mode
  const cardClassName = `profile-card ${isDarkMode ? 'dark-mode' : ''}`;

  return (
    <div className={cardClassName} onClick={handleCardClick}>
      {/* ปุ่มสลับโหมด */}
      <button className="theme-toggle" onClick={(e) => { e.stopPropagation(); toggleTheme(); }}>
        {isDarkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
      </button>

      {/* Header */}
      <div className="profile-header">
        <div className="profile-avatar">{getInitials(profile.name)}</div>
        <h1 className="profile-name">{profile.name}</h1>
        <div className="student-id">{profile.studentId}</div>
      </div>

      {/* ข้อมูลทั่วไป */}
      <div className="profile-info">
        <div className="info-item"><b>สาขา:</b> {profile.major}</div>
        <div className="info-item"><b>ชั้นปี:</b> {profile.year}</div>
        <div className="info-item"><b>อายุ:</b> {profile.age} ปี</div>
        <div className="info-item"><b>เกรดเฉลี่ย:</b> {Number(profile.gpa).toFixed(2)}</div>
      </div>

      {/* ป้ายความสำเร็จ */}
      <div className="achievements">
        {profile.gpa >= 3.5 && <span className="achievement-badge">🌟 เกียรตินิยม</span>}
        {profile.skills.length >= 5 && <span className="achievement-badge">💪 Multi-skilled</span>}
        {favoriteHobbies.length >= 3 && <span className="achievement-badge">❤️ Active Lifestyle</span>}
      </div>

      {/* งานอดิเรก */}
      <div className="profile-section">
        <h3>🎯 งานอดิเรก</h3>
        <ul className="hobbies-list">
          {profile.hobbies.map((hobby, index) => (
            <li
              key={index}
              className={`hobby-item ${favoriteHobbies.includes(hobby) ? 'favorite' : ''}`}
              onClick={(e) => { e.stopPropagation(); toggleFavoriteHobby(hobby); }}
            >
              {hobby}
            </li>
          ))}
        </ul>
      </div>

      {/* ทักษะ */}
      <div className="profile-section">
        <h3>💻 ทักษะ</h3>
        <div className="skills">
          {profile.skills.map((skill, index) => (
            <div
              key={index}
              className="skill-tag"
              onClick={(e) => { e.stopPropagation(); handleSkillClick(skill); }}
            >
              {skill}
            </div>
          ))}
        </div>
      </div>

      {/* Social Links */}
      {profile.socialLinks && profile.socialLinks.length > 0 && (
        <div className="profile-section">
          <h3>🌐 Social Media</h3>
          <div className="social-links">
            {profile.socialLinks.map((link, index) => (
              <a key={index} className="social-link" href={link.url} target="_blank" rel="noopener noreferrer">
                {link.platform}
              </a>
            ))}
          </div>
        </div>
      )}

      {/* ฟอร์มติดต่อ */}
      {showContactForm && (
        <form className="contact-form" onSubmit={handleSubmit} onClick={e => e.stopPropagation()}>
          <h3>📩 ส่งข้อความถึง {profile.name}</h3>
          <input type="text" placeholder="ชื่อของคุณ" required />
          <input type="email" placeholder="อีเมลของคุณ" required />
          <textarea placeholder="ข้อความ..." required />
          <button type="submit">ส่งข้อความ</button>
        </form>
      )}

      {/* ปุ่มติดต่อ */}
      <button className="contact-button" onClick={(e) => { e.stopPropagation(); handleContactClick(); }}>
        📧 ติดต่อ {profile.name}
      </button>

      {/* ตัวนับวิว */}
      <p className="view-counter">👁️ จำนวนการเข้าชม: {viewCount}</p>
    </div>
  );
}

export default ProfileCard;
