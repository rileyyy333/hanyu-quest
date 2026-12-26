# Hán Ngữ Phiêu Lưu · 汉语冒险

An interactive HSK 3–4 Chinese-learning adventure web game designed for Vietnamese learners, focusing on listening & speaking with reading/writing reinforcement and a built-in HSK 3–4 Mock Exam.

🌐 **Live Demo:** https://nhu-hsk.vercel.app

## Features

- **5 Themed Adventure Maps (25 Levels · 100 HSK 3–4 Sentences + 5 NPC Boss Dialogues)**
  - Chặng 1: 餐厅街 · Phố ẩm thực
  - Chặng 2: 老城区 · Phố cổ
  - Chặng 3: 朋友圈 · Hội bạn thân
  - Chặng 4: 咖啡厅 · Quán cà phê
  - Chặng 5: 谈恋爱 · Chuyện tình yêu
- **Built-in HSK 3 & HSK 4 Mock Exam (300-point scale, Pass ≥ 180)**
  - Listening (`听力`, normal & `0.75x` slow speed, transcript toggle)
  - Reading (`阅读`, cloze & passage comprehension)
  - Writing (`书写`, interactive word-ordering `连词成句` with multi-order grammar grading)
  - 1–15 question navigator, countdown timer, unanswered confirmation, and full bilingual answer key
  - Passing HSK 3 (≥ 180) unlocks Maps 1–3; passing HSK 4 (≥ 180) unlocks all 5 maps
- **Daily Check-in Streak System**: Milestones at 1, 3, 7, 15, 30, 90, 180, and 365 days with badges, titles, make-up passes, and downloadable certificates
- **Wardrobe & 100%-Clear Rewards**: Unlockable characters, hats, outfits, and titles with custom SVG art
- **Minimalist Cute UI & Dual Themes**: Strawberry (`Dâu tây · 草莓粉`) & Cream (`Kem sữa · 奶油柿`) themes + Eye-Care Dark Mode (`Đêm · 夜`)
- **Zero-Dependency Static App**: Pure HTML / CSS / Vanilla JS with Web Speech API (TTS & STT) and Web Audio API sound effects

## Local Run

On Windows, double-click `start.bat` (or run `server.ps1`), then open `http://localhost:8080`.
Unit tests are available at `http://localhost:8080/tests/tests.html`.
