/* ==========================================================
   PROJECT AURORA
   SCRIPT.JS
   PART 1
========================================================== */

"use strict";

/* ==========================================================
   ELEMENTS
========================================================== */

const loadingScreen = document.getElementById("loadingScreen");
const app = document.getElementById("app");

const home = document.getElementById("home");
const letterPage = document.getElementById("letterPage");
const certificatePage = document.getElementById("certificatePage");
const endingPage = document.getElementById("endingPage");

const heart = document.getElementById("heart");
const heartArea = document.getElementById("heartArea");

const popup = document.getElementById("popup");
const popupMessage = document.getElementById("popupMessage");

const storyText = document.getElementById("storyText");
const instruction = document.getElementById("instruction");

const letterContent = document.getElementById("letterContent");
const friendName = document.getElementById("friendName");

const continueButton = document.getElementById("continueButton");

const stars = document.getElementById("stars");

const fadeOverlay = document.getElementById("fadeOverlay");
const flashOverlay = document.getElementById("flashOverlay");

const cursorGlow = document.getElementById("cursorGlow");

/* ==========================================================
   STATE
========================================================== */

const state = {

page: "home",

heartCaught: false,

typing: false

};

/* ==========================================================
   STORY TEXT
========================================================== */

const introText =
"Catch the little heart... It has been waiting only for you ❤️";

const letterText =
`HMMM !,

Some people arrive quietly...
and suddenly life feels brighter.

Thank you for every laugh,
every memory,
every silly conversation.
This little website is only a tiny reminder
that you are truly appreciated.

❤️`;

/* ==========================================================
   LOAD
========================================================== */

window.addEventListener("load", () => {

createStars();

startLoading();

startCursorGlow();

});

/* ==========================================================
   LOADING
========================================================== */

function startLoading(){

setTimeout(()=>{

loadingScreen.style.opacity="0";

setTimeout(()=>{

loadingScreen.style.display="none";

app.classList.remove("hidden");

typeStory(introText);

},700);

},2500);

}

/* ==========================================================
   TYPEWRITER
========================================================== */

function typeStory(text){

storyText.innerHTML="";

state.typing=true;

let i=0;

const timer=setInterval(()=>{

storyText.innerHTML+=text.charAt(i);

i++;

if(i>=text.length){

clearInterval(timer);

state.typing=false;

}

},35);

}

/* ==========================================================
   LETTER TYPEWRITER
========================================================== */

function typeLetter(){

letterContent.innerHTML="";

let i=0;

const timer=setInterval(()=>{

const ch=letterText.charAt(i);

if(ch=="\n"){

letterContent.innerHTML+="<br>";

}else{

letterContent.innerHTML+=ch;

}

i++;

if(i>=letterText.length){

clearInterval(timer);

}

},28);

}

/* ==========================================================
   STARS
========================================================== */

function createStars(){

for(let i=0;i<130;i++){

const s=document.createElement("div");

s.className="star";

s.style.left=Math.random()*100+"%";

s.style.top=Math.random()*100+"%";

s.style.animationDelay=Math.random()*5+"s";

s.style.opacity=Math.random();

stars.appendChild(s);

}

}

/* ==========================================================
   CURSOR GLOW
========================================================== */

function startCursorGlow(){

document.addEventListener("mousemove",(e)=>{

cursorGlow.style.left=e.clientX+"px";

cursorGlow.style.top=e.clientY+"px";

});

}

/* ==========================================================
   POPUP
========================================================== */

function showPopup(text){

popupMessage.textContent=text;

popup.classList.remove("hidden");

clearTimeout(showPopup.timer);

showPopup.timer=setTimeout(()=>{

popup.classList.add("hidden");

},1800);

}

/* ==========================================================
   PAGE SWITCH
========================================================== */

function showPage(page){

document.querySelectorAll(".page").forEach(p=>{

p.classList.add("hidden");

});

page.classList.remove("hidden");

}

/* ==========================================================
   FADE
========================================================== */

function flash(){

flashOverlay.style.opacity="1";

setTimeout(()=>{

flashOverlay.style.opacity="0";

},250);

}

/* ==========================================================
   PROJECT AURORA
   SCRIPT.JS
   PART 2
   HEART ENGINE
========================================================== */

/* ==========================================================
   HEART VARIABLES
========================================================== */

let heartX = 50;
let heartY = 50;

let moveCount = 0;
let heartUnlocked = false;

heart.style.left = "50%";
heart.style.top = "50%";

/* ==========================================================
   ENABLE HEART
========================================================== */

setTimeout(() => {

heartUnlocked = true;

instruction.innerHTML =
"Catch the heart before it escapes ❤️";

},3000);

/* ==========================================================
   RANDOM MESSAGES
========================================================== */

const missMessages=[

"Almost... 💖",

"Too slow 😜",

"You can do it!",

"Hehe... catch me!",

"So close ❤️",

"Again 😊",

"Still waiting..."

];

/* ==========================================================
   MOUSE
========================================================== */

document.addEventListener("mousemove",heartEscape);

document.addEventListener("touchmove",(e)=>{

if(!e.touches.length) return;

heartEscape({

clientX:e.touches[0].clientX,

clientY:e.touches[0].clientY

});

},{passive:true});

/* ==========================================================
   HEART ESCAPE
========================================================== */

function heartEscape(e){

if(!heartUnlocked) return;

if(state.heartCaught) return;

const rect=heart.getBoundingClientRect();

const hx=rect.left+rect.width/2;

const hy=rect.top+rect.height/2;

const dx=e.clientX-hx;

const dy=e.clientY-hy;

const distance=Math.sqrt(dx*dx+dy*dy);

/* move only when close */

if(distance>140) return;

/* opposite direction */

const angle=Math.atan2(dy,dx)+Math.PI;

heartX+=Math.cos(angle)*9;

heartY+=Math.sin(angle)*9;

/* boundaries */

heartX=Math.max(15,Math.min(85,heartX));

heartY=Math.max(15,Math.min(75,heartY));

heart.style.left=heartX+"%";

heart.style.top=heartY+"%";

moveCount++;

/* little reactions */

if(moveCount==4){

showPopup("Almost... ❤️");

}

if(moveCount==8){

showPopup("You're getting closer!");

}

if(moveCount==12){

showPopup("One last try...");

}

}

/* ==========================================================
   HEART CLICK
========================================================== */

heart.addEventListener("click",catchHeart);

function catchHeart(){

if(state.heartCaught) return;

state.heartCaught=true;

heart.style.transition=".6s";

heart.style.left="50%";

heart.style.top="50%";

heart.classList.add("caught");

instruction.innerHTML="You found it ❤️";

showPopup("You caught little heart 💖");

flash();

/* continue */

setTimeout(()=>{

goLetter();

},1800);

}

/* ==========================================================
   AUTO RETURN
========================================================== */

/* if user leaves heart somewhere,
bring it back after some idle time */

let idleTimer;

document.addEventListener("mousemove",()=>{

clearTimeout(idleTimer);

idleTimer=setTimeout(()=>{

if(state.heartCaught) return;

heart.style.transition="1s";

heartX=50;

heartY=50;

heart.style.left="50%";

heart.style.top="50%";

},4000);

});

/* ==========================================================
   HEART BEAT BOOST
========================================================== */

setInterval(()=>{

if(state.heartCaught) return;

heart.style.transform="translate(-50%,-50%) scale(1.08)";

setTimeout(()=>{

if(state.heartCaught) return;

heart.style.transform="translate(-50%,-50%) scale(1)";

},250);

},1200);

/* ==========================================================
   PROJECT AURORA
   SCRIPT.JS
   PART 3
   STORY FLOW
========================================================== */

/* ==========================================================
   HOME -> LETTER
========================================================== */

function goLetter(){

state.page="letter";

fadeOverlay.style.opacity="1";

setTimeout(()=>{

showPage(letterPage);

fadeOverlay.style.opacity="0";

typeLetter();

showPopup("💌 A letter has appeared...");

},700);

}

/* ==========================================================
   LETTER BUTTON
========================================================== */

continueButton.addEventListener("click",goCertificate);

/* ==========================================================
   LETTER -> CERTIFICATE
========================================================== */

function goCertificate(){

state.page="certificate";

fadeOverlay.style.opacity="1";

setTimeout(()=>{

showPage(certificatePage);

fadeOverlay.style.opacity="0";

startCertificate();

},700);

}

/* ==========================================================
   CERTIFICATE
========================================================== */
function startCertificate() {

    let name = prompt("Enter your name for Shrii ❤️");

    // Default name if empty
    if (name === null || name.trim() === "") {
        name = "My Best Friend";
    }

    // Update certificate
    friendName.textContent = name;

    // Popup
    showPopup("🏆 Friendship Certificate Unlocked!");

    // Celebration
    celebrateCertificate();   // Uses the function from Part 5

    // Go to ending after 7 seconds
    setTimeout(() => {
        goEnding();
    }, 7000);

}


/* ==========================================================
   CERTIFICATE -> ENDING
========================================================== */

function goEnding(){

state.page="ending";

fadeOverlay.style.opacity="1";

setTimeout(()=>{

showPage(endingPage);

fadeOverlay.style.opacity="0";

showPopup("Forever Friends ❤️");

autoCelebrate();

},700);

}

/* ==========================================================
   KEYBOARD SHORTCUT
========================================================== */

document.addEventListener("keydown",(e)=>{

if(e.key==="Enter"){

if(state.page==="letter"){

goCertificate();

}

}

});

/* ==========================================================
   PROJECT AURORA
   SCRIPT.JS
   PART 4
   EFFECTS ENGINE (FIXED)
========================================================== */

/* ==========================================================
   CONFETTI
========================================================== */

const confettiCanvas = document.getElementById("confettiCanvas");
const confettiCtx = confettiCanvas.getContext("2d");

let confettiPieces = [];
let confettiRunning = false;

function resizeConfettiCanvas() {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
}

resizeConfettiCanvas();
window.addEventListener("resize", resizeConfettiCanvas);

class ConfettiPiece {

    constructor() {
        this.reset(true);
    }

    reset(randomY = false) {
        this.x = Math.random() * confettiCanvas.width;
        this.y = randomY
            ? Math.random() * confettiCanvas.height
            : -20;

        this.size = 4 + Math.random() * 6;
        this.speed = 2 + Math.random() * 3;
        this.rotation = Math.random() * 360;
        this.spin = (Math.random() - 0.5) * 8;

        this.color = [
            "#ff4fa3",
            "#ff9ecd",
            "#7b5cff",
            "#66d9ff",
            "#ffd54f",
            "#ffffff"
        ][Math.floor(Math.random() * 6)];
    }

    update() {
        this.y += this.speed;
        this.rotation += this.spin;

        if (this.y > confettiCanvas.height + 30) {
            this.reset();
        }
    }

    draw() {

        confettiCtx.save();

        confettiCtx.translate(this.x, this.y);
        confettiCtx.rotate(this.rotation * Math.PI / 180);

        confettiCtx.fillStyle = this.color;
        confettiCtx.fillRect(
            -this.size / 2,
            -this.size / 2,
            this.size,
            this.size
        );

        confettiCtx.restore();
    }
}

function startConfetti() {

    if (!confettiRunning) {

        confettiRunning = true;

        confettiPieces = [];

        for (let i = 0; i < 180; i++) {
            confettiPieces.push(new ConfettiPiece());
        }

        animateConfetti();
    }
}

function animateConfetti() {

    if (!confettiRunning) return;

    confettiCtx.clearRect(
        0,
        0,
        confettiCanvas.width,
        confettiCanvas.height
    );

    confettiPieces.forEach(piece => {
        piece.update();
        piece.draw();
    });

    requestAnimationFrame(animateConfetti);
}

function stopConfetti() {
    confettiRunning = false;
    confettiCtx.clearRect(
        0,
        0,
        confettiCanvas.width,
        confettiCanvas.height
    );
}

/* ==========================================================
   FLOATING HEARTS
========================================================== */

function createFloatingHeart() {

    const heart = document.createElement("div");

    heart.innerHTML = "💖";

    heart.style.position = "fixed";
    heart.style.left = (5 + Math.random() * 90) + "vw";
    heart.style.bottom = "-30px";
    heart.style.fontSize = (18 + Math.random() * 16) + "px";
    heart.style.pointerEvents = "none";
    heart.style.zIndex = "5";
    heart.style.opacity = "0.9";
    heart.style.transition = "transform .1s linear";

    document.body.appendChild(heart);

    let y = -30;
    let drift = (Math.random() - 0.5) * 0.5;

    const startLeft = parseFloat(heart.style.left);

    const timer = setInterval(() => {

        y += 2;

        heart.style.bottom = y + "px";
        heart.style.left = (startLeft + drift * y) + "vw";

        heart.style.opacity = Math.max(
            0,
            1 - y / window.innerHeight
        );

        if (y > window.innerHeight + 50) {

            clearInterval(timer);
            heart.remove();

        }

    }, 16);
}

setInterval(createFloatingHeart, 1200);

/* ==========================================================
   PARTICLE BACKGROUND
========================================================== */

const particleCanvas = document.getElementById("particleCanvas");
const particleCtx = particleCanvas.getContext("2d");

function resizeParticles() {

    particleCanvas.width = window.innerWidth;
    particleCanvas.height = window.innerHeight;
}

resizeParticles();

window.addEventListener("resize", resizeParticles);

const particles = [];

for (let i = 0; i < 60; i++) {

    particles.push({

        x: Math.random() * window.innerWidth,

        y: Math.random() * window.innerHeight,

        r: Math.random() * 2 + 1,

        dx: (Math.random() - 0.5) * 0.4,

        dy: (Math.random() - 0.5) * 0.4

    });

}

function animateParticles() {

    particleCtx.clearRect(
        0,
        0,
        particleCanvas.width,
        particleCanvas.height
    );

    particleCtx.fillStyle = "rgba(255,255,255,.5)";

    particles.forEach(p => {

        p.x += p.dx;
        p.y += p.dy;

        if (p.x < 0) p.x = particleCanvas.width;
        if (p.x > particleCanvas.width) p.x = 0;

        if (p.y < 0) p.y = particleCanvas.height;
        if (p.y > particleCanvas.height) p.y = 0;

        particleCtx.beginPath();
        particleCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        particleCtx.fill();

    });

    requestAnimationFrame(animateParticles);
}

animateParticles();

/* ==========================================================
   END CELEBRATION
========================================================== */

function autoCelebrate() {

    startConfetti();

    showPopup("✨ Friendship Forever ✨");

    setTimeout(() => {

        stopConfetti();

    }, 6000);
}

/* ==========================================================
   PROJECT AURORA
   SCRIPT.JS
   PART 5
   FINAL CONTROLLER
========================================================== */

/* ==========================================================
   PAGE TRANSITION
========================================================== */

function transition(nextPage){

    fadeOverlay.style.opacity="1";

    setTimeout(()=>{

        showPage(nextPage);

        fadeOverlay.style.opacity="0";

    },500);

}

/* ==========================================================
   BUTTON ANIMATIONS
========================================================== */

document.querySelectorAll("button").forEach(btn=>{

    btn.addEventListener("mouseenter",()=>{

        btn.style.transform="translateY(-3px) scale(1.03)";

    });

    btn.addEventListener("mouseleave",()=>{

        btn.style.transform="translateY(0) scale(1)";

    });

});

/* ==========================================================
   FLASH EFFECT
========================================================== */

function celebrationFlash(){

    flashOverlay.style.opacity=".8";

    setTimeout(()=>{

        flashOverlay.style.opacity="0";

    },180);

}

/* ==========================================================
   CERTIFICATE CELEBRATION
========================================================== */

function celebrateCertificate(){

    celebrationFlash();

    startConfetti();

    setTimeout(()=>{

        stopConfetti();

    },5000);

}

/* ==========================================================
   ENDING EFFECT
========================================================== */

function finalEnding(){

    autoCelebrate();

    setTimeout(()=>{

        document.querySelector(".endingHeart").style.transform="scale(1.2)";

    },1000);

}

/* ==========================================================
   MOBILE TAP SUPPORT
========================================================== */

heart.addEventListener("touchstart",(e)=>{

    e.preventDefault();

    catchHeart();

});

/* ==========================================================
   ENTER KEY SUPPORT
========================================================== */

document.addEventListener("keydown",(e)=>{

    if(e.key==="Enter"){

        if(state.page==="letter"){

            goCertificate();

        }

    }

});

/* ==========================================================
   SAFETY CHECKS
========================================================== */

window.addEventListener("error",(e)=>{

    console.log("Aurora Error:",e.message);

});

/* ==========================================================
   STARTUP
========================================================== */

window.addEventListener("load",()=>{

    showPage(home);

    state.page="home";

});

/* ==========================================================
   HOOKS
========================================================== */

/*
When certificate opens
*/

const oldStartCertificate=startCertificate;

startCertificate=function(){

    oldStartCertificate();

    celebrateCertificate();

};

/*
When ending opens
*/

const oldGoEnding=goEnding;

goEnding=function(){

    oldGoEnding();

    finalEnding();

};

/* ==========================================================
   FINISHED
========================================================== */

console.log("❤️ Project Aurora Ready");