const typingText = document.getElementById('typing-text');
const texts = [
    "Hello, World!",
    "Welcome to the typing animation",
    "Watch me type and erase",
    "This is hypnotic...",
    "Keep watching...",
    "Almost there...",
    "And repeat!",
    "Infinite loop of text",
    "The cursor blinks...",
    "Text appears and disappears",
    "Like magic on the screen",
    "Mesmerizing patterns",
    "Code comes to life",
    "Characters dance before you",
    "Each word tells a story",
    "The rhythm never stops",
    "Type... pause... delete... repeat",
    "A digital meditation",
    "Focus on the flow",
    "Let your mind wander",
    "The screen never sleeps",
    "Endless possibilities",
    "Creative expression",
    "Technology meets art",
    "Simple yet profound",
    "Watch the transformation",
    "Every moment is unique",
    "The cycle continues",
    "Time stands still",
    "Pure visual poetry"
];

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 100; // milliseconds per character
let deletingSpeed = 50; // milliseconds per character
let pauseTime = 2000; // pause before deleting (in milliseconds)

function typeText() {
    const currentText = texts[textIndex];
    
    if (!isDeleting) {
        // Typing forward
        typingText.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
        
        if (charIndex === currentText.length) {
            // Finished typing, wait then start deleting
            setTimeout(() => {
                isDeleting = true;
                typeText();
            }, pauseTime);
        } else {
            setTimeout(typeText, typingSpeed);
        }
    } else {
        // Deleting backward
        typingText.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
        
        if (charIndex === 0) {
            // Finished deleting, move to next text
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            setTimeout(typeText, 500); // Brief pause before next text
        } else {
            setTimeout(typeText, deletingSpeed);
        }
    }
}

// Start the animation
typeText();

