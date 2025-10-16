//DOM ELEMENT VARIABLE ASSIGNMENT
const startScreen=document.querySelector("#start-screen");
const quizScreen=document.querySelector("#quiz-screen");
const resultScreen=document.querySelector("#result-screen");
const startBtn=document.querySelector("#start-btn");
const questionText=document.querySelector("#question-text");
const answersContainer=document.querySelector("#answers-container");
const currentQuestionspan=document.querySelector("#current-question");
const progressBar=document.querySelector(".progress");
const totalQuestionSpan= document.querySelector("#total-Questions");
const finalScoreSpan=document.querySelector("#final-score");
const maxScoreSpan   = document.querySelector("#max-score");
const resultMessage=document.querySelector("#result-message");
const restartBtn=document.querySelector("#restart-btn");
const score=document.querySelector("#score");


//QUIZQUESTIONS
const quizQuestion=[
    {
        question: "What is the largest continent in the world?",
        answers:[
            {text: "America",correct: "false"},
            {text: "Africa", correct: "false"},
            {text: "Asia", correct:"true"},
            {text: "Europe", correct:"false"}
        ]
    },
    {
        question: "The zodiac sign represented by a scale is called",
        answers:[
            {text:"Scorpio", correct:"false"},
            {text:"libra", correct:"true"},
            {text:"pisces", correct:"false"},
            {text:"Leo", correct:"false"},
        ]
    },
    {
        question: "The biggest ship to ever sink is called?",
        answers: [
            {text: "Titanic", correct: "true"},
            {text: "The back pearl", correct: "false"},
            {text: "Mayflower", correct: "false"},
            {text: "The flying Dutchman", correct: "false"},
        ]
    },
    {
        question: "What mythical creature speaks in riddles?",
        answers:[
            {text:"Manticore", correct:"false"},
            {text:"Centaur", correct:"false"},
            {text:"Sphinx", correct:"true"},
            {text:"Chimera", correct:"false"},
        ]
    },
    {
        question:"How many days make a leap year?",
        answers:[
            {text: "285 days", correct:"false"},
            {text: "365 days", correct:"false"},
            {text: "48 days", correct:"false"},
            {text: "366 days", correct:"true"},
        ]
    },
    {
        question:"Which of these is a programming language?",
        answers:[
            {text: "Cursor", correct:"false"},
            {text: "Lovelace", correct:"false"},
            {text: "python", correct:"true"},
            {text:"prolang", correct:"false"},
        ]
    },
    {
        question:"What does OOP stand for in programming",
        answers:[
            {text:"Operating optional performance", correct:"false"},
            {text:"Object oriented programming", correct:"true"},
            {text:"Operating oriented programme",correct:"false"},
            {text:"Oriented object performance",correct:"false"},
        ]
    },
    {
        question:"What does HTML stand for?",
        answers:[
            {text:"HyperText Makeup Language", correct:"false"},
            {text:"HyperText Markup Language", correct:"true"},
            {text:"Hyper Transfer Markup Language", correct:"false"},
            {text:"Hyper Transactional Markin Language", correct:"false"},
        ]
    },
    {
        question:"which of these is not a programming languge",
        answers:[
            {text:"COBOL", correct:"false"},
            {text:"ADA", correct:"false"},
            {text:"MIRANDA", correct:"false"},
            {text:"LINGO", correct:"true"},
        ]
    },
    {
        question:"what does IDE stand for in programming",
        answers:[
           { text:"Independent Development Environment", correct:"false"},
           { text:"Integrated Development Environment", correct:"true"},
           { text:"Isolated Development Environment", correct:"false"},
           { text:"Intermediate Development Environment", correct:"false"}
        ]
    },
]

//Scores and game reset metrics
let currentQuestionIndex=0;
let max_score=0;
let answersDisabled=false;

//Result metrics and quiz progress in numerical value
totalQuestionSpan.textContent=quizQuestion.length;
maxScoreSpan.textContent=quizQuestion.length;


//Add Event listeners to buttons
startBtn.addEventListener("click", startQuiz);
 restartBtn.addEventListener("click", restartQuiz)

 //create a startQuiz function to start the quiz
 function startQuiz(){
   currentQuestionIndex=0
   max_score=0

   startScreen.classList.remove("active")
   quizScreen.classList.add("active")

   showQuestion();
 }

 //Create a show Question function to display the questions container
 function showQuestion(){
    answersDisabled=false
    let currentQuestion= quizQuestion[currentQuestionIndex]
    currentQuestionspan.textContent=currentQuestionIndex +1
    const progressPercent=((currentQuestionIndex + 1)/quizQuestion.length)*100
    progressBar.style.width=progressPercent +"%";
    questionText.textContent=currentQuestion.question;

    //button creation
    answersContainer.innerHTML="";
    currentQuestion.answers.forEach(answer=>{
        let button = document.createElement("button")
        button.textContent=answer.text
        button.classList.add("answer-btn")

        button.dataset.correct=answer.correct
        button.addEventListener("click",selectAnswer)
        answersContainer.appendChild(button)
        
    })
 }

 function selectAnswer(event){
    if(answersDisabled) return

    answersDisabled=true

    const selectButton=event.target
    const isCorrect=selectButton.dataset.correct==="true"

    //
    Array.from(answersContainer.children).forEach(button=>{
        if(button.dataset.correct==="true"){
            button.classList.add("correct");
        }else{
            button.classList.add("incorrect");
        }
    });
    if(isCorrect){
        max_score++
        score.textContent=max_score
    }
    setTimeout(()=>{
        currentQuestionIndex++
        if(currentQuestionIndex<quizQuestion.length){
            showQuestion()
        }else{
            showResult()
        }
    },1000)
 };
 function showResult(){
    quizScreen.classList.remove("active")
    resultScreen.classList.add("active")

    finalScoreSpan.textContent=max_score;
    const percentageScore= (max_score / quizQuestion.length)*100

    if(percentageScore === 100){
        resultMessage.textContent="Perfect Score!";
    }else if(percentageScore >= 80){
        resultMessage.textContent="Good Score!";
    }else if(percentageScore >= 60){
        resultMessage.textContent="Keep trying! You are so close";
    }else{
        resultMessage.textContent="Piss poor performance, Do better";
    }
 }

 //create a restartQuiz function to restart the quiz
 function restartQuiz(){
  resultScreen.classList.remove("active");
  startQuiz()
 }
