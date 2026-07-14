// Плавная навигация
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Проверка загруженности страницы
document.addEventListener('DOMContentLoaded', () => {
    console.log('🇬🇧 London Guide loaded successfully!');
    console.log('📱 Этот сайт оптимизирован для мобильных устройств');
    console.log('💡 Совет: Сохрани страницу для offline использования (Ctrl+S)');
    
    // Добавить анимацию загрузки
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.animation = `fadeIn 0.5s ease forwards`;
        card.style.animationDelay = `${index * 0.05}s`;
    });
});

// Анимация fadeIn
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// Копирование телефонов в буфер обмена
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('phone')) {
        const text = e.target.textContent;
        navigator.clipboard.writeText(text).then(() => {
            const originalText = e.target.textContent;
            e.target.textContent = '✓ Скопировано!';
            e.target.style.color = '#51cf66';
            setTimeout(() => {
                e.target.textContent = originalText;
                e.target.style.color = '#ff0000';
            }, 2000);
        }).catch(() => {
            alert('Номер: ' + text);
        });
    }
});

// Проверка интернета
function checkConnection() {
    if (!navigator.onLine) {
        console.warn('⚠️ Интернет не подключен');
    }
}

window.addEventListener('offline', checkConnection);
window.addEventListener('online', () => {
    console.log('✓ Интернет подключен');
});