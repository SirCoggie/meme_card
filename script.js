const card = document.querySelector('.container');

let clickCount = 0;
let isFlipping = false;
let hasFlownAway = false;

card.addEventListener("click", handleCardClick);
function handleCardClick() {

if (hasFlownAway) return;

if (isFlipping === false) {
        clickCount++;
        console.log(`Click ${clickCount}`);
    }

if (clickCount >= 5) {
    hasFlownAway = true;

    card.classList.remove(`flipping`);
    card.classList.add("fly-away");

    alert("Why click so many times?");
    return;
}
    
    card.classList.add(`flipping`);

    isFlipping = true;

    card.addEventListener(`animationend`, function onAnimationEnd() {
        isFlipping = false;
        card.classList.remove(`flipping`);
        card.removeEventListener(`animationend`, onAnimationEnd);
    }, { once: true });
}

