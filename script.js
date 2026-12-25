// Лабораторная работа №7. Валидация данных на стороне клиента.

document.addEventListener('DOMContentLoaded', function () {

    // ПУНКТ 3 + ПУНКТ 4. Валидация второй формы на чистом JS
    const subscribeForm = document.getElementById('subscribeForm');
    const resultBox = document.getElementById('subscribeResult');

    function setError(input, message) {
        input.classList.add('input-error');
        let err = input.parentNode.querySelector('.error-message');
        if (!err) {
            err = document.createElement('div');
            err.className = 'error-message';
            input.parentNode.insertBefore(err, input.nextSibling);
        }
        err.textContent = message;
    }

    function clearError(input) {
        input.classList.remove('input-error');
        const err = input.parentNode.querySelector('.error-message');
        if (err) err.remove();
    }

    ['subName', 'subEmail', 'subCount', 'subTopic', 'subAgree'].forEach(function (id) {
        const el = document.getElementById(id);
        if (el) {
            el.addEventListener('input', function () { clearError(el); });
            el.addEventListener('change', function () { clearError(el); });
        }
    });

    subscribeForm.addEventListener('submit', function (event) {
        event.preventDefault();

        const nameEl  = document.getElementById('subName');
        const emailEl = document.getElementById('subEmail');
        const countEl = document.getElementById('subCount');
        const topicEl = document.getElementById('subTopic');
        const agreeEl = document.getElementById('subAgree');

        let isValid = true;

        clearError(nameEl);
        const nameVal = nameEl.value.trim();
        if (nameVal.length < 2) {
            setError(nameEl, 'Имя должно содержать минимум 2 символа');
            isValid = false;
        } else if (!/^[А-Яа-яЁёA-Za-z\s\-]+$/.test(nameVal)) {
            setError(nameEl, 'Имя может содержать только буквы, пробел и дефис');
            isValid = false;
        }

        clearError(emailEl);
        const emailVal = emailEl.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailVal)) {
            setError(emailEl, 'Введите корректный e-mail');
            isValid = false;
        }

        clearError(countEl);
        const countVal = Number(countEl.value);
        if (!countEl.value || isNaN(countVal) || countVal < 1 || countVal > 20) {
            setError(countEl, 'Введите число от 1 до 20');
            isValid = false;
        }

        clearError(topicEl);
        if (topicEl.value === '') {
            setError(topicEl, 'Выберите тему рассылки');
            isValid = false;
        }

        clearError(agreeEl);
        if (!agreeEl.checked) {
            setError(agreeEl, 'Необходимо согласие на рассылку');
            isValid = false;
        }

        if (isValid) {
            const topicText = topicEl.options[topicEl.selectedIndex].text;

            resultBox.innerHTML =
                'Подписка оформлена!<br>' +
                'Имя: ' + nameVal + '<br>' +
                'E-mail: ' + emailVal + '<br>' +
                'Писем в месяц: ' + countVal + '<br>' +
                'Тема: ' + topicText;

            resultBox.classList.add('show');

            alert(
                'Данные подписки:\n' +
                'Имя: ' + nameVal + '\n' +
                'E-mail: ' + emailVal + '\n' +
                'Писем в месяц: ' + countVal + '\n' +
                'Тема: ' + topicText
            );

            subscribeForm.reset();
        }
    });

    // ПУНКТ 5. JS меняет CSS двух элементов
    const heroButton = document.querySelector('.hero__content .btn');
    const heroTitle  = document.querySelector('.hero__title');

    if (heroButton && heroTitle) {
        heroButton.addEventListener('click', function () {
            heroButton.classList.toggle('btn--js-color');
            heroTitle.classList.toggle('hero__title--js-transformed');
        });
    }

});
