let correctCount = 0;
let questionsAnswered = 0;
const totalQuestions = 5; 

function checkAnswer(button, isCorrect) {
    let parent = button.parentElement;
    let buttons = parent.querySelectorAll('.quiz-btn');
    
    // Lock buttons in this question block
    buttons.forEach(btn => btn.disabled = true);
    
    questionsAnswered++;
    
    // Create a fresh clean text indicator element block
    let statusText = document.createElement('span');
    statusText.className = "status-badge";
    
    if (isCorrect) {
        correctCount++;
        button.style.backgroundColor = "#2ecc71";
        button.style.color = "#FFFFFF";
        statusText.innerText = "  Correct!";
    } else {
        button.style.backgroundColor = "#e74c3c";
        button.style.color = "#FFFFFF";
        statusText.innerText = " ❌ Wrong";
    }
    
    // Append the status text safely next to the element name block
    button.appendChild(statusText);

    if (questionsAnswered === totalQuestions) {
        showFinalScore();
    }
}

function showFinalScore() {
    document.getElementById('quiz-scoreboard').style.display = "block";
    document.getElementById('points-earned').innerText = correctCount;
    document.getElementById('points-possible').innerText = totalQuestions;

    let percentage = Math.round((correctCount / totalQuestions) * 100);
    document.getElementById('percentage-display').innerText = "(" + percentage + "%)";

    let message = "";
    if (correctCount === totalQuestions) {
        message = "Flawless! 🌟 Absolute element mastery achieved!";
    } else if (correctCount >= 3) {
        message = "Nice job! You passed with flying colors.";
    } else {
        message = "Keep studying! Your SSD database holds all the secrets to a 5/5 score.";
    }
    
    document.getElementById('grade-message').innerText = message;
}

// BULLETPROOF RESTORE ENGINE
function resetQuiz() {
    correctCount = 0;
    questionsAnswered = 0;
    
    document.getElementById('quiz-scoreboard').style.display = "none";
    
    let allButtons = document.querySelectorAll('.quiz-btn');
    allButtons.forEach(btn => {
        btn.disabled = false;
        btn.style.backgroundColor = ""; 
        btn.style.color = "";           
        
        // Find the status badge we appended and wipe it clean away
        let badge = btn.querySelector('.status-badge');
        if (badge) {
            badge.remove();
        }
    });
}
