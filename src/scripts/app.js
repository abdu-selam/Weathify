import '../scss/main.scss';

document.addEventListener('readystatechange', () => {
    if (document.readyState === 'complete') {
      document.querySelector('.loader').style.display = 'none';
      document.querySelector('#app').style.display = 'block';
    }
});