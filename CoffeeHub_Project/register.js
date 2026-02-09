// Валидация формы регистрации

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('registerForm');
    
    if (!form) return;
    
    // Элементы формы
    const firstName = document.getElementById('firstName');
    const lastName = document.getElementById('lastName');
    const email = document.getElementById('email');
    const password = document.getElementById('password');
    const confirmPassword = document.getElementById('confirmPassword');
    const agreeTerms = document.getElementById('agreeTerms');
    
    // Функция показа ошибки
    function showError(elementId, message) {
        const errorElement = document.getElementById(elementId);
        if (errorElement) {
            errorElement.textContent = message;
            errorElement.classList.add('show');
        }
    }
    
    // Функция скрытия ошибки
    function hideError(elementId) {
        const errorElement = document.getElementById(elementId);
        if (errorElement) {
            errorElement.textContent = '';
            errorElement.classList.remove('show');
        }
    }
    
    // Валидация email
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    
    // Валидация пароля
    function validatePassword(password) {
        return password.length >= 6;
    }
    
    // Валидация при вводе
    firstName.addEventListener('input', function() {
        hideError('firstNameError');
    });
    
    lastName.addEventListener('input', function() {
        hideError('lastNameError');
    });
    
    email.addEventListener('input', function() {
        hideError('emailError');
    });
    
    password.addEventListener('input', function() {
        hideError('passwordError');
    });
    
    confirmPassword.addEventListener('input', function() {
        hideError('confirmPasswordError');
    });
    
    agreeTerms.addEventListener('change', function() {
        hideError('agreeTermsError');
    });
    
    // Отправка формы
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        let isValid = true;
        
        // Валидация имени
        if (!firstName.value.trim()) {
            showError('firstNameError', 'Пожалуйста, введите ваше имя');
            isValid = false;
        }
        
        // Валидация фамилии
        if (!lastName.value.trim()) {
            showError('lastNameError', 'Пожалуйста, введите вашу фамилию');
            isValid = false;
        }
        
        // Валидация email
        if (!email.value.trim()) {
            showError('emailError', 'Пожалуйста, введите email');
            isValid = false;
        } else if (!validateEmail(email.value.trim())) {
            showError('emailError', 'Пожалуйста, введите корректный email');
            isValid = false;
        }
        
        // Валидация пароля
        if (!password.value) {
            showError('passwordError', 'Пожалуйста, введите пароль');
            isValid = false;
        } else if (!validatePassword(password.value)) {
            showError('passwordError', 'Пароль должен содержать не менее 6 символов');
            isValid = false;
        }
        
        // Подтверждение пароля
        if (!confirmPassword.value) {
            showError('confirmPasswordError', 'Пожалуйста, подтвердите пароль');
            isValid = false;
        } else if (password.value !== confirmPassword.value) {
            showError('confirmPasswordError', 'Пароли не совпадают');
            isValid = false;
        }
        
        // Согласие с условиями
        if (!agreeTerms.checked) {
            showError('agreeTermsError', 'Необходимо согласие с условиями');
            isValid = false;
        }
        
        // Если форма валидна
        if (isValid) {
            // Здесь будет отправка на сервер
            // Покажем сообщение об успехе
            alert('Регистрация успешно завершена! Добро пожаловать в CoffeeHub!');
            
            // Перенаправление на главную
            setTimeout(function() {
                window.location.href = 'index.html';
            }, 1500);
        }
    });
    
    console.log('Форма регистрации готова!');
});