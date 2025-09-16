import {
  firstScrollAnimations,
  animations,
  heroFirstAnimation
} from './animations.js';
import { mainTempSection } from './sectionGenerator.js';

const weather = ()=>{
  const weatherSection = document.querySelector('.weather');
  weatherSection.querySelector('.weather-heading').remove();
  weatherSection.querySelector('.weather-card').remove();
  weatherSection.querySelector('.weather-suggestion').remove();
  weatherSection.querySelector('.weather-condition').remove();
  
  weatherSection.innerText = mainTempSection();
}

export const initApp = ()=> {
  animations();
  firstScrollAnimations();
  heroFirstAnimation();
  weather();

  // current time
  setInterval(()=> {
    let now = new Date();
    let hour = now.getHours();
    let minute = now.getMinutes();
    let indicator = hour < 13 ? "AM": "PM";

    document.querySelectorAll('.time-now').forEach((time)=> {
      time.querySelector('.hour').innerText = hour > 13 ? hour - 12: hour < 10 ? `0${hour}`: hour;
      time.querySelector('.minute').innerText = minute < 10 ? `0${minute}`: minute;
      time.querySelector('.indicator').innerText = indicator;
    })
  }, 1000)

  // unit toggler
  document.querySelectorAll('.weather .unit-btn').forEach((btn)=> {
    btn.addEventListener('click', (e)=> {
      const unit = {
        celsius: 'C',
        fahranite: 'F',
        kelvin: 'K'
      }
      const targetUnit = e.target.querySelector('.unit');
      const currentUnitElem = document.querySelector('.weather h2.temprature .unit');

      const currentUnit = [...currentUnitElem.classList].filter((each)=>each != 'unit')[0];
      const clickedUnit = [...targetUnit.classList].filter((each)=>each != 'unit')[0];

      currentUnitElem.classList.remove(currentUnit);
      currentUnitElem.classList.add(clickedUnit);

      targetUnit.classList.remove(clickedUnit);
      targetUnit.classList.add(currentUnit);

      currentUnitElem.innerText = unit[clickedUnit];
      targetUnit.innerText = unit[currentUnit];

      document.querySelectorAll('.daily-forecast .cards .card .temp .value').forEach((temp)=> {

        temp.classList.remove(clickedUnit);
        temp.classList.add(currentUnit);

        temp.innerText = values[clickedUnit];
      })

      document.querySelectorAll('.daily-forecast .cards .card .max .temp .main').forEach((maxTemp)=> {
        const card = maxTemp.parentElement.parentElement.parentElement.parentElement;
        const neededClass = [...card.classList].filter((each)=>each != 'card')[0];

        maxTemp.classList.remove(clickedUnit);
        maxTemp.classList.add(currentUnit);

        maxTemp.innerText = values[clickedUnit];
      })
    })
  })
}