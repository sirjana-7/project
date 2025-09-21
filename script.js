const questions = [
    {
        question:"What does HTML stand for?",
        answers:[
            {text:"Hyper Text Markup Language",correct:true},
            {text:"High Tech Modern Language",correct:false},
            {text:"Hyperlink Text Management Language",correct:false},
            {text:"Home Tool Markup Language",correct:false}
        ]
    },
    {
        question:"which CSS property is used to change the text color?",
        answers:[
            {text:"background-color",correct:false},
            {text:"text-style",correct:false},
            {text:"color",correct:true},
            {text:"font-color",correct:false}
        ]

    },
    {
        question:"Inside which HTML element do we put the JavaScript?",
        answers:[
            {text:"&lt;js&gt;",correct:false},
            {text:"&lt;javascript&gt;",correct:false},
            {text:"&lt;script&gt",correct:true},
            {text:"&lt;code&gt;",correct:false}
        ]
    },
    {
        question:"Which CSS property is used to make text bold?",
        answers:[
            {text:"text-weight",correct:false},
            {text:"font-weight",correct:true},
            {text:"style",correct:false},
            {text:"bold",correct:false}
        ]
    },
    {
        question:"which HTML tag is used to create a hyperlink?",
        answers:[
            {text:"&lt;a&gt;",correct:true},
            {text:"&lt;link&gt;",correct:false},
            {text:"&lt;href&gt;",correct:false},
            {text:"&lt;url&gt;",correct:false}
        ]

    },
    {
        question:"Which symbol is used for single-line comments in JavaScript?",
        answers:[
            {text:"//",correct:true},
            {text:"/*.....*/",correct:false},
            {text:"**",correct:false},
            {text:"#",correct:false}
        ]
    }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score=0;

function startQuiz(){
    currentQuestionIndex=0;
    score=0;
    nextButton.innerHTML="Next";
    showQuestion();
}

function showQuestion(){
    resetState();
    let currentQuestion=questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " +currentQuestion.question;

    currentQuestion.answers.forEach(answer =>{
        const button = document.createElement("button")
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if(answer.correct){
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click",selectAnswer)
    });

}

function resetState(){
    nextButton.style.display = "none";
    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e){
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if(isCorrect){
        selectedBtn.classList.add("correct");
        score++;
    }else{
        selectedBtn.classList.add("incorrect")
    }
    Array.from(answerButtons.children).forEach(button=>{
        if(button.dataset.correct==="true"){
            button.classList.add("correct");
        }
        button.disabled = true;
    })
    nextButton.style.display = "block";
}

function showScore(){
    resetState();
    questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`;
    nextButton.innerHTML= "Play Again";
    nextButton.style.display = "block";
}

function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    }else{
        showScore();
    }
}

nextButton.addEventListener("click",()=>{
    if(currentQuestionIndex< questions.length){
        handleNextButton();
    }else{
        startQuiz();
    }
})

startQuiz();

