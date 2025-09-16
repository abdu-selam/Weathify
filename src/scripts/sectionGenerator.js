import {
  mainStore
} from '../store/mainStore.js';

export const mainTempSection = ()=> {
  const mainWeatherCard = `
    <div class="weather-card">
      <h2 class="temprature">${mainStore.temp.celsius}°<span class="unit celsius">C</span></h2>
      <div class="img">
        <img src="/assets/gif/daily-forecast.gif" alt="current weather condition indicator">
      </div>
      <div class="unit-togglers">
        <button class="unit-btn">${mainStore.temp.fahrenheit}° <span class="unit fahranite">F</span></button>
        <button class="unit-btn">${mainStore.temp.kelvin}° <span class="unit kelvin">K</span></button>
      </div>
      <p class="city">
        ${mainStore.city}
      </p>
    </div>
  `
  
  const suggestion = `
    <div class="weather-suggestion">
      <h3 class="title">What should you do</h3>
      <p class="suggestion">
        ${mainStore.suggestion}
      </p>
    </div>
  `
  
  const cards = mainStore.condition.map((card)=>{
    `
      <div class="card precipitation">
        <h4 class="title">${card.type}</h4>
        <div class="icon">
          <img src="/assets/gif/hourly-forecast.gif" alt="">
        </div>
        <p class="value">
          ${card.value}
        </p>
        <a href=''><button class="more">More</button></a>
      </div>
    `
  }).join('\n')
  
  return `
    <h2 class="weather-heading">Today's Weather</h2>
    ${mainWeatherCard}
    ${suggestion}
    <section class="weather-condition " id="weather-condition">
      ${cards}
    </section>
  `
}