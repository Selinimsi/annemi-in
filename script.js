// Verilerimiz
const topics = [
    {
        id: 1,
        title: "JavaScript Temelleri",
        icon: "fab fa-js",
        description: "JavaScript'in temel kavramlarını öğren",
        lesson: `
            <h3>JavaScript Nedir?</h3>
            <p>JavaScript, web sayfalarını interaktif hale getirmek için kullanılan bir programlama dilidir.</p>
            <h3>Önemli Konular:</h3>
            <ul>
                <li>Değişkenler (let, const, var)</li>
                <li>Fonksiyonlar</li>
                <li>Koşul İfadeleri (if/else)</li>
                <li>Döngüler (for, while)</li>
            </ul>
        `,
        questions: [
            {
                question: "JavaScript hangi amaçla kullanılır?",
                options: [
                    "Web sayfalarını interaktif yapmak",
                    "Veritabanı oluşturmak", 
                    "Resim düzenlemek",
                    "İşletim sistemi yazmak"
                ],
                correctAnswer: 0
            },
            {
                question: "Hangisi JavaScript değişken tanımlama anahtar kelimesi değildir?",
                options: ["let", "var", "const", "int"],
                correctAnswer: 3
            }
        ]
    },
    {
        id: 2,
        title: "HTML & CSS",
        icon: "fab fa-html5",
        description: "Web geliştirmenin temelleri",
        lesson: `
            <h3>HTML Nedir?</h3>
            <p>Web sayfalarının yapısını oluşturur.</p>
            <h3>CSS Nedir?</h3>
            <p>Web sayfalarının görünümünü düzenler.</p>
        `,
        questions: [
            {
                question: "HTML'in açılımı nedir?",
                options: [
                    "HyperText Markup Language",
                    "HighTech Modern Language", 
                    "Hyper Transfer Markup Language",
                    "Home Tool Markup Language"
                ],
                correctAnswer: 0
            }
        ]
    }
];

// Uygulama durumu
let currentState = {
    topic: null,
    questionIndex: 0,
    score: 0
};

// DOM Elementleri
const topicSelection = document.getElementById('topicSelection');
const lessonScreen = document.getElementById('lessonScreen');
const quizScreen = document.getElementById('quizScreen');
const topicsContainer = document.getElementById('topicsContainer');
const lessonTitle = document.getElementById('lessonTitle');
const lessonContent = document.getElementById('lessonContent');
const startQuizBtn = document.getElementById('startQuiz');
const backToTopicsBtn = document.getElementById('backToTopics');
const questionText = document.getElementById('questionText');
const optionsContainer = document.getElementById('optionsContainer');
const nextBtn = document.getElementById('nextBtn');
const questionCounter = document.getElementById('questionCounter');
const scoreDisplay = document.getElementById('scoreDisplay');
const resultDiv = document.getElementById('result');
const scoreText = document.getElementById('scoreText');
const restartBtn = document.getElementById('restartBtn');

// Konuları göster
function showTopics() {
    topicsContainer.innerHTML = '';
    
    topics.forEach(topic => {
        const topicCard = document.createElement('div');
        topicCard.className = 'topic-card';
        topicCard.innerHTML = `
            <div class="topic-icon">
                <i class="${topic.icon}"></i>
            </div>
            <h3>${topic.title}</h3>
            <p>${topic.description}</p>
            <p><small>${topic.questions.length} soru</small></p>
        `;
        
        topicCard.addEventListener('click', () => selectTopic(topic));
        topicsContainer.appendChild(topicCard);
    });
}

// Konu seç
function selectTopic(topic) {
    currentState.topic = topic;
    currentState.questionIndex = 0;
    currentState.score = 0;
    
    lessonTitle.textContent = topic.title;
    lessonContent.innerHTML = topic.lesson;
    
    topicSelection.style.display = 'none';
    lessonScreen.style.display = 'block';
}

// Testi başlat
startQuizBtn.addEventListener('click', () => {
    lessonScreen.style.display = 'none';
    quizScreen.style.display = 'block';
    loadQuestion();
});

// Konulara dön
backToTopicsBtn.addEventListener('click', () => {
    lessonScreen.style.display = 'none';
    topicSelection.style.display = 'block';
});

// Soruyu yükle
function loadQuestion() {
    const topic = currentState.topic;
    const question = topic.questions[currentState.questionIndex];
    
    // Bilgileri güncelle
    questionCounter.textContent = `Soru ${currentState.questionIndex + 1}/${topic.questions.length}`;
    scoreDisplay.textContent = `Skor: ${currentState.score}`;
    
    // Soruyu göster
    questionText.textContent = question.question;
    
    // Seçenekleri oluştur
    optionsContainer.innerHTML = '';
    question.options.forEach((option, index) => {
        const optionBtn = document.createElement('button');
        optionBtn.className = 'option';
        optionBtn.textContent = option;
        
        optionBtn.addEventListener('click', () => checkAnswer(index, optionBtn));
        optionsContainer.appendChild(optionBtn);
    });
    
    // Butonları sıfırla
    nextBtn.style.display = 'none';
    resultDiv.style.display = 'none';
}

// Cevabı kontrol et
function checkAnswer(selectedIndex, button) {
    const question = currentState.topic.questions[currentState.questionIndex];
    
    // Tüm butonları devre dışı bırak
    document.querySelectorAll('.option').forEach(opt => {
        opt.style.pointerEvents = 'none';
    });
    
    // Doğru cevabı bul
    const correctIndex = question.correctAnswer;
    
    // Seçenekleri işaretle
    document.querySelectorAll('.option')[correctIndex].classList.add('correct');
    
    if (selectedIndex === correctIndex) {
        // Doğru cevap
        button.classList.add('correct');
        currentState.score++;
        scoreDisplay.textContent = `Skor: ${currentState.score}`;
    } else {
        // Yanlış cevap
        button.classList.add('incorrect');
    }
    
    // Sonraki butonunu göster
    nextBtn.style.display = 'block';
}

// Sonraki soru
nextBtn.addEventListener('click', () => {
    currentState.questionIndex++;
    
    if (currentState.questionIndex < currentState.topic.questions.length) {
        loadQuestion();
    } else {
        showResults();
    }
});

// Sonuçları göster
function showResults() {
    const total = currentState.topic.questions.length;
    const percentage = Math.round((currentState.score / total) * 100);
    
    questionText.style.display = 'none';
    optionsContainer.style.display = 'none';
    nextBtn.style.display = 'none';
    resultDiv.style.display = 'block';
    
    let message = '';
    if (percentage === 100) {
        message = "Mükemmel! Tüm soruları doğru bildin! 🎯";
    } else if (percentage >= 70) {
        message = "Harika! Konuyu iyi anlamışsın! 👍";
    } else {
        message = "Biraz daha çalışmalısın. Tekrar dene! 💪";
    }
    
    scoreText.textContent = `Skorun: ${currentState.score}/${total} - ${message}`;
}

// Yeniden başlat
restartBtn.addEventListener('click', () => {
    currentState.questionIndex = 0;
    currentState.score = 0;
    
    questionText.style.display = 'block';
    optionsContainer.style.display = 'block';
    resultDiv.style.display = 'none';
    
    loadQuestion();
});

// Uygulamayı başlat
showTopics();