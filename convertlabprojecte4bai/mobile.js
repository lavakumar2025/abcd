/* NAVBAR HIDE ON SCROLL */
let lastScrollY = window.scrollY;
const navbar = document.querySelector('nav');

window.addEventListener('scroll', () => {

  if(window.innerWidth > 768) return;

  if(window.scrollY > lastScrollY && window.scrollY > 80){
    navbar.classList.add('hide-nav');
  }else{
    navbar.classList.remove('hide-nav');
  }

  lastScrollY = window.scrollY;
});
