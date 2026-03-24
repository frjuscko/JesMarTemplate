const themeBtn = document.querySelector('.theme-btn');

const navBtn = document.querySelector('.navmenu-btn');
const navMenu = document.querySelector('.navmenu');

themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
})

navBtn.addEventListener('click', () => {
    afficherBref(navMenu);
})

function afficherBref(menu) {
   menu.classList.toggle('show'); 
}

