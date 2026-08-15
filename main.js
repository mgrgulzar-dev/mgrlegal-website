// Simple mobile menu toggle
document.addEventListener('DOMContentLoaded', function () {
    const menuBtn = document.getElementById('menuBtn');
    const nav = document.getElementById('mainNav');

    if (menuBtn && nav) {
        menuBtn.addEventListener('click', function () {
            if (nav.style.display === 'flex') {
                nav.style.display = 'none';
            } else {
                nav.style.display = 'flex';
                nav.style.flexDirection = 'column';
                nav.style.position = 'absolute';
                nav.style.top = '70px';
                nav.style.right = '5%';
                nav.style.background = '#0A1628';
                nav.style.padding = '20px';
                nav.style.borderRadius = '8px';
                nav.style.gap = '16px';
                nav.style.boxShadow = '0 10px 30px rgba(0,0,0,0.3)';
            }
        });
    }
});
