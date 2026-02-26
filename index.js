// Вопросы для викторины
const questions = [
    // HTML вопросы
    {
        category: "HTML",
        question: "Что означает аббревиатура HTML?",
        answers: [
            "Hyper Text Markup Language",
            "High Tech Modern Language",
            "Hyper Transfer Markup Language",
            "Home Tool Markup Language"
        ],
        correct: 0
    },
    {
        category: "HTML",
        question: "Какой тег используется для создания ссылки?",
        answers: ["<link>", "<a>", "<href>", "<url>"],
        correct: 1
    },
    {
        category: "HTML",
        question: "Какой атрибут используется для указания URL ссылки в теге <a>?",
        answers: ["src", "link", "href", "url"],
        correct: 2
    },
    {
        category: "HTML",
        question: "Какой тег используется для создания маркированного списка?",
        answers: ["<ol>", "<li>", "<ul>", "<list>"],
        correct: 2
    },
    {
        category: "HTML",
        question: "Какой тег используется для вставки изображения?",
        answers: ["<picture>", "<image>", "<img>", "<src>"],
        correct: 2
    },
    {
        category: "HTML",
        question: "Какой тег определяет заголовок документа?",
        answers: ["<head>", "<title>", "<header>", "<h1>"],
        correct: 1
    },
    {
        category: "HTML",
        question: "Какой атрибут используется для указания альтернативного текста изображения?",
        answers: ["title", "src", "alt", "description"],
        correct: 2
    },
    {
        category: "HTML",
        question: "Какой тег используется для создания таблицы?",
        answers: ["<tab>", "<table>", "<tr>", "<td>"],
        correct: 1
    },
    {
        category: "HTML",
        question: "Что означает DOCTYPE в HTML?",
        answers: [
            "Document Type Definition",
            "Document Type Declaration",
            "Digital Type Declaration",
            "Data Type Definition"
        ],
        correct: 1
    },
    {
        category: "HTML",
        question: "Какой тег используется для создания формы?",
        answers: ["<input>", "<fieldset>", "<form>", "<section>"],
        correct: 2
    },
    {
        category: "HTML",
        question: "Какой атрибут делает поле ввода обязательным?",
        answers: ["validate", "required", "mandatory", "needed"],
        correct: 1
    },
    {
        category: "HTML",
        question: "Какой тег используется для создания выпадающего списка?",
        answers: ["<input>", "<textarea>", "<select>", "<option>"],
        correct: 2
    },
    // CSS вопросы
    {
        category: "CSS",
        question: "Что означает CSS?",
        answers: [
            "Computer Style Sheets",
            "Creative Style Sheets",
            "Cascading Style Sheets",
            "Colorful Style Sheets"
        ],
        correct: 2
    },
    {
        category: "CSS",
        question: "Какое свойство CSS изменяет цвет текста?",
        answers: ["text-color", "font-color", "color", "background-color"],
        correct: 2
    },
    {
        category: "CSS",
        question: "Как правильно подключить внешний CSS файл к HTML странице?",
        answers: [
            "<style src='style.css'>",
            "<link rel='stylesheet' href='style.css'>",
            "<css>style.css</css>",
            "<script href='style.css'>"
        ],
        correct: 1
    },
    {
        category: "CSS",
        question: "Какое свойство делает текст жирным?",
        answers: ["font-style", "text-decoration", "font-weight", "text-transform"],
        correct: 2
    },
    {
        category: "CSS",
        question: "Как выбрать элемент с id='header' в CSS?",
        answers: [".header", "#header", "header", "*header"],
        correct: 1
    },
    {
        category: "CSS",
        question: "Какое свойство изменяет размер шрифта?",
        answers: ["text-size", "font-size", "size", "letter-spacing"],
        correct: 1
    },
    {
        category: "CSS",
        question: "Какое свойство используется для изменения цвета фона?",
        answers: ["color", "background", "background-color", "fill"],
        correct: 2
    },
    {
        category: "CSS",
        question: "Как выбрать все элементы <p> внутри <div>?",
        answers: ["div + p", "div p", "div > p", "div.p"],
        correct: 1
    },
    {
        category: "CSS",
        question: "Какое свойство убирает подчёркивание у ссылок?",
        answers: [
            "text-decoration: none",
            "font-style: normal",
            "text-style: none",
            "decoration: none"
        ],
        correct: 0
    },
    {
        category: "CSS",
        question: "Как сделать элемент невидимым, но сохранить место для него?",
        answers: ["display: none", "visibility: hidden", "opacity: 0", "hidden: true"],
        correct: 1
    },
    {
        category: "CSS",
        question: "Какое свойство добавляет отступ внутри элемента?",
        answers: ["margin", "padding", "border", "spacing"],
        correct: 1
    },
    {
        category: "CSS",
        question: "Какое свойство добавляет отступ снаружи элемента?",
        answers: ["margin", "padding", "border", "outline"],
        correct: 0
    },
    {
        category: "CSS",
        question: "Как центрировать текст по горизонтали?",
        answers: [
            "text-align: center",
            "align: center",
            "vertical-align: middle",
            "justify: center"
        ],
        correct: 0
    },
    {
        category: "CSS",
        question: "Какое свойство делает текст курсивным?",
        answers: ["font-style: italic", "font-weight: bold", "text-decoration: italic", "style: italic"],
        correct: 0
    },
    {
        category: "CSS",
        question: "Как изменить прозрачность элемента?",
        answers: ["filter", "visibility", "opacity", "transparency"],
        correct: 2
    },
    {
        category: "CSS",
        question: "Какое свойство устанавливает высоту элемента?",
        answers: ["width", "height", "size", "max-height"],
        correct: 1
    },
    {
        category: "CSS",
        question: "Как сделать текст подчёркнутым?",
        answers: [
            "text-decoration: underline",
            "font-style: underline",
            "text-style: line",
            "decoration: line"
        ],
        correct: 0
    },
    {
        category: "CSS",
        question: "Как выбрать элемент по классу?",
        answers: ["#classname", ".classname", "classname", "@classname"],
        correct: 1
    },
    {
        category: "CSS",
        question: "Какое свойство добавляет тень к элементу?",
        answers: ["shadow", "box-shadow", "text-shadow", "element-shadow"],
        correct: 1
    },
    {
        category: "CSS",
        question: "Как изменить ширину границы?",
        answers: ["border-size", "border-width", "border-thickness", "border-style"],
        correct: 1
    },
    {
        category: "CSS",
        question: "Какое значение display делает элемент блочным?",
        answers: ["inline", "block", "flex", "grid"],
        correct: 1
    },
    {
        category: "CSS",
        question: "Какое значение display скрывает элемент?",
        answers: ["hidden", "visible", "none", "block"],
        correct: 2
    },
    {
        category: "CSS",
        question: "Как центрировать элемент по вертикали и горизонтали во flexbox?",
        answers: [
            "justify-content: center; align-items: center",
            "text-align: center",
            "align-items: center",
            "justify-items: center"
        ],
        correct: 0
    },
    {
        category: "CSS",
        question: "Какое свойство используется для создания flex-контейнера?",
        answers: ["position: flex", "display: flex", "flex: container", "box: flex"],
        correct: 1
    },
    {
        category: "CSS",
        question: "Как изменить порядок элементов во flexbox?",
        answers: ["z-index", "order", "flex-order", "position"],
        correct: 1
    },
    {
        category: "CSS",
        question: "Какое свойство устанавливает ширину шрифта?",
        answers: ["font-weight", "font-size", "font-style", "text-weight"],
        correct: 0
    },
    {
        category: "CSS",
        question: "Как добавить пробелы между буквами?",
        answers: ["word-spacing", "letter-spacing", "text-spacing", "char-spacing"],
        correct: 1
    },
    {
        category: "CSS",
        question: "Как сделать текст заглавными буквами?",
        answers: [
            "text-transform: uppercase",
            "font-transform: uppercase",
            "text-style: caps",
            "transform: uppercase"
        ],
        correct: 0
    },
    {
        category: "CSS",
        question: "Какое свойство добавляет скругление углам?",
        answers: ["border-circle", "border-radius", "border-curve", "corner-radius"],
        correct: 1
    },
    {
        category: "CSS",
        question: "Как установить минимальную ширину элемента?",
        answers: ["min-width", "width-min", "min-size", "lower-width"],
        correct: 0
    },
    {
        category: "CSS",
        question: "Какое свойство управляет позиционированием элемента?",
        answers: ["position", "place", "locate", "anchor"],
        correct: 0
    },
    {
        category: "CSS",
        question: "Какое значение position фиксирует элемент относительно окна?",
        answers: ["absolute", "relative", "fixed", "static"],
        correct: 2
    },
    {
        category: "CSS",
        question: "Как изменить направление flex-контейнера?",
        answers: [
            "flex-direction",
            "flex-flow",
            "direction",
            "flex-wrap"
        ],
        correct: 0
    },
    // JavaScript вопросы (базовый уровень)
    {
        category: "JS",
        question: "Что означает JavaScript?",
        answers: [
            "Just Another Scripting Language",
            "Java Simple Tool",
            "High-level Programming Language",
            "Java Style Type"
        ],
        correct: 2
    },
    {
        category: "JS",
        question: "Как объявить переменную в современном JavaScript?",
        answers: ["variable myVar", "let myVar", "v myVar", "dim myVar"],
        correct: 1
    },
    {
        category: "JS",
        question: "Как вывести сообщение в консоль?",
        answers: ["print()", "console.log()", "System.out()", "echo()"],
        correct: 1
    },
    {
        category: "JS",
        question: "Как создать функцию в JavaScript?",
        answers: [
            "function myFunc()",
            "def myFunc()",
            "func myFunc()",
            "create myFunc()"
        ],
        correct: 0
    },
    {
        category: "JS",
        question: "Какое ключевое слово используется для возврата значения из функции?",
        answers: ["back", "return", "yield", "exit"],
        correct: 1
    },
    {
        category: "JS",
        question: "Как написать условие 'если' в JavaScript?",
        answers: ["when", "if", "then", "when"],
        correct: 1
    },
    {
        category: "JS",
        question: "Как создать массив в JavaScript?",
        answers: [
            "let arr = {}",
            "let arr = []",
            "let arr = ()",
            "let arr = <>"
        ],
        correct: 1
    },
    {
        category: "JS",
        question: "Как получить длину массива?",
        answers: ["array.size", "array.length", "array.count", "array.items"],
        correct: 1
    },
    {
        category: "JS",
        question: "Какое значение имеет переменная, объявленная без присваивания?",
        answers: ["null", "0", "undefined", "empty"],
        correct: 2
    },
    {
        category: "JS",
        question: "Как проверить тип данных переменной?",
        answers: ["checkType()", "typeof", "getType()", "type()"],
        correct: 1
    },
    {
        category: "JS",
        question: "Что вернёт выражение 2 + '2' в JavaScript?",
        answers: ["4", "22", "NaN", "Ошибка"],
        correct: 1
    },
    {
        category: "JS",
        question: "Как создать объект в JavaScript?",
        answers: [
            "let obj = []",
            "let obj = {}",
            "let obj = ()",
            "let obj = new Object[]"
        ],
        correct: 1
    },
    {
        category: "JS",
        question: "Как обратиться к свойству объекта?",
        answers: [
            "obj->property",
            "obj.property",
            "obj:property",
            "obj#property"
        ],
        correct: 1
    },
    {
        category: "JS",
        question: "Какой метод добавляет элемент в конец массива?",
        answers: ["pop()", "shift()", "push()", "unshift()"],
        correct: 2
    },
    {
        category: "JS",
        question: "Что такое DOM?",
        answers: [
            "Data Object Model",
            "Document Object Model",
            "Digital Ordinance Model",
            "Desktop Orientation Mode"
        ],
        correct: 1
    },
    {
        category: "JS",
        question: "Как найти элемент по id в DOM?",
        answers: [
            "document.selectId()",
            "document.getElementById()",
            "document.querySelectorId()",
            "document.findId()"
        ],
        correct: 1
    },
    {
        category: "JS",
        question: "Какое событие срабатывает при клике?",
        answers: ["onchange", "onmouseover", "onclick", "onpress"],
        correct: 2
    },
    {
        category: "JS",
        question: "Как предотвратить стандартное поведение события?",
        answers: [
            "event.stop()",
            "event.preventDefault()",
            "event.block()",
            "event.halt()"
        ],
        correct: 1
    },
    {
        category: "JS",
        question: "Что вернёт typeof null?",
        answers: ["null", "undefined", "object", "number"],
        correct: 2
    },
    {
        category: "JS",
        question: "Как записать стрелочную функцию?",
        answers: [
            "() => {}",
            "-> ()",
            "=> ()",
            "function => ()"
        ],
        correct: 0
    }
];

// Состояние викторины
let currentState = {
    currentQuestion: 0,
    score: 0,
    correctAnswers: 0,
    shuffledQuestions: []
};

// DOM элементы
const welcomeScreen = document.getElementById('welcome-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const quitBtn = document.getElementById('quit-btn');
const restartBtn = document.getElementById('restart-btn');
const progressBar = document.getElementById('progress-bar');
const currentQuestionEl = document.getElementById('current-question');
const totalQuestionsHeader = document.getElementById('total-questions-header');
const currentScoreEl = document.getElementById('current-score');
const questionCategory = document.getElementById('question-category');
const questionText = document.getElementById('question-text');
const answersContainer = document.getElementById('answers-container');
const totalQuestionsEl = document.getElementById('total-questions');
const finalScoreEl = document.getElementById('final-score');
const correctAnswersEl = document.getElementById('correct-answers');
const accuracyEl = document.getElementById('accuracy');
const resultTitle = document.getElementById('result-title');
const resultMessage = document.getElementById('result-message');
const resultIcon = document.getElementById('result-icon');
const htmlCountEl = document.getElementById('html-count');
const cssCountEl = document.getElementById('css-count');
const jsCountEl = document.getElementById('js-count');

// Подсчёт вопросов по категориям
function updateCategoryCounts() {
    const htmlCount = questions.filter(q => q.category === 'HTML').length;
    const cssCount = questions.filter(q => q.category === 'CSS').length;
    const jsCount = questions.filter(q => q.category === 'JS').length;
    htmlCountEl.textContent = htmlCount;
    cssCountEl.textContent = cssCount;
    jsCountEl.textContent = jsCount;
    document.getElementById('total-questions').textContent = questions.length;
}

updateCategoryCounts();

// Перемешивание массива (алгоритм Фишера-Йетса)
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// Форматирование буквы ответа
function getAnswerLetter(index) {
    return String.fromCharCode(65 + index);
}

// Обновление прогресса
function updateProgress() {
    const progress = ((currentState.currentQuestion + 1) / currentState.shuffledQuestions.length) * 100;
    progressBar.style.width = `${progress}%`;
    currentQuestionEl.textContent = currentState.currentQuestion + 1;
    totalQuestionsHeader.textContent = currentState.shuffledQuestions.length;
    currentScoreEl.textContent = currentState.score;
}

// Отображение вопроса
function showQuestion() {
    const question = currentState.shuffledQuestions[currentState.currentQuestion];

    questionCategory.textContent = question.category;
    questionCategory.setAttribute('data-category', question.category);
    questionText.textContent = question.question;

    answersContainer.innerHTML = '';

    question.answers.forEach((answer, index) => {
        const btn = document.createElement('button');
        btn.className = 'answer-btn';
        
        const letterSpan = document.createElement('span');
        letterSpan.className = 'answer-letter';
        letterSpan.textContent = getAnswerLetter(index);
        
        const textSpan = document.createElement('span');
        textSpan.className = 'answer-text';
        textSpan.textContent = answer;
        
        btn.appendChild(letterSpan);
        btn.appendChild(textSpan);
        btn.addEventListener('click', () => selectAnswer(index, btn));
        answersContainer.appendChild(btn);
    });

    nextBtn.classList.add('hidden');
    updateProgress();
}

// Выбор ответа
function selectAnswer(selectedIndex, selectedBtn) {
    const question = currentState.shuffledQuestions[currentState.currentQuestion];
    const allButtons = answersContainer.querySelectorAll('.answer-btn');
    
    // Блокируем все кнопки
    allButtons.forEach(btn => btn.disabled = true);
    
    // Показываем правильный и неправильный ответы
    if (selectedIndex === question.correct) {
        selectedBtn.classList.add('correct');
        currentState.score += 10;
        currentState.correctAnswers++;
    } else {
        selectedBtn.classList.add('wrong');
        allButtons[question.correct].classList.add('correct');
    }
    
    currentScoreEl.textContent = currentState.score;
    nextBtn.classList.remove('hidden');
}

// Переход к следующему вопросу
function nextQuestion() {
    currentState.currentQuestion++;
    
    if (currentState.currentQuestion >= currentState.shuffledQuestions.length) {
        showResults();
    } else {
        showQuestion();
    }
}

// Показ результатов
function showResults() {
    quizScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    
    const totalQuestions = currentState.shuffledQuestions.length;
    const accuracy = Math.round((currentState.correctAnswers / totalQuestions) * 100);
    
    finalScoreEl.textContent = currentState.score;
    correctAnswersEl.textContent = `${currentState.correctAnswers}/${totalQuestions}`;
    accuracyEl.textContent = `${accuracy}%`;
    
    // Определение результата
    if (accuracy >= 90) {
        resultIcon.textContent = '🏆';
        resultTitle.textContent = 'Великолепно!';
        resultMessage.textContent = 'Вы настоящий эксперт в HTML и CSS!';
    } else if (accuracy >= 70) {
        resultIcon.textContent = '🎉';
        resultTitle.textContent = 'Отличная работа!';
        resultMessage.textContent = 'Хорошие знания, но есть куда расти!';
    } else if (accuracy >= 50) {
        resultIcon.textContent = '👍';
        resultTitle.textContent = 'Неплохо!';
        resultMessage.textContent = 'Вы на правильном пути, продолжайте учиться!';
    } else {
        resultIcon.textContent = '📚';
        resultTitle.textContent = 'Продолжайте учиться!';
        resultMessage.textContent = 'Практика поможет вам стать лучше!';
    }
}

// Начало викторины
function startQuiz() {
    currentState = {
        currentQuestion: 0,
        score: 0,
        correctAnswers: 0,
        shuffledQuestions: shuffleArray(questions)
    };
    
    totalQuestionsEl.textContent = currentState.shuffledQuestions.length;
    welcomeScreen.classList.add('hidden');
    quizScreen.classList.remove('hidden');
    showQuestion();
}

// Перезапуск викторины
function restartQuiz() {
    resultScreen.classList.add('hidden');
    startQuiz();
}

// Выход в меню
function quitQuiz() {
    quizScreen.classList.add('hidden');
    welcomeScreen.classList.remove('hidden');
}

// Обработчики событий
startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', nextQuestion);
quitBtn.addEventListener('click', quitQuiz);
restartBtn.addEventListener('click', restartQuiz);
