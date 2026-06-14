// PAGE LOAD ANIMATION

window.addEventListener("load", () => {

    const cards = document.querySelectorAll(
        ".task-card, .calendar-card, .activity-card, .stats-card, .weekly-card"
    );

    cards.forEach((card, index) => {

        card.style.opacity = "0";
        card.style.transform = "translateY(40px)";

        setTimeout(() => {

            card.style.transition = "all 0.8s ease";
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";

        }, index * 150);

    });

});


// HERO BUTTON EFFECT

const heroBtn = document.querySelector(".hero-btn button");

if(heroBtn){

    heroBtn.addEventListener("mouseenter", () => {

        heroBtn.style.transform =
            "translateY(-4px) scale(1.03)";

    });

    heroBtn.addEventListener("mouseleave", () => {

        heroBtn.style.transform =
            "translateY(0) scale(1)";

    });

}


// MENU ACTIVE EFFECT

const menuItems = document.querySelectorAll(".menu");

menuItems.forEach(item => {

    item.addEventListener("click", () => {

        menuItems.forEach(m =>
            m.classList.remove("active")
        );

        item.classList.add("active");

    });

});


// SEARCH BAR EFFECT

const searchInput =
document.querySelector(".top-bar input");

if(searchInput){

    searchInput.addEventListener("focus", () => {

        searchInput.style.border =
            "1px solid #0f4b3a";

        searchInput.style.boxShadow =
            "0 0 10px rgba(15,75,58,.15)";

    });

    searchInput.addEventListener("blur", () => {

        searchInput.style.border =
            "1px solid #ddd";

        searchInput.style.boxShadow =
            "none";

    });

}


// GRAPH ANIMATION

window.addEventListener("load", () => {

    const bars =
    document.querySelectorAll(".graph span");

    const heights = [
        "40px",
        "90px",
        "60px",
        "120px"
    ];

    bars.forEach((bar, index) => {

        bar.style.height = "0";

        setTimeout(() => {

            bar.style.transition =
                "height 1s ease";

            bar.style.height =
                heights[index];

        }, 300 * index);

    });

});


// PROGRESS BAR ANIMATION

window.addEventListener("load", () => {

    const progress =
    document.querySelector(".bar");

    if(progress){

        progress.style.width = "0";

        setTimeout(() => {

            progress.style.transition =
                "width 1.5s ease";

            progress.style.width = "90%";

        }, 500);

    }

});


// CARD HOVER EFFECT

const dashboardCards =
document.querySelectorAll(
".task-card, .calendar-card, .activity-card, .stats-card, .weekly-card"
);

dashboardCards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform =
            "translateY(-6px)";

        card.style.transition =
            "0.3s ease";

        card.style.boxShadow =
            "0 15px 30px rgba(0,0,0,.12)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
            "translateY(0)";

        card.style.boxShadow =
            "none";

    });

});


// FLOATING BADGE EFFECT

const badge =
document.querySelector(".badge");

if(badge){

    let move = 1;

    setInterval(() => {

        badge.style.transform =
            `translateY(${move * 5}px)`;

        move *= -1;

    }, 1200);

}


// WEEKLY CARD COUNTER

const weeklyNumber =
document.querySelector(".weekly-card h1");

if(weeklyNumber){

    let count = 0;

    const target = 10;

    const interval = setInterval(() => {

        count++;

        weeklyNumber.innerHTML = count;

        if(count >= target){

            clearInterval(interval);

        }

    }, 100);

}