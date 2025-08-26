import '../scss/main.scss';

document.addEventListener('readystatechange', () => {
  if (document.readyState === 'complete') {
    document.querySelector('.loader').style.display = 'none';
    document.querySelector('#app').style.display = 'block';
  }
});

document.querySelector('.menu-btn').addEventListener('click', (e)=> {

  if (e.target.classList.contains('opened')) {
    document.querySelector('.main-nav').style.animation = 'nav-close 0.4s';
    setTimeout(()=> {
      document.querySelector('.main-nav').style.display = 'none';
      e.target.classList.toggle('opened');
    }, 200)
  } else {
    document.querySelector('.main-nav').style.display = 'block';
    document.querySelector('.main-nav').style.animation = 'nav-open 0.2s';
    e.target.classList.toggle('opened');
  }

});

const theme = document.querySelector('.theme-toggler .container');

theme.addEventListener('click', (e)=> {
  theme.querySelector('.indicator').classList.toggle('right');

  document.querySelector('html').classList.toggle('light');
})