// Создание анимированных облаков
function createCloud() {
    const cloudDiv = document.createElement('div');
    cloudDiv.classList.add('cloud');
    const size = Math.random() * 180 + 60;
    cloudDiv.style.width = size + 'px';
    cloudDiv.style.height = (size * 0.6) + 'px';
    cloudDiv.style.left = Math.random() * 100 + '%';
    cloudDiv.style.bottom = Math.random() * 80 + '%';
    cloudDiv.style.animationDuration = Math.random() * 40 + 30 + 's';
    cloudDiv.style.animationDelay = Math.random() * 20 + 's';
    cloudDiv.style.opacity = Math.random() * 0.4 + 0.2;
    document.getElementById('cloudContainer').appendChild(cloudDiv);
    setTimeout(() => cloudDiv.remove(), 50000);
}

// Запускаем облака
if (document.getElementById('cloudContainer')) {
    setInterval(createCloud, 5000);
    for (let i = 0; i < 12; i++) setTimeout(createCloud, i * 800);
}

// Калькулятор на странице услуг
const storageRange = document.getElementById('storageRange');
const storageVal = document.getElementById('storageVal');
const priceDisplay = document.getElementById('priceDisplay');

if (storageRange && storageVal && priceDisplay) {
    function updatePrice() {
        const gb = parseInt(storageRange.value);
        storageVal.innerText = gb + ' ГБ';
        const price = (gb * 0.1).toFixed(2);
        priceDisplay.innerText = price;
    }
    storageRange.addEventListener('input', updatePrice);
    updatePrice();
}

// Кнопка чата
const chatBtn = document.getElementById('chatBtn');
if (chatBtn) {
    chatBtn.addEventListener('click', () => {
        alert('Напишите нам в Telegram @skyvault_support или позвоните +375295080477');
    });
}

// Плавный скролл для якорей (только если есть внутренние ссылки на этой же странице)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId !== '#' && targetId !== '#') {
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});