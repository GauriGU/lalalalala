// =======================
// TYPEWRITER EFFECT
// =======================

const text = "Happy 10 Months, My Bub ❤️";
let i = 0;

function typeWriter() {
    if (i < text.length) {
        document.getElementById("typewriter").innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, 90);
    }
}

typeWriter();


// =======================
// COUNTDOWN / LOVE TIMER
// =======================

const startDate = new Date("2025-09-07T00:00:00").getTime();

function updateTimer() {

    const now = new Date().getTime();

    const difference = now - startDate;

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (difference % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const seconds = Math.floor(
        (difference % (1000 * 60)) / 1000
    );


    document.getElementById("days").innerHTML = days;
    document.getElementById("hours").innerHTML = hours;
    document.getElementById("minutes").innerHTML = minutes;
    document.getElementById("seconds").innerHTML = seconds;

}

setInterval(updateTimer,1000);
updateTimer();


// =======================
// MUSIC
// =======================

const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");

if(musicBtn){

musicBtn.onclick = () => {

    music.play();

    musicBtn.innerHTML="❤️ Playing ❤️";

};

}


// =======================
// FLOATING HEARTS
// =======================

function createHeart(){

    const heart=document.createElement("div");

    heart.className="heart";

    heart.innerHTML="❤️";

    heart.style.left=Math.random()*100+"vw";

    heart.style.fontSize=(20+Math.random()*20)+"px";

    document.body.appendChild(heart);


    setTimeout(()=>{

        heart.remove();

    },7000);

}

setInterval(createHeart,400);


// =======================
// QUIZ
// =======================

function answer(x){

const result=document.getElementById("result");


if(x){

result.innerHTML="🎉 Of course it is ❤️";

result.style.color="yellow";


const secret=document.getElementById("secret");

if(secret){

secret.style.display="inline-block";

}


}

else{

result.innerHTML="🥺 Hehe...try again bub ❤️";

result.style.color="white";

}

}


// =======================
// SECRET MESSAGE
// =======================

const secretBtn=document.getElementById("secret");


if(secretBtn){

secretBtn.onclick=()=>{


alert(`❤️

Thank you for being my home.

Thank you for choosing me every single day.

Thank you for making me smile.

Thank you for every hug.

Thank you for every laugh.

Thank you for loving me.

I never knew someone could become this important to me.

Happy 10 Months Bub ❤️

I love you infinitely.

❤️`);


};

}


// =======================
// SCROLL REVEAL
// =======================

const sections=document.querySelectorAll("section");


sections.forEach(sec=>{

sec.style.opacity="0";

sec.style.transform="translateY(60px)";

sec.style.transition="1s";

});


window.addEventListener("scroll",()=>{


sections.forEach(sec=>{


const top=window.scrollY;

const offset=sec.offsetTop-500;


if(top>offset){


sec.style.opacity="1";

sec.style.transform="translateY(0px)";


}


});


});