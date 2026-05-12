const quizQuestions = [
  {
    question: "Which language is used to build React apps?",
    category: "React Basics",
    difficulty: "Easy",
    options: ["Python", "JavaScript", "C++", "Java"],
    answer: "JavaScript",
    reason:
      "React is made for JavaScript. We use JavaScript to write the app logic, handle button clicks, and update the screen."
  },
  {
    question: "What is a React component?",
    category: "Components",
    difficulty: "Easy",
    options: [
      "A reusable part of the UI",
      "A database table",
      "A CSS property",
      "A browser setting"
    ],
    answer: "A reusable part of the UI",
    reason:
      "A component is one reusable part of the screen. Instead of writing the same UI again and again, we create one component and use it many times."
  },
  {
    question: "Which hook is used to store changing data in React?",
    category: "Hooks",
    difficulty: "Medium",
    options: ["useStyle", "useState", "usePage", "useHTML"],
    answer: "useState",
    reason:
      "useState is used when some value can change. When the value changes, React shows the new value on the screen."
  },
  {
    question: "What file extension is commonly used for React components?",
    category: "Project Files",
    difficulty: "Easy",
    options: [".html", ".css", ".jsx", ".txt"],
    answer: ".jsx",
    reason:
      ".jsx is commonly used for React component files. It tells us the file has React UI code that looks like HTML inside JavaScript."
  },
  {
    question: "What does CSS help us do in a React project?",
    category: "Styling",
    difficulty: "Easy",
    options: [
      "Style the app",
      "Create a database",
      "Install React",
      "Run the server"
    ],
    answer: "Style the app",
    reason:
      "CSS is used to design how the app looks. It controls colors, spacing, button design, text size, and layout."
  }
];

export default quizQuestions;
