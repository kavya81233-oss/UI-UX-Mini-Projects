// LIVE CLOCK

function updateClock() {

    const now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    hours = hours < 10 ? "0" + hours : hours;
    minutes = minutes < 10 ? "0" + minutes : minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;

    const clock = document.getElementById("clock");

    if(clock){
        clock.innerHTML =
            `${hours}:${minutes}:${seconds}`;
    }
}

setInterval(updateClock, 1000);
updateClock();


// PAGE LOAD ANIMATION

window.addEventListener("load", () => {

    document.querySelectorAll(
        ".hero-card, .summary-card, .grid-card, .time-card"
    ).forEach((card, index) => {

        card.style.opacity = "0";
        card.style.transform = "translateY(40px)";

        setTimeout(() => {

            card.style.transition =
                "all 0.8s ease";

            card.style.opacity = "1";
            card.style.transform =
                "translateY(0)";

        }, index * 200);

    });

});


// FLOATING CARDS EFFECT

const floatingCards =
document.querySelectorAll(".floating-card");

floatingCards.forEach((card, index) => {

    let direction = 1;

    setInterval(() => {

        card.style.transform =
            `translateY(${direction * 8}px)`;

        direction *= -1;

    }, 1200 + index * 200);

});


// BUTTON HOVER EFFECT

const buttons =
document.querySelectorAll(
".primary-btn, .secondary-btn, .summary-card button"
);

buttons.forEach(btn => {

    btn.addEventListener("mouseenter", () => {

        btn.style.transform =
            "translateY(-3px) scale(1.03)";

        btn.style.transition =
            "0.3s ease";

    });

    btn.addEventListener("mouseleave", () => {

        btn.style.transform =
            "translateY(0) scale(1)";

    });

});


// ANIMATE PROGRESS BAR

window.addEventListener("load", () => {

    const progressBar =
    document.querySelector(".bar");

    if(progressBar){

        progressBar.style.width = "0";

        setTimeout(() => {

            progressBar.style.transition =
                "width 2s ease";

            progressBar.style.width = "80%";

        }, 500);
    }

});


// TASK BAR ANIMATION

window.addEventListener("load", () => {

    const taskBar =
    document.querySelector(".task-bar");

    if(taskBar){

        taskBar.style.width = "0";

        setTimeout(() => {

            taskBar.style.transition =
                "width 2s ease";

            taskBar.style.width = "95%";

        }, 800);
    }

});


// BAR CHART ANIMATION

window.addEventListener("load", () => {

    const bars =
    document.querySelectorAll(".bars span");

    bars.forEach((bar, index) => {

        const originalHeight =
        bar.style.height;

        bar.style.height = "0";

        setTimeout(() => {

            bar.style.transition =
                "height 1s ease";

            if(index === 0)
                bar.style.height = "50%";

            if(index === 1)
                bar.style.height = "70%";

            if(index === 2)
                bar.style.height = "90%";

            if(index === 3)
                bar.style.height = "60%";

        }, 300 * index);

    });

});


// CARD HOVER EFFECT

const cards =
document.querySelectorAll(
".small-card, .summary-card, .time-card"
);

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform =
            "translateY(-8px)";

        card.style.transition =
            "0.3s ease";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
            "translateY(0)";

    });

});


// HERO TITLE EFFECT

const title =
document.querySelector(".hero-card h1");

if(title){

    title.addEventListener("mouseenter", () => {

        title.style.transform =
            "scale(1.02)";

        title.style.transition =
            "0.3s ease";

    });

    title.addEventListener("mouseleave", () => {

        title.style.transform =
            "scale(1)";

    });

}