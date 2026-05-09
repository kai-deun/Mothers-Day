document.addEventListener('DOMContentLoaded', () => {
    const openBtn = document.getElementById('open-gift-btn');
    const greetingPage = document.getElementById('greeting-page');
    const bloomPage = document.getElementById('bloom-page');

    openBtn.addEventListener('click', () => {
        // Smooth transition to the bloom page
        greetingPage.classList.remove('active');
        
        // Slight delay before activating bloom page for smoother visual transition
        setTimeout(() => {
            bloomPage.classList.add('active');
            
            // Optional: Restart animations if needed (handled by CSS .active transition)
        }, 100);
    });
});
