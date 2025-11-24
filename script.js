const wordLevels = {
    easy: [
        { word: "Bread", translation: "Хліб" },
        { word: "Milk", translation: "Молоко" },
        { word: "Apple", translation: "Яблуко" },
        { word: "Water", translation: "Вода" },
        { word: "Egg", translation: "Яйце" },
        { word: "Fish", translation: "Риба" },
        { word: "Tea", translation: "Чай" },
        { word: "Cake", translation: "Торт" },
        { word: "Juice", translation: "Сік" },
        { word: "Soup", translation: "Суп" }
    ],
    medium: [
        { word: "Cucumber", translation: "Огірок" },
        { word: "Breakfast", translation: "Сніданок" },
        { word: "Dinner", translation: "Вечеря" },
        { word: "Chicken", translation: "Курка" },
        { word: "Potato", translation: "Картопля" },
        { word: "Mushroom", translation: "Гриб" },
        { word: "Strawberry", translation: "Полуниця" },
        { word: "Butter", translation: "Масло" },
        { word: "Sausage", translation: "Ковбаса" },
        { word: "Onion", translation: "Цибуля" }
    ],
    hard: [
        { word: "Beverage", translation: "Напій" },
        { word: "Cuisine", translation: "Кухня" },
        { word: "Nutrition", translation: "Харчування" },
        { word: "Appetite", translation: "Апетит" },
        { word: "Ingredients", translation: "Інгредієнти" },
        { word: "Cauliflower", translation: "Цвітна капуста" },
        { word: "Pomegranate", translation: "Гранат" },
        { word: "Cinnamon", translation: "Кориця" },
        { word: "Wheat", translation: "Пшениця" },
        { word: "Aubergine", translation: "Баклажан" }
    ]
};

const TOTAL_WORDS = 10;
let selectedWords = [];
let currentStep = 0;
let correctCount = 0;
let incorrectCount = 0;
let currentWordIndex = 0;

function shuffle(array) {
    let tempArray = array.slice(); 
    for (let i = tempArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [tempArray[i], tempArray[j]] = [tempArray[j], tempArray[i]];
    }
    return tempArray;
}

function initializeQuiz() {
    let selectedLevel = $('input[name="level"]:checked').val();
    let wordsSource = wordLevels[selectedLevel];

    selectedWords = shuffle(wordsSource).slice(0, TOTAL_WORDS);

    currentStep = 1;
    correctCount = 0;
    incorrectCount = 0;
    currentWordIndex = 0;

    $('#final-results').hide();
    $('#quiz-area').show();
    
    updateStats();
    loadNextWord();
}

function loadNextWord() {
    if (currentWordIndex < selectedWords.length) {
        const wordObj = selectedWords[currentWordIndex];
        
        $('#current-word').text(wordObj.word); 
        $('#translation-input').val('').prop('disabled', false).focus(); 
        $('#validation-message').text('').hide().removeClass('correct incorrect'); 
        
        $('#check-button').prop('disabled', false).text('Перевірити');
    } else {
        showResults();
    }
}

function updateStats() {
    $('#current-step').text(currentStep);
    $('#correct-count').text(correctCount);
    $('#incorrect-count').text(incorrectCount);
    $('#total-words-display').text(selectedWords.length); 
}

function checkTranslation() {
    const userInput = $('#translation-input').val().trim();
    const currentWord = selectedWords[currentWordIndex];
    const validationMessage = $('#validation-message');

    if (userInput === "") {
        validationMessage.text('Будь ласка, введіть переклад.').addClass('incorrect').show();
        return;
    }

    if (userInput.toLowerCase() === currentWord.translation.toLowerCase()) {
        correctCount++;
        validationMessage.text('Вірно!').addClass('correct').removeClass('incorrect').show(); 
    } else {
        incorrectCount++;
        validationMessage.text(`Невірно. Правильно: ${currentWord.translation}`).addClass('incorrect').removeClass('correct').show();
    }
    
    $('#check-button').prop('disabled', true).text('Далі'); 
    $('#translation-input').prop('disabled', true);
    
    setTimeout(() => {
        currentWordIndex++;
        currentStep++;
        updateStats();
        loadNextWord();
    }, 2000);
}

function showResults() {
    const percentage = (correctCount / selectedWords.length) * 100;
    let level = '';

    if (percentage >= 90) {
        level = "Молодець! Ти дуже добре знаєш лексику стосовно їжі.";
    } else if (percentage >= 70) {
        level = "В тебе добре виходить, але треба трохи більше приділити уваги повторенню.";
    } else {
        level = "Ще багатенько треба вчити, але ти впораєшся!";
    }

    $('#final-correct').text(correctCount);
    $('#final-incorrect').text(incorrectCount);
    $('#language-level').text(level);
    
    $('#quiz-area').hide();
    $('#final-results').show();
}

$(document).ready(function() {
    
    initializeQuiz();

    $('#check-button').on('click', function() {
        if ($('#check-button:contains("Перевірити")').length > 0) {
             checkTranslation();
        } else {
             loadNextWord();
        }
    });

    $('#translation-input').on('keypress', function(e) {
        if(e.which === 13 && !$('#check-button').prop('disabled')) {
            checkTranslation();
        }
    });

    $('#restart-button').on('click', function() {
        initializeQuiz();
    });

    $('input[name="level"]').on('change', function() {
        initializeQuiz();
    });
});