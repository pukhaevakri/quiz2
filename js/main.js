const questions = [
    {
        text: "Что означает аббревиатура CSS?",
        options: [
            {text: "Computer Style Sheets", correct: false},
            {text: "Creative Style Specifications", correct: false},
            {text: "Cascading Style Sheets", correct: true},
            {text: "Colorful Style Standards", correct: false}
        ],
        explanation: "CSS расшифровывается как Cascading Style Sheets (каскадные таблицы стилей)."
    },
    {
        text: "Какое свойство CSS используется для изменения цвета текста?",
        options: [
            {text: "text-color", correct: false},
            {text: "background-color", correct: false},
            {text: "color", correct: true},
            {text: "font-style", correct: false}
        ],
        explanation: "Свойство color задаёт цвет текста."
    },
    {
        text: "Какой тег создаёт маркированный список?",
        options: [
            {text: "ol", correct: false},
            {text: "li", correct: false},
            {text: "ul", correct: true},
            {text: "list", correct: false}
        ],
        explanation: "Тег ul создаёт маркированный список."
    },
    {
        text: "Какой тег вставляет изображение?",
        options: [
            {text: "pic", correct: false},
            {text: "img", correct: true},
            {text: "image", correct: false},
            {text: "src", correct: false}
        ],
        explanation: "Тег img вставляет изображение на страницу."
    },
    {
        text: "Что делает тег title?",
        options: [
            {text: "Создает заголовок первого уровня", correct: false},
            {text: "Отображает название страницы во вкладке браузера", correct: true},
            {text: "Добавляет всплывающую подсказку", correct: false},
            {text: "Показывает заголовок таблицы", correct: false}
        ],
        explanation: "Тег title задаёт название страницы на вкладке браузера."
    },
    {
        text: "Какой атрибут тега a указывает адрес ссылки?",
        options: [
            {text: "src", correct: false},
            {text: "ref", correct: false},
            {text: "type", correct: false},
            {text: "href", correct: true}
        ],
        explanation: "Атрибут href задаёт URL ссылки."
    },
    {
        text: "Как правильно оформить комментарий в HTML?",
        options: [
            {text: "// это комментарий", correct: false},
            {text: "/* это комментарий */", correct: false},
            {text: "!-- это комментарий --", correct: true},
            {text: "# это комментарий", correct: false}
        ],
        explanation: "Комментарии в HTML пишутся так: !-- текст --"
    },
    {
        text: "Какое CSS-свойство отвечает за размер шрифта?",
        options: [
            {text: "text-size", correct: false},
            {text: "font-size", correct: true},
            {text: "font-style", correct: false},
            {text: "text-weight", correct: false}
        ],
        explanation: "Свойство font-size задаёт размер шрифта."
    },
    {
        text: "Какой тег создаёт горизонтальную линию?",
        options: [
            {text: "br", correct: false},
            {text: "line", correct: false},
            {text: "hr", correct: true},
            {text: "div", correct: false}
        ],
        explanation: "Тег hr рисует горизонтальную линию."
    },
    {
        text: "Как с помощью CSS сделать текст жирным?",
        options: [
            {text: "text-weight: bold", correct: false},
            {text: "font-weight: bold", correct: true},
            {text: "font-style: bold", correct: false},
            {text: "text-decoration: bold", correct: false}
        ],
        explanation: "Свойство font-weight: bold делает текст жирным."
    }
];

let currentQuestion = 0;
let userAnswers = new Array(questions.length).fill(null);
let quizFinished = false;
let answerGiven = false;

const questionArea = document.getElementById('questionArea');
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');
const nextBtn = document.getElementById('nextBtn');
const resultsBtn = document.getElementById('resultsBtn');
const modal = document.getElementById('resultsModal');
const closeModal = document.getElementById('closeModal');
const restartBtn = document.getElementById('restartBtn');
const welcomeScreen = document.getElementById('welcomeScreen');
const quizBox = document.getElementById('quizBox');
const startBtn = document.getElementById('startQuizBtn');


function updateProgress() {
    let width = ((currentQuestion + 1) / questions.length) * 100;
    progressFill.style.width = width + '%';
    progressText.innerText = 'Вопрос ' + (currentQuestion + 1) + ' из ' + questions.length;
}

function updateButtons() {
    if (answerGiven && currentQuestion < questions.length - 1) {
        nextBtn.disabled = false;
    } else {
        nextBtn.disabled = true;
    }
    
    if (currentQuestion === questions.length - 1 && answerGiven) {
        nextBtn.style.display = 'none';
        resultsBtn.style.display = 'block';
    } else {
        nextBtn.style.display = 'block';
        resultsBtn.style.display = 'block';
    }
}

function showQuestion() {
    let q = questions[currentQuestion];
    answerGiven = (userAnswers[currentQuestion] !== null);
    
    let html = '<div class="question-text">' + q.text + '</div>';
    html += '<div id="optionsArea">';
    
    for (let i = 0; i < q.options.length; i++) {
        let disabled = (userAnswers[currentQuestion] !== null) ? 'disabled' : '';
        html += '<button class="option" data-index="' + i + '" ' + disabled + '>' + q.options[i].text + '</button>';
    }
    
    html += '</div>';
    html += '<div id="explanation" class="explanation"></div>';
    
    questionArea.innerHTML = html;
    
    if (userAnswers[currentQuestion] !== null) {
        highlightAnswers();
        showExplanation();
    } else {
        let expDiv = document.getElementById('explanation');
        if (expDiv) expDiv.classList.remove('show-exp');
    }
    
    let btns = document.querySelectorAll('.option');
    for (let i = 0; i < btns.length; i++) {
        btns[i].addEventListener('click', answerHandler);
    }
    
    updateProgress();
    updateButtons();
}

function startQuiz() {
    document.getElementById('welcomeScreen').style.display = 'none';
    document.getElementById('quizBox').style.display = 'block';
    document.getElementById('nextBtn').style.display = 'block';
    document.getElementById('resultsBtn').style.display = 'block';

    currentQuestion = 0;
    userAnswers = new Array(questions.length).fill(null);
    answerGiven = false;

    showQuestion();
}

function answerHandler(event) {
    if (quizFinished) return;
    if (userAnswers[currentQuestion] !== null) return;
    
    let selectedIndex = parseInt(event.target.getAttribute('data-index'));
    
    userAnswers[currentQuestion] = selectedIndex;
    answerGiven = true;
    
    highlightAnswers();
    showExplanation();
    updateButtons();
}

function highlightAnswers() {
    let q = questions[currentQuestion];
    let btns = document.querySelectorAll('.option');
    let userAnswer = userAnswers[currentQuestion];
    
    for (let i = 0; i < btns.length; i++) {
        btns[i].classList.add('disabled');
        btns[i].disabled = true;
        
        if (q.options[i].correct) {
            btns[i].classList.add('correct');
        }
        
        if (userAnswer === i && !q.options[i].correct) {
            btns[i].classList.add('wrong');
        }
    }
}

function showExplanation() {
    let expDiv = document.getElementById('explanation');
    let q = questions[currentQuestion];
    expDiv.innerHTML = '<strong>Пояснение:</strong><br>' + q.explanation;
    expDiv.classList.add('show-exp');
}

function nextQuestion() {
    if (!answerGiven) {
        alert('Сначала ответь на вопрос!');
        return;
    }
    
    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        showQuestion();
    }
}

function calculateScore() {
    let score = 0;
    for (let i = 0; i < questions.length; i++) {
        let answer = userAnswers[i];
        if (answer !== null && questions[i].options[answer].correct) {
            score++;
        }
    }
    return score;
}

function allQuestionsAnswered() {
    for (let i = 0; i < userAnswers.length; i++) {
        if (userAnswers[i] === null) return false;
    }
    return true;
}

function showResults() {
    if (!allQuestionsAnswered()) {
        let answered = 0;
        for (let i = 0; i < userAnswers.length; i++) {
            if (userAnswers[i] !== null) answered++;
        }
        alert('Ответь на все вопросы! Отвечено: ' + answered + ' из ' + questions.length);
        return;
    }
    
    let score = calculateScore();
    let percent = Math.round((score / questions.length) * 100);
    
    let emoji = '';
    if (percent === 100) emoji = 'Отлично!';
    else if (percent >= 70) emoji = 'Хорошо!';
    else if (percent >= 50) emoji = 'Неплохо!';
    else emoji = 'Учи больше!';
    
    document.getElementById('scoreDisplay').innerHTML = score + ' из ' + questions.length + '<br>(' + percent + '%)<br>' + emoji;
    
    let listHtml = '';
    for (let i = 0; i < questions.length; i++) {
        let answer = userAnswers[i];
        let isCorrect = (answer !== null && questions[i].options[answer].correct);
        let answerText = (answer !== null) ? questions[i].options[answer].text : 'Нет ответа';
        let correctText = '';
        
        for (let j = 0; j < questions[i].options.length; j++) {
            if (questions[i].options[j].correct) {
                correctText = questions[i].options[j].text;
                break;
            }
        }
        
        let statusClass = isCorrect ? 'answer-correct' : 'answer-wrong';
        let statusSymbol = isCorrect ? '+' : '-';
        
        listHtml += '<div class="answer-item ' + statusClass + '">';
        listHtml += '<strong>' + statusSymbol + ' ' + questions[i].text + '</strong><br>';
        listHtml += 'Твой ответ: ' + answerText + '<br>';
        listHtml += 'Правильный: ' + correctText;
        listHtml += '</div>';
    }
    
    document.getElementById('answersList').innerHTML = listHtml;
    modal.style.display = 'block';
}

function restartQuiz() {
    modal.style.display = 'none';
    quizBox.style.display = 'none';
    welcomeScreen.style.display = 'flex';
    currentQuestion = 0;
    userAnswers = new Array(questions.length).fill(null);
    answerGiven = false;
    quizFinished = false;
    nextBtn.style.display = 'block';
    resultsBtn.style.display = 'block';
}

function closeModalFunc() {
    modal.style.display = 'none';
}

nextBtn.addEventListener('click', nextQuestion);
resultsBtn.addEventListener('click', showResults);
closeModal.addEventListener('click', closeModalFunc);
restartBtn.addEventListener('click', restartQuiz);

window.addEventListener('click', function(e) {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

showQuestion();