// === Data Soal ===
const quizData = [
  {
    question: "1. Minuman apa yang biasanya dibuat dari biji kopi?",
    options: ["Teh", "Kopi", "Susu", "Air putih"],
    answer: "Kopi"
  },
  {
    question: "2. Hewan apa yang hidup di air dan bernafas menggunakan insang?",
    options: ["Kucing", "Ikan", "Burung", "Anjing"],
    answer: "Ikan"
  },
  {
    question: "3. Alat musik apa yang dimainkan dengan cara dipetik?",
    options: ["Gitar", "Drum", "Terompet", "Biola"],
    answer: "Gitar"
  },
  {
    question: "4. Buah apa yang berwarna merah dan manis?",
    options: ["Apel", "Jeruk", "Pisang", "Semangka"],
    answer: "Semangka"
  },
  {
    question: "5. Di planet mana kita tinggal?",
    options: ["Mars", "Bumi", "Venus", "Jupiter"],
    answer: "Bumi"
  }
];


let currentQuestion = 0;
let score = 0;


const showQuestion = () => {
  const q = quizData[currentQuestion]; 
  $("#question").text(q.question);
  $("#options").empty();

  q.options.forEach(opt => {
    const optionBtn = $(`
      <button 
        class="option bg-gray-200 p-3 rounded-lg text-left hover:bg-gray-300 transition">
        ${opt}
      </button>
    `);
    $("#options").append(optionBtn);
  });

  $("#next-btn").hide();
};


const handleAnswer = (selected) => {
  const correctAnswer = quizData[currentQuestion].answer;

  $(".option").each(function() {
    const optionText = $(this).text().trim().toLowerCase(); 
    const selectedText = selected.trim().toLowerCase();
    const correctText = correctAnswer.trim().toLowerCase();

    if (optionText === correctText) {
      $(this)
        .removeClass("bg-gray-200 hover:bg-gray-300")
        .addClass("bg-green-400 text-white");
    }
    if (optionText === selectedText && selectedText !== correctText) {
      $(this)
        .removeClass("bg-gray-200 hover:bg-gray-300")
        .addClass("bg-red-400 text-white");
    }

    $(this).prop("disabled", true);
  });

  if (selected.trim().toLowerCase() === correctAnswer.trim().toLowerCase()) {
    score++;
  }

  $("#next-btn").show();
};


const showScore = () => {
  $("#quiz-container").hide();
  $("#score-container")
    .text(`Skor Akhir Kamu: ${score} dari ${quizData.length}`)
    .show();
  $("#restart-btn").show();
};


const restartQuiz = () => {
  currentQuestion = 0;
  score = 0;
  $("#score-container").hide();
  $("#restart-btn").hide();
  $("#quiz-container").show();
  showQuestion();
};


$(document).ready(() => {
  showQuestion();

  
  $(document).on("click", ".option", function() {
    const selectedAnswer = $(this).text();
    handleAnswer(selectedAnswer);
  });


  $("#next-btn").click(() => {
    currentQuestion++;
    if (currentQuestion < quizData.length) {
      showQuestion();
    } else {
      showScore();
    }
  });


  $("#restart-btn").click(() => restartQuiz());
});
