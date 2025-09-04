// Simple Birthday Website for Ayrisha

let currentSlide = 0;
let slides = document.querySelectorAll('.slide');
let totalSlides = slides.length;
let slideInterval;
let usedSlides = new Set();

// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    // Auto-play music when page loads
    setTimeout(() => {
        playMusic();
    }, 1000); // Small delay to ensure page is fully loaded
    
    // Music control button
    const playBtn = document.getElementById('playBtn');
    playBtn.addEventListener('click', function() {
        toggleMusic();
    });
});

// Slideshow Functions
function getRandomSlide() {
    // If all slides have been shown, reset the used slides
    if (usedSlides.size >= totalSlides) {
        usedSlides.clear();
    }
    
    let randomIndex;
    do {
        randomIndex = Math.floor(Math.random() * totalSlides);
    } while (usedSlides.has(randomIndex));
    
    usedSlides.add(randomIndex);
    return randomIndex;
}

function showSlide(n) {
    slides[currentSlide].classList.remove('active');
    currentSlide = n;
    slides[currentSlide].classList.add('active');
    addCuteEffect();
}

function showRandomSlide() {
    const randomIndex = getRandomSlide();
    showSlide(randomIndex);
}

function changeSlide(direction) {
    let newSlide = currentSlide + direction;
    
    // Cycle to the end if going before the first slide
    if (newSlide < 0) {
        newSlide = totalSlides - 1;
    }
    // Cycle to the beginning if going after the last slide
    else if (newSlide >= totalSlides) {
        newSlide = 0;
    }
    
    showSlide(newSlide);
}

function startSlideshow() {
    // Auto-play disabled - slideshow only changes on manual navigation
}

function resetSlideshow() {
    // Auto-play disabled - no need to reset
}


// Music Functions
function playMusic() {
    const audio = document.getElementById('backgroundMusic');
    const playBtn = document.getElementById('playBtn');
    
    audio.play().then(() => {
        playBtn.textContent = '⏸️ Pause Music';
        playBtn.style.background = 'rgba(255, 107, 157, 0.9)';
        playBtn.style.color = 'white';
    }).catch(error => {
        console.log('Audio play failed:', error);
        alert('Please click to start the music!');
    });
}

function pauseMusic() {
    const audio = document.getElementById('backgroundMusic');
    const playBtn = document.getElementById('playBtn');
    
    audio.pause();
    playBtn.textContent = '🎵 Play Music';
    playBtn.style.background = 'rgba(255, 255, 255, 0.9)';
    playBtn.style.color = '#333';
}

function toggleMusic() {
    const audio = document.getElementById('backgroundMusic');
    const playBtn = document.getElementById('playBtn');
    
    if (audio.paused) {
        playMusic();
    } else {
        pauseMusic();
    }
}

function toggleMute() {
    const audio = document.getElementById('backgroundMusic');
    const muteBtn = document.getElementById('muteBtn');
    
    if (audio.muted) {
        audio.muted = false;
        muteBtn.textContent = '🔊';
        muteBtn.style.background = 'rgba(255, 255, 255, 0.9)';
    } else {
        audio.muted = true;
        muteBtn.textContent = '🔇';
        muteBtn.style.background = 'rgba(255, 107, 157, 0.9)';
        muteBtn.style.color = 'white';
    }
}

// Keyboard Controls
document.addEventListener('keydown', function(e) {
    switch(e.key) {
        case 'ArrowLeft':
            changeSlide(-1);
            break;
        case 'ArrowRight':
            changeSlide(1);
            break;
        case ' ':
            e.preventDefault();
            toggleMusic();
            break;
        case 'm':
        case 'M':
            toggleMute();
            break;
    }
});

// Touch/Swipe Support for Mobile
let startX = 0;
let endX = 0;

document.addEventListener('touchstart', function(e) {
    startX = e.touches[0].clientX;
});

document.addEventListener('touchend', function(e) {
    endX = e.changedTouches[0].clientX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = startX - endX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe left - next slide
            changeSlide(1);
        } else {
            // Swipe right - previous slide
            changeSlide(-1);
        }
    }
}

// Add cute effects for slideshow
function addCuteEffect() {
    // Add floating hearts
    addFloatingHearts();
    
    // Add sparkle effect
    addSparkles();
    
    // Add cute bounce animation to the slide
    const activeSlide = document.querySelector('.slide.active');
    if (activeSlide) {
        activeSlide.style.animation = 'cuteBounce 0.6s ease-in-out';
        setTimeout(() => {
            activeSlide.style.animation = '';
        }, 600);
    }
}

function addFloatingHearts() {
    const heartEmojis = ['💖', '💕', '💗', '💝', '💘', '💞', '💓', '💟'];
    
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
            heart.style.position = 'fixed';
            heart.style.left = Math.random() * 100 + '%';
            heart.style.top = '100%';
            heart.style.fontSize = '20px';
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '1000';
            heart.style.animation = 'floatUp 4s ease-out forwards';
            
            document.body.appendChild(heart);
            
            setTimeout(() => {
                heart.remove();
            }, 4000);
        }, i * 200);
    }
}

function addSparkles() {
    const sparkleEmojis = ['✨', '⭐', '🌟', '💫', '✨', '⭐'];
    
    for (let i = 0; i < 8; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            sparkle.textContent = sparkleEmojis[Math.floor(Math.random() * sparkleEmojis.length)];
            sparkle.style.position = 'fixed';
            sparkle.style.left = Math.random() * 100 + '%';
            sparkle.style.top = Math.random() * 100 + '%';
            sparkle.style.fontSize = '15px';
            sparkle.style.pointerEvents = 'none';
            sparkle.style.zIndex = '1000';
            sparkle.style.animation = 'sparkle 2s ease-in-out forwards';
            
            document.body.appendChild(sparkle);
            
            setTimeout(() => {
                sparkle.remove();
            }, 2000);
        }, i * 150);
    }
}

// Add some fun animations
function addConfetti() {
    const colors = ['#ff6b9d', '#ff9a9e', '#fecfef', '#ffd3a5', '#a8e6cf'];
    
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.top = '-10px';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.borderRadius = '50%';
            confetti.style.pointerEvents = 'none';
            confetti.style.zIndex = '1000';
            confetti.style.animation = 'confettiFall 3s linear forwards';
            
            document.body.appendChild(confetti);
            
            setTimeout(() => {
                confetti.remove();
            }, 3000);
        }, i * 100);
    }
}

// Add cute animations CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes confettiFall {
        0% {
            transform: translateY(-100vh) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }
    
    @keyframes floatUp {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
        }
    }
    
    @keyframes sparkle {
        0% {
            transform: scale(0) rotate(0deg);
            opacity: 1;
        }
        50% {
            transform: scale(1.2) rotate(180deg);
            opacity: 0.8;
        }
        100% {
            transform: scale(0) rotate(360deg);
            opacity: 0;
        }
    }
    
    @keyframes cuteBounce {
        0%, 100% {
            transform: scale(1);
        }
        25% {
            transform: scale(1.05) rotate(1deg);
        }
        50% {
            transform: scale(1.1) rotate(-1deg);
        }
        75% {
            transform: scale(1.05) rotate(1deg);
        }
    }
    
    @keyframes heartBeat {
        0%, 100% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.1);
        }
    }
`;
document.head.appendChild(style);

// Add confetti on special occasions
setInterval(() => {
    if (Math.random() < 0.1) { // 10% chance every 3 seconds
        addConfetti();
    }
}, 3000);


console.log('🎉 Happy Birthday Ayrisha! Website loaded successfully! 🎂');