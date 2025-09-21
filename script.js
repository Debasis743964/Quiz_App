const quizData = [
  {question: "If switches are used to replace hubs on a network, which of the following statements is true?", options: ["The number of broadcast domains will increase","The number of collision domains will increase","The number of collision domains will decrease","The number of broadcast domains will decrease"], answer: 1},
  {question: "Choose the correct difference between a switch and a hub in networking.", options: ["A switch broadcasts data to all","A hub is smarter than a switch","A switch sends data only to the destination port","A switch connects directly to the internet"], answer: 2},
  {question: "Which of the following function of the Data Link Layer in the OSI model?", options: ["Manage file compression","Handle IP addressing","Provides node-to-node data transfer","Controls email routing"], answer: 2},
  {question: "Differentiate between TCP and UDP:", options: ["TCP provides reliable communication, UDP is faster","TCP is connectionless; UDP is connection-oriented","Both guarantee delivery","UDP is only used in cloud computing"], answer: 0},
  {question: "Tell which of the following is a network protocol.", options: ["RAM","HTML","CPU","FTP"], answer: 3},
  {question: "Which network covers a larger area between LAN and MAN?", options: ["LAN covers a larger area than MAN","MAN connects networks across cities","LAN is limited to a building; MAN covers a city","Both are used only in cloud computing"], answer: 2},
  {question: "Tell the purpose of IP addressing in networking.", options: ["To name software applications","To uniquely identify a computing device","To provide login credentials","To convert files into binary"], answer: 1},
  {question: "What is the disadvantage of using a connection-oriented protocol such as TCP?", options: ["Packet acknowledgment and overhead","Packets are not tagged with sequence number","Loss or duplication of data packets is more likely to occur","The application layer must ensure security of packets"], answer: 0},
  {question: "Which multiple access technique is used by IEEE 802.11 standard for wireless LAN?", options: ["CDMA","CSMA/CA","ALOHA","None of these"], answer: 1},
  {question: "Which device allows wireless devices to connect to a wired network using Wi-Fi?", options: ["Router","Switch","Access Point","None of these"], answer: 2},
  {question: "Which of the following is a challenge in designing distributed systems?", options: ["Ensuring data consistency","Managing network latency","Handling concurrency issues","All are correct"], answer: 3},
  {question: "Which of the following is a key characteristic of a distributed system?", options: ["Centralized control","Single point of failure","Resource sharing","Tight coupling between components"], answer: 2},
  {question: "What is the purpose of a consensus algorithm in a distributed system?", options: ["To ensure all nodes agree on a single value","To replicate data across multiple nodes","To detect and recover from failures","To manage network traffic"], answer: 0},
  {question: "Choose the term that describes the ability of a system to adapt to increased service load.", options: ["Scalability","Capacity","Tolerance","None of these"], answer: 0},
  {question: "Who is the father of cloud computing?", options: ["Sharon B. Codd","Edgar Frank Codd","J.C.R. Licklider","Charles Bachman"], answer: 2}
];

let currentQ = 0;
let score = 0;
let answered = false;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const resultEl = document.getElementById("result");

function loadQuestion() {
  answered = false;
  const q = quizData[currentQ];
  questionEl.textContent = q.question;
  optionsEl.innerHTML = "";
  q.options.forEach((opt, i) => {
    const li = document.createElement("li");
    li.innerHTML = `<label><input type="radio" name="option" value="${i}"> ${opt}</label>`;
    optionsEl.appendChild(li);
  });
  nextBtn.textContent = "Next";
}

function checkAnswer() {
  if (answered) {
    // Move to next question
    currentQ++;
    if (currentQ < quizData.length) {
      loadQuestion();
    } else {
      quizEnd();
    }
    return;
  }

  const selected = document.querySelector("input[name='option']:checked");
  if (!selected) return;

  const selectedVal = parseInt(selected.value);
  const correctAns = quizData[currentQ].answer;

  // Highlight correct and incorrect
  [...optionsEl.children].forEach((li, idx) => {
    if (idx === correctAns) {
      li.classList.add("correct");
    }
    if (idx === selectedVal && selectedVal !== correctAns) {
      li.classList.add("incorrect");
    }
  });

  if (selectedVal === correctAns) score++;

  answered = true;
  nextBtn.textContent = currentQ === quizData.length - 1 ? "Finish" : "Next Question";
}

function quizEnd() {
  questionEl.style.display = "none";
  optionsEl.style.display = "none";
  nextBtn.style.display = "none";
  resultEl.textContent = `You scored ${score} out of ${quizData.length}`;
}

nextBtn.addEventListener("click", checkAnswer);

loadQuestion();
