const swiper = new Swiper('.swiper', {
    loop: true,
    effect: 'fade',
    fadeEffect: {
        crossFade: true
    },
    autoplay: {
        delay: 10000,
        disableOnInteraction: false
    },
    pagination: {
        el: '.swiper-pagination',
        type: 'custom',
        renderCustom: function (swiper, current, total) {
            let dots = '';
            for (let i = 1; i <= total; i++) {
                dots += (i === current) ? '•' : '◦';
            }
            return current.toString().padStart(2, '0') + ' — ' + dots;
        }
    }
});

function toggleMenu() {
    document.getElementById('menu').classList.toggle('open');
}

// // Accordion functionality
// document.addEventListener('DOMContentLoaded', function() {
//     const accordionItems = document.querySelectorAll('.accordion-item');
    
//     accordionItems.forEach(item => {
//         const button = item.querySelector('.accordion-button');
        
//         button.addEventListener('click', function() {
//             // Закрываем все элементы
//             accordionItems.forEach(otherItem => {
//                 if (otherItem !== item) {
//                     otherItem.classList.remove('active');
//                 }
//             });
            
//             // Переключаем текущий элемент
//             item.classList.toggle('active');
//         });
//     });
// });