import './style.css'

const questionContent = document.getElementById('question-content');
const successContent = document.getElementById('success-content');
const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');

// Sound effects (optional, but fun - using browser synth or empty for now to avoid auto-play issues)
// keeping it visual for simplicity

function handleSuccess() {
  questionContent.classList.add('hidden');
  successContent.classList.remove('hidden');
  createConfetti();
}

function moveNoButton() {
  // Get container dimensions
  const container = document.querySelector('.card'); // constrain to card or window? Window is funner.
  // Actually, keeping it in the window but outside the immediate cursor area is best.
  // Let's keep it simple: random position in the window, but within safe bounds.
  
  const width = window.innerWidth - noBtn.offsetWidth;
  const height = window.innerHeight - noBtn.offsetHeight;
  
  const randomX = Math.floor(Math.random() * (width - 100)) + 50;
  const randomY = Math.floor(Math.random() * (height - 100)) + 50;
  
  noBtn.style.position = 'fixed'; // Change to fixed to move freely
  noBtn.style.left = `${randomX}px`;
  noBtn.style.top = `${randomY}px`;
  
  // Optional: Change text to "Yes" after a few tries
  const phrases = ["No", "Are you sure?", "Really?", "Think again!", "Just click Yes!", "Yes"];
  const currentText = noBtn.innerText;
  let index = phrases.indexOf(currentText);
  if (index < phrases.length - 1 && index !== -1) {
      noBtn.innerText = phrases[index + 1];
  } else if (index === -1) {
      noBtn.innerText = phrases[1];
  }
  
  // If it turns to "Yes", styling could change too, but let's keep it simple for now
}

// Event Listeners
yesBtn.addEventListener('click', handleSuccess);

// Interaction for No button
// On desktop, it runs away on hover
noBtn.addEventListener('mouseover', moveNoButton);

// On mobile (or if clicked fast), it triggers success
noBtn.addEventListener('click', handleSuccess);
noBtn.addEventListener('touchstart', (e) => {
    // Prevent default to stop click if we want it to run away on touch too? 
    // Usually touch is hard to hover. Let's make it move on touch start.
    e.preventDefault(); 
    moveNoButton();
});

// Simple Confetti Implementation
function createConfetti() {
  const colors = ['#ff4b6e', '#ff8fa3', '#ffffff', '#FFD700'];
  
  for (let i = 0; i < 100; i++) {
    const confetti = document.createElement('div');
    confetti.className = 'confetti';
    confetti.style.left = Math.random() * 100 + 'vw';
    confetti.style.animationDuration = Math.random() * 3 + 2 + 's';
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    document.body.appendChild(confetti);
    
    // Cleanup
    setTimeout(() => {
        confetti.remove();
    }, 5000);
  }
}

// Add global CSS for confetti specifically here if not in main CSS, 
// but we added a placeholder in CSS. Let's ensure the animation works.
const style = document.createElement('style');
style.innerHTML = `
@keyframes fall {
  0% { transform: translateY(-100vh) rotate(0deg); }
  100% { transform: translateY(100vh) rotate(720deg); }
}
.confetti {
  position: absolute;
  top: -10px;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  pointer-events: none;
  z-index: 100;
}
`;
document.head.appendChild(style);
