

const startBtn = document.getElementById("startBtn");

const welcome = document.getElementById("welcome");

const apology = document.getElementById("apology");

const giftScreen = document.getElementById("giftScreen");

const letterScreen = document.getElementById("letterScreen");

const finalScreen = document.getElementById("finalScreen");

const openGift = document.getElementById("openGift");

const forgiveBtn = document.getElementById("forgiveBtn");

const typeText = document.getElementById("typeText");



const messages = [

    "I know I've hurt you...",

    "I'm truly sorry...",

    "Every moment without you feels incomplete...",

    "You deserve all the happiness in the world...",

    "Please hear me out..."

];

let currentMessage = 0;


function typeWriter(text){

    typeText.innerHTML = "";

    let i = 0;

    const typing = setInterval(function(){

        typeText.innerHTML += text.charAt(i);

        i++;

        if(i >= text.length){

            clearInterval(typing);

            setTimeout(showNextMessage,2000);

        }

    },70);

}


function showNextMessage(){

    currentMessage++;

    if(currentMessage < messages.length){

        typeWriter(messages[currentMessage]);

    }

    else{

        setTimeout(showGiftScreen,2500);

    }

}


startBtn.addEventListener("click",function(){

    welcome.classList.add("fadeOut");

    if(bgMusic){

        bgMusic.play();

    }

    setTimeout(function(){

        welcome.style.display="none";

        apology.classList.remove("hidden");

        apology.classList.add("fadeIn");

        typeWriter(messages[0]);

    },1500);

});

function createHeart(){

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "%";

    heart.style.fontSize = (20 + Math.random() * 25) + "px";

    heart.style.animationDuration = (4 + Math.random() * 4) + "s";

    document.getElementById("hearts").appendChild(heart);

    setTimeout(function(){

        heart.remove();

    },8000);

}

setInterval(createHeart,400);



function createPetal(){

    const petal = document.createElement("div");

    petal.className = "petal";

    petal.innerHTML = "🌹";

    petal.style.left = Math.random() * 100 + "%";

    petal.style.fontSize = (18 + Math.random() * 18) + "px";

    petal.style.animationDuration = (5 + Math.random() * 5) + "s";

    document.getElementById("petals").appendChild(petal);

    setTimeout(function(){

        petal.remove();

    },10000);

}

setInterval(createPetal,700);


function showGiftScreen(){

    apology.classList.add("fadeOut");

    setTimeout(function(){

        apology.style.display = "none";

        giftScreen.classList.remove("hidden");

        giftScreen.classList.add("fadeIn");

    },1500);

}


openGift.addEventListener("click",function(){

    giftScreen.classList.add("fadeOut");

    setTimeout(function(){

        giftScreen.style.display="none";

        letterScreen.classList.remove("hidden");

        letterScreen.classList.add("fadeIn");

    },1500);

});


forgiveBtn.addEventListener("click",function(){

    letterScreen.classList.add("fadeOut");

    setTimeout(function(){

        letterScreen.style.display="none";

        finalScreen.classList.remove("hidden");

        finalScreen.classList.add("fadeIn");

        startFireworks();

    },1500);

});

function startFireworks(){

    const fireworks = document.getElementById("fireworks");

    setInterval(function(){

        const firework = document.createElement("div");

        firework.className = "firework";

        firework.style.left = Math.random()*100 + "%";

        firework.style.top = Math.random()*100 + "%";

        firework.style.background =
            `hsl(${Math.random()*360},100%,60%)`;

        fireworks.appendChild(firework);

        setTimeout(function(){

            firework.remove();

        },1500);

    },300);

}


if(bgMusic){

    bgMusic.volume = 0.4;

}



function createShootingStar(){

    const star = document.createElement("div");

    star.style.position="absolute";

    star.style.width="3px";

    star.style.height="3px";

    star.style.background="white";

    star.style.left=Math.random()*100+"%";

    star.style.top=Math.random()*40+"%";

    star.style.boxShadow="0 0 10px white";

    star.style.transform="rotate(45deg)";

    star.style.animation="shoot 2s linear";

    document.body.appendChild(star);

    setTimeout(function(){

        star.remove();

    },2000);

}

setInterval(createShootingStar,5000);


const style=document.createElement("style");

style.innerHTML=`

@keyframes shoot{

0%{

transform:translate(0,0) rotate(45deg);

opacity:1;

}

100%{

transform:translate(-500px,500px) rotate(45deg);

opacity:0;

}

}

`;

document.head.appendChild(style);


console.log("%cMade with ❤️ just for you.","color:pink;font-size:20px;");


const forgiveFinalBtn = document.getElementById("forgiveFinalBtn");
const lovePopup = document.getElementById("lovePopup");
const closePopup = document.getElementById("closePopup");

forgiveFinalBtn.addEventListener("click", function () {

    lovePopup.classList.remove("hidden");

});

closePopup.addEventListener("click", function () {

    lovePopup.classList.add("hidden");

});