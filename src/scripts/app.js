import '../scss/main.scss';
import { initApp } from './main.js';

// initializing the qpp
document.addEventListener('readystatechange', () => {
  if (document.readyState === 'complete') {
    document.querySelector('.loader').classList.add('close');

    setTimeout(()=> {
      document.querySelector('#app').style.display = 'block';
      document.querySelector('.loader').style.display = 'none';
      
      initApp();
    }, 10)
  }
});