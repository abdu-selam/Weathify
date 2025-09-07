import {
  firstAnimation,
  isElementOut
} from './utils.js';

export const heroFirstAnimation = ()=> {
  // animations for hero elements 
  firstAnimation('.hero .logo', 'first-logo', false,true);
  firstAnimation('.hero-header', 'first-header', false,true);
  firstAnimation('.hero-description', 'first-desc', false,true);
  firstAnimation('.hero-slogan', 'first-slogan', false,true);
  firstAnimation('.hero-day', 'first-day', false,true);
  
  firstAnimation('.hero .time-now', 'first-time', false,true);
  
  firstAnimation('.header .cards .item1', 'first-card', false,true);
  firstAnimation('.header .cards .item2', 'first-card', false,true);
  firstAnimation('.header .cards .item3', 'first-card', false,true);
}

export const firstScrollAnimations = ()=> {
  window.addEventListener('scroll', ()=> {
    firstAnimation('.weather', 'first-in', false);
    firstAnimation('.weather-heading', 'first-in', false);
    firstAnimation('.weather-card', 'first-in', false);
    firstAnimation('.weather .card', 'first-in', true);
    firstAnimation('.hourly-forecast .forecasts .card', 'first-in', true);
    firstAnimation('.daily-forecast .cards .card', 'first-in', true);
    firstAnimation('.foot', 'first-in', false);
    
    const logo = document.querySelector('.hero .logo');
    const scrolledLogo = document.querySelector('.hero .scrolled-logo');
    const heroHeader = document.querySelector('.hero-header');
    const headerTime = document.querySelector('.hero .time-now');
    const heroScrolledBack = document.querySelector('.hero-scrolled-back');
    const headerTopBarTime = document.querySelector('.hero-scrolled-back .time-now');
    const navScrolled = document.querySelector('.desctop-scroll-nav .menu-items');
    const headerNav = document.querySelector('.header .main-nav .menu-items');
    
    if (isElementOut(logo)) {
      scrolledLogo.classList.add('in');
      heroScrolledBack.classList.add('in');
    }
    
    if (isElementOut(logo,'bottom',0.1,false)) {
      scrolledLogo.classList.remove('in');
      heroScrolledBack.classList.remove('in');
    }
    
    if (isElementOut(headerTime,'top')) 
      headerTopBarTime.classList.add('in');
    
    if (isElementOut(headerTime,'top',32,false))
      headerTopBarTime.classList.remove('in');
      
    if (isElementOut(headerNav,'top'))
      navScrolled.classList.add('in');
      
    if (isElementOut(headerNav,'top',32,false))
      navScrolled.classList.remove('in');
  })
}

export const animations = ()=> {
  // nav bar open and close
  const navCloseFunc = ()=> {
    mainNav.style.animation = 'nav-close 0.4s';
    setTimeout(()=> {
      mainNav.style.display = 'none';
      document.querySelector('.menu-btn').classList.remove('opened');
    },
      200)
  }

  const mainNav = document.querySelector('.main-nav');

  document.querySelector('.menu-btn').addEventListener('click',
    (e)=> {
      if (e.target.classList.contains('opened')) navCloseFunc();
      else {
        mainNav.style.display = 'block';
        mainNav.style.animation = 'nav-open 0.2s';
        e.target.classList.toggle('opened');
      }
    });

  document.body.addEventListener('click',
    (e)=> {
      if (e.target !== mainNav &&
        e.target !== document.querySelector('.menu-btn') &&
        window.innerWidth < 1024)
        navCloseFunc();
    })
  
  window.addEventListener('scroll',()=>{
    if (window.innerWidth < 1024)
      navCloseFunc();
  })

  const theme = document.querySelector('.theme-toggler .container');

  // theme toggler
  theme.addEventListener('click',
    (e)=> {
      theme.querySelector('.indicator').classList.toggle('right');
      document.querySelector('html').classList.toggle('light');
    })


  // daily forecast card changing functions
  const dailyMoreBtns = document.querySelectorAll('.daily-forecast .more');
  const dailyLessBtns = document.querySelectorAll('.daily-forecast .less');
  const allMaxCards = document.querySelectorAll('.daily-forecast .max');


  // closes max cards when other is being open
  const maxController = (excludeElem)=> {
    allMaxCards.forEach((card)=> {
      if (card !== excludeElem && !card.classList.contains('not-active')) {
        card.style.animation = 'daily-max-close 0.2s forwards';
        const targetMinCard = card.previousElementSibling;

        setTimeout(()=> {
          card.classList.toggle('not-active');

          targetMinCard.classList.toggle('not-active');
          targetMinCard.style.animation = 'daily-min-open 0.2s forwards';
        },
          200)
      }
    })
  }

  // controls more buttons on the min card
  dailyMoreBtns.forEach((btn) => {
    btn.addEventListener('click',
      (e)=> {
        const minCard = e.target.parentElement.parentElement;
        const maxCard = minCard.nextElementSibling;

        minCard.style.animation = 'daily-min-close 0.2s forwards';
        maxController(maxCard,)
        setTimeout(()=> {
          minCard.classList.add('not-active');
          maxCard.classList.remove('not-active');
          maxCard.style.animation = 'daily-max-open 0.2s forwards';
        }, 200)
      })
  })

  // controls less buttons on the max card
  dailyLessBtns.forEach((btn) => {
    btn.addEventListener('click',
      (e)=> {
        const maxCard = e.target.parentElement;
        const minCard = maxCard.previousElementSibling;

        maxCard.style.animation = 'daily-max-close 0.2s forwards';

        setTimeout(()=> {
          minCard.classList.remove('not-active');
          maxCard.classList.add('not-active');
          minCard.style.animation = 'daily-min-open 0.2s forwards';
        }, 200)
      })
  })
}