document.addEventListener('DOMContentLoaded', () => {
    const body = document.body;
    
    // Remove loading class
    setTimeout(() => {
        body.classList.remove("not-loaded");
    }, 1000);

    // Generate Stars
    function createStars() {
        const starCount = 150;
        for (let i = 0; i < starCount; i++) {
            const star = document.createElement('div');
            star.classList.add('star');
            
            const x = Math.random() * window.innerWidth;
            const y = Math.random() * window.innerHeight;
            const size = Math.random() * 2 + 1; // 1px to 3px
            const duration = Math.random() * 3 + 2; // 2s to 5s
            const opacity = Math.random();
            
            star.style.left = `${x}px`;
            star.style.top = `${y}px`;
            star.style.width = `${size}px`;
            star.style.height = `${size}px`;
            star.style.setProperty('--duration', `${duration}s`);
            star.style.setProperty('--opacity', opacity);
            
            document.body.appendChild(star);
        }
    }
    
    createStars();

    // Add extra decorative particles (sparkles)
    function addPollen() {
        const pollen = document.createElement('div');
        pollen.style.position = 'absolute';
        pollen.style.width = '4px';
        pollen.style.height = '4px';
        pollen.style.background = 'radial-gradient(circle, #fff 0%, transparent 70%)';
        pollen.style.borderRadius = '50%';
        pollen.style.opacity = '0.8';
        pollen.style.pointerEvents = 'none';
        pollen.style.zIndex = '20';
        
        // Start near the bouquet center (top part)
        const wrapper = document.querySelector('.bouquet-wrapper');
        if (wrapper) {
            const rect = wrapper.getBoundingClientRect();
            // Random position around the flowers
            const startX = rect.left + rect.width / 2 + (Math.random() - 0.5) * 200;
            const startY = rect.top + rect.height / 3 + (Math.random() - 0.5) * 100;
            
            pollen.style.left = startX + 'px';
            pollen.style.top = startY + 'px';
            
            document.body.appendChild(pollen);
            
            // Animate
            const duration = Math.random() * 2000 + 1000;
            const moveX = (Math.random() - 0.5) * 100;
            const moveY = (Math.random() - 0.5) * 100 - 50; // Tend to float up
            
            const keyframes = [
                { transform: 'translate(0, 0) scale(0)', opacity: 0 },
                { transform: 'translate(0, 0) scale(1)', opacity: 1, offset: 0.2 },
                { transform: `translate(${moveX}px, ${moveY}px) scale(0)`, opacity: 0 }
            ];
            
            const animation = pollen.animate(keyframes, {
                duration: duration,
                easing: 'ease-out'
            });
            
            animation.onfinish = () => pollen.remove();
        }
    }

    // Add pollen less frequently
    setInterval(addPollen, 200);
});
