# 🎯 Quiz Master – Frontend Development Quiz Application

A responsive, client-side frontend development quiz web application built using **Vanilla HTML, CSS, and JavaScript**. Test and improve your frontend development skills across **HTML, CSS, JavaScript, and React** with timed questions, interactive navigation, real-time progress tracking, and a detailed results dashboard.

## ✨ Features

- **4 Frontend Categories:** HTML, CSS, JavaScript, and React.
- **3 Difficulty Levels:** Easy, Medium, and Hard, with different time limits.
- **120 Built-in Questions:** 10 shuffled multiple-choice questions for each category and difficulty level.
- **Countdown Timer:** Automatically moves to the next question when time runs out or submits the quiz after the final question.
- **Interactive Navigation:** Navigate using Previous and Next buttons or clickable question navigation dots.
- **State Persistence:** Stores quiz configuration, answers, and results using `localStorage`.
- **Detailed Results Dashboard:**
  - Animated SVG circular score indicator.
  - Percentage score and performance feedback.
  - Correct, incorrect, unanswered, and total question statistics.
  - Total time taken.
  - Question-by-question answer breakdown.
  - One-click retry with the same category and difficulty.
- **Fully Responsive Design:** Optimized for desktop, tablet, and mobile devices.

## 📚 Categories & Difficulty Levels

### Available Topics

| Category | Topics Covered |
|---|---|
| HTML | HTML5, Semantic Elements, Forms, Accessibility |
| CSS | Box Model, Flexbox, Grid, Animations, Responsive Design |
| JavaScript | Fundamentals, ES6+, DOM Manipulation, Closures, Async Programming |
| React | Components, Props, State, Hooks, Context, Performance |

### Difficulty Configuration

| Difficulty | Time per Question | Questions per Quiz | Marks per Correct Answer |
|---|---:|---:|---:|
| Easy | 45 Seconds | 10 | 10 Points |
| Medium | 30 Seconds | 10 | 10 Points |
| Hard | 20 Seconds | 10 | 10 Points |

**Total Question Bank:** 120 Questions (4 Categories × 3 Difficulty Levels × 10 Questions).

## 🗂️ Project Structure

```text
Quiz Master/
│
├── index.html          # Landing page with hero section and category cards
├── categories.html     # Category and difficulty selector
├── instructions.html   # Quiz rules, timer details, and scoring system
├── quiz.html           # Active quiz interface
├── results.html        # Results dashboard and answer breakdown
├── script.js           # Question bank, QuizState class, and quiz logic
└── style.css           # Global styles and responsive design
```

## 🚀 Getting Started

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/siprakundu2004-alt/quiz_master.git
```

### 2. Navigate to the Project Directory

```bash
cd quiz_master
```

### 3. Run the Application

You can open `index.html` directly in your browser or use a local development server.

**Option 1: Using VS Code Live Server**

- Open the project folder in VS Code.
- Install the Live Server extension if needed.
- Right-click `index.html`.
- Select **Open with Live Server**.

**Option 2: Using Python HTTP Server**

```bash
python -m http.server 8000
```

Open the following URL in your browser:

```text
http://localhost:8000
```

> **Note:** Internet access is required for Font Awesome 6.4.0 icons loaded through cdnjs and the hero illustration on the landing page. The quiz logic and question data run entirely in the browser.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Semantic multi-page structure |
| CSS3 | Responsive layouts, Flexbox, Grid, animations, and SVG styling |
| JavaScript (ES6+) | Quiz logic, DOM manipulation, timers, and state management |
| localStorage | Persistent quiz configuration, answers, and results |
| URLSearchParams | Managing quiz configuration through URL parameters |
| Font Awesome 6.4.0 | Icons through CDN |

## 📱 Responsive Design

The application is designed to provide a smooth experience across different screen sizes:

- **Desktop:** Full-featured quiz interface.
- **Tablet:** Optimized layout for 768px viewports.
- **Mobile:** Mobile-friendly interface for 480px viewports.

## 🎯 Scoring System

- Each quiz contains 10 multiple-choice questions.
- Each correct answer awards 10 points.
- Maximum score: **100 points**.
- Unanswered questions receive zero points.
- Performance feedback is displayed based on the final score:
  - Excellent!
  - Good Job!
  - Fair
  - Needs Improvement

## 💡 Key Highlights

- No backend or database required.
- No external JavaScript frameworks or dependencies.
- Pure frontend implementation using Vanilla JavaScript.
- Object-oriented quiz state management using the `QuizState` class.
- Persistent quiz sessions using browser `localStorage`.
- Dynamic question shuffling and countdown management.

## 👩‍💻 Author

**Sipra Kundu**

BCA Graduate | MCA Student | Aspiring Software Developer

## 📄 License

This project is created for educational and learning purposes.

---

⭐ **If you find this project useful, consider giving it a star on GitHub!**

**Happy Learning & Happy Coding!** 🚀
