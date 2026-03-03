document.addEventListener('DOMContentLoaded', function() {
    // Create confetti effect
    createConfetti();
    
    // Add interactive hover effects
    addInteractiveEffects();
    
    // Initialize audio player with custom styling
    initializeAudioPlayer();
    
    // Add color splash animation on click
    addClickColorSplash();
});

function createConfetti() {
    const colors = ['#ff6b6b', '#4ecdc4', '#ffe66d', '#a8e6cf', '#ff8cc8', '#a29bfe'];
    
    setInterval(() => {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-10px';
        confetti.style.borderRadius = '50%';
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '9999';
        confetti.style.animation = 'fall 3s linear';
        
        document.body.appendChild(confetti);
        
        setTimeout(() => {
            confetti.remove();
        }, 3000);
    }, 300);
}

function addInteractiveEffects() {
    // Add hover effect to message cards
    const messageCards = document.querySelectorAll('.message-card');
    
    messageCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Add rainbow effect to title on hover
    const mainTitle = document.querySelector('.main-title');
    let hue = 0;
    
    mainTitle.addEventListener('mouseenter', function() {
        this.style.animation = 'rainbow 2s linear infinite';
    });
    
    mainTitle.addEventListener('mouseleave', function() {
        this.style.animation = 'pulse 2s infinite';
    });
}

function initializeAudioPlayer() {
    const audio = document.getElementById('holi-song');
    const playButton = document.querySelector('.play-button');
    
    // Add custom play/pause functionality
    if (audio) {
        audio.addEventListener('play', function() {
            createMusicVisualization();
        });
        
        audio.addEventListener('pause', function() {
            stopMusicVisualization();
        });
    }
}

function createMusicVisualization() {
    const musicSection = document.querySelector('.music-section');
    
    // Create pulsing effect when music plays
    musicSection.style.animation = 'pulse 1s ease-in-out infinite';
}

function stopMusicVisualization() {
    const musicSection = document.querySelector('.music-section');
    musicSection.style.animation = 'none';
}

function addClickColorSplash() {
    document.addEventListener('click', function(e) {
        // Don't create splash on form elements
        if (e.target.tagName === 'BUTTON' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT') {
            return;
        }
        
        createColorSplash(e.clientX, e.clientY);
    });
}

function createColorSplash(x, y) {
    const colors = ['#ff6b6b', '#4ecdc4', '#ffe66d', '#a8e6cf', '#ff8cc8', '#a29bfe'];
    const splashCount = 8;
    
    for (let i = 0; i < splashCount; i++) {
        const splash = document.createElement('div');
        splash.style.position = 'fixed';
        splash.style.width = '20px';
        splash.style.height = '20px';
        splash.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        splash.style.borderRadius = '50%';
        splash.style.left = x + 'px';
        splash.style.top = y + 'px';
        splash.style.pointerEvents = 'none';
        splash.style.zIndex = '9999';
        splash.style.transform = 'translate(-50%, -50%)';
        
        const angle = (360 / splashCount) * i;
        const distance = 100 + Math.random() * 50;
        const duration = 1000 + Math.random() * 500;
        
        splash.style.animation = `splash ${duration}ms ease-out`;
        splash.style.setProperty('--angle', angle + 'deg');
        splash.style.setProperty('--distance', distance + 'px');
        
        document.body.appendChild(splash);
        
        setTimeout(() => {
            splash.remove();
        }, duration);
    }
}

function shareWish() {
    const wishInput = document.getElementById('wish-input');
    const wishDisplay = document.getElementById('wish-display');
    const wishText = wishInput.value.trim();
    
    if (wishText === '') {
        showNotification('Please write a wish before sharing!');
        return;
    }
    
    // Create wish card
    const wishCard = document.createElement('div');
    wishCard.className = 'wish-card';
    wishCard.style.cssText = `
        background: linear-gradient(45deg, #ff6b6b, #feca57);
        color: white;
        padding: 20px;
        border-radius: 15px;
        margin-bottom: 15px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        animation: slideIn 0.5s ease-out;
        position: relative;
    `;
    
    wishCard.innerHTML = `
        <p style="margin: 0; font-size: 1.1rem; line-height: 1.5;">${wishText}</p>
        <button onclick="this.parentElement.remove()" style="
            position: absolute;
            top: 10px;
            right: 10px;
            background: rgba(255,255,255,0.3);
            border: none;
            color: white;
            border-radius: 50%;
            width: 25px;
            height: 25px;
            cursor: pointer;
            font-size: 16px;
            display: flex;
            align-items: center;
            justify-content: center;
        ">×</button>
    `;
    
    wishDisplay.appendChild(wishCard);
    wishInput.value = '';
    
    // Create celebration effect
    createCelebration();
    
    showNotification('Your Holi wish has been shared! 🎨');
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(45deg, #4ecdc4, #44a3aa);
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        box-shadow: 0 5px 20px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideInRight 0.5s ease-out;
        font-size: 1rem;
    `;
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.5s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 500);
    }, 3000);
}

function createCelebration() {
    const colors = ['#ff6b6b', '#4ecdc4', '#ffe66d', '#a8e6cf', '#ff8cc8', '#a29bfe'];
    const celebrationCount = 20;
    
    for (let i = 0; i < celebrationCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.width = '15px';
            confetti.style.height = '15px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.top = '-15px';
            confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
            confetti.style.pointerEvents = 'none';
            confetti.style.zIndex = '9999';
            confetti.style.animation = `fall ${2 + Math.random() * 2}s linear`;
            
            document.body.appendChild(confetti);
            
            setTimeout(() => {
                confetti.remove();
            }, 4000);
        }, i * 50);
    }
}

// Add CSS animations dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes fall {
        to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }
    
    @keyframes splash {
        to {
            transform: translate(-50%, -50%) rotate(calc(var(--angle) + 360deg)) translateX(var(--distance));
            opacity: 0;
        }
    }
    
    @keyframes rainbow {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
    }
    
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateY(-20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }
`;
document.head.appendChild(style);
