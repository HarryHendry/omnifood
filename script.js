// set the year

const yearEl = document.querySelector('.year');
const currentYear = new Date().getFullYear();
yearEl.textContent = currentYear;

// navigation toggle

const buttonNav = document.querySelector('.btn-mobile-nav');
const headerEl = document.querySelector('.header')

buttonNav.addEventListener('click', () => {
    headerEl.classList.toggle('nav-open')
} )

// smooth scrolling

const allLinks = document.querySelectorAll('a:link');

allLinks.forEach(function(link) {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const href = link.getAttribute('href');

        if(href === '#') 
            window.scrollTo({
            top:0,
            behavior: 'smooth',
        });
        if (href !== '#' && href.startsWith('#'))  {
            const sectionEl = document.querySelector(href);
            sectionEl.scrollIntoView({behavior: 'smooth'})
        }
            
           if(link.classList.contains('main-nav-link'))
            headerEl.classList.toggle('nav-open')
    });
})

// stick navigation
