// Основной JavaScript для CoffeeHub

document.addEventListener('DOMContentLoaded', function() {
    console.log('CoffeeHub загружен!');
    
    // ===== МОБИЛЬНОЕ МЕНЮ =====
    const menuToggle = document.getElementById('menuToggle');
    const nav = document.querySelector('.nav');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            nav.classList.toggle('active');
            this.innerHTML = nav.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        });
    }
    
    // ===== КОРЗИНА =====
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    const cartCount = document.querySelector('.cart-count');
    let cartItems = 0;
    
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productCard = this.closest('.product-card');
            const productName = productCard.querySelector('h3').textContent;
            const productPrice = productCard.querySelector('.product-price').textContent;
            
            // Увеличиваем счетчик
            cartItems++;
            if (cartCount) {
                cartCount.textContent = cartItems;
            }
            
            // Анимация кнопки
            this.textContent = 'Добавлено!';
            this.style.backgroundColor = '#4A7C59';
            this.disabled = true;
            
            // Сообщение
            setTimeout(() => {
                alert(`"${productName}" добавлен в корзину!\nЦена: ${productPrice}`);
            }, 300);
            
            // Возвращаем исходное состояние через 2 секунды
            setTimeout(() => {
                this.textContent = 'В корзину';
                this.style.backgroundColor = '';
                this.disabled = false;
            }, 2000);
        });
    });
    
    // ===== ПЛАВНАЯ ПРОКРУТКА ДЛЯ ЯКОРЕЙ =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Игнорируем якоря на текущей странице
            if (href === '#' || href.startsWith('#login')) {
                return;
            }
            
            // Если это якорь на этой странице
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetElement = document.querySelector(href);
                
                if (targetElement) {
                    // Закрываем мобильное меню если открыто
                    if (nav && nav.classList.contains('active')) {
                        nav.classList.remove('active');
                        if (menuToggle) {
                            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
                        }
                    }
                    
                    // Плавная прокрутка
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // ===== АКТИВНАЯ ССЫЛКА В НАВИГАЦИИ =====
    const navLinks = document.querySelectorAll('.nav-list a');
    
    function setActiveLink() {
        const scrollPosition = window.scrollY + 100;
        
        // Находим текущий раздел
        document.querySelectorAll('section[id]').forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
        
        // Если вверху страницы, делаем активной "Главную"
        if (scrollPosition < 100) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === 'index.html' || link.textContent === 'Главная') {
                    link.classList.add('active');
                }
            });
        }
    }
    
    // Слушаем скролл
    window.addEventListener('scroll', setActiveLink);
    
    // Инициализация
    setActiveLink();
    
    console.log('Все скрипты инициализированы!');
});