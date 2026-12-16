A responsive, client-side frontend development quiz web application built with vanilla HTML, CSS, and JavaScript. Test your skills across HTML, CSS, JavaScript, and React with timed questions, instant progress tracking, and a detailed results breakdown.

✨ Features
4 Frontend Categories: HTML, CSS, JavaScript, and React
3 Difficulty Levels: Easy, Medium, and Hard with scaled per-question timers
120 Built-in Questions: 10 shuffled multiple-choice questions per category and difficulty level
Per-Question Countdown Timer: Automatically advances to the next question (or submits on the final question) when time runs out
Interactive Navigation: Move freely with Previous / Next buttons or jump directly using clickable question navigation dots
State Persistence: Saves quiz configuration, in-progress answers, and results in localStorage
Detailed Results Dashboard:
Animated SVG circular score ring and percentage score
Performance feedback (Excellent!, Good Job!, Fair, or Needs Improvement)
Stats for correct answers, wrong answers, total questions, and time taken
Question-by-question breakdown (Correct, Wrong, or Not Answered)
One-click retry with the same category and difficulty
Responsive UI: Works across desktop, tablet (768px), and mobile (480px) viewports
📚 Categories & Difficulty Levels
Difficulty	Time per Question	Questions per Quiz	Scoring
Easy	45 seconds	10	10 points per correct answer
Medium	30 seconds	10	10 points per correct answer
Hard	20 seconds	10	10 points per correct answer

Available Topics:

HTML — HTML5, semantic elements, forms, and accessibility
CSS — Box Model, Flexbox, Grid, animations, and responsive design
JavaScript — Fundamentals, ES6+, DOM manipulation, closures, and async programming
React — Components, props, state, hooks, context, and performance patterns
🗂️ Project Structure
text
Quiz Master/
├── index.html          # Landing page with hero section, features, and category cards
├── categories.html     # Category & difficulty selector with live quiz preview
├── instructions.html   # Quiz rules, timer details, scoring system, and tips
├── quiz.html           # Active quiz interface with timer, options, and navigation dots
├── results.html        # Score summary, SVG gauge, stats, and question breakdown
├── script.js           # Question bank (quizData), QuizState class, localStorage, UI logic
└── style.css           # Global, page-specific, and responsive styles
🚀 Getting Started

No dependencies, build tools, or backend setup required.

Clone the repository

bash
git clone https://github.com/siprakundu2004-alt/quiz_master.git
cd quiz_master

Run locally

Open index.html directly in your browser, or
Serve with a local static server (for example, Python or VS Code Live Server):
bash
python -m http.server 8000
Then open http://localhost:8000 in your browser.

Note: Internet access is required for Font Awesome 6.4.0 icons (loaded via cdnjs) and the hero illustration on index.html. All quiz logic and question data run locally in the browser.

🛠️ Tech Stack
HTML5 — Semantic multi-page structure
CSS3 — Flexbox, CSS Grid, SVG progress circle, and responsive media queries
JavaScript (ES6+) — QuizState class, URLSearchParams, DOM manipulation, and localStorage
Font Awesome 6.4.0 — Icons via CDN
