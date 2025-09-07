const isInViewport = (el) => {
  const rect = el.getBoundingClientRect();
  return (
    rect.top < (window.innerHeight * 6/7) &&
    rect.bottom >= 0
  );
}

export const isElementOut = (el,type='bottom',amount=0,less=true)=>{
  const rect = el.getBoundingClientRect();
  if (less)
    return rect[type] <= amount;
  else 
    return rect[type] >= amount;
}

export const firstAnimation = (selector, classToAdd, isMult,isHero=false)=> {
  if (isMult) {
    const elements = document.querySelectorAll(selector);
    elements.forEach((el)=> {
      if (isInViewport(el)) {
        el.classList.add(classToAdd);
      }
    })
  } else {
    const element = document.querySelector(selector);
    if (isInViewport(element) || isHero) {
      element.classList.add(classToAdd);
    }
  }
}