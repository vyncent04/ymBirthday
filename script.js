function nextPage(pageNumber){

    if(pageNumber === 2){

    const music =
        document.getElementById("bgMusic");

    if(!musicPlaying){

        music.play();

        musicPlaying = true;

        const btn =
            document.getElementById("musicBtn");

        if(btn){
            btn.textContent =
                "⏸";
        }

    }

}

    document.querySelectorAll(".page")
        .forEach(page => {
            page.classList.remove("active");
        });

    document
        .getElementById(`page${pageNumber}`)
        .classList.add("active");

    if(pageNumber === 4){
        typeWriter();   
    }

}

function celebrate(){

    confetti({
        particleCount:300,
        spread:180
    });

}

const letter = `
Happy 19th Birthday!

Thank you for being such an amazing sister.

You have always been someone our family can rely on.

I hope this year brings happiness, success,
good health, and countless opportunities.

May all your dreams come true.

Happy Birthday ❤️
`;

let typingStarted = false;

function typeWriter(){

    if(typingStarted) return;

    typingStarted = true;

    let i = 0;

    const target =
        document.getElementById("typewriter");

    function type(){

        if(i < letter.length){

            target.innerHTML +=
                letter.charAt(i);

            i++;

            setTimeout(type, 40);
        }

    }

    type();

}

function createHeart(){

    const heart =
        document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "❤️";

    heart.style.left =
        Math.random() * 100 + "vw";

    heart.style.bottom = "0";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 5000);

}

setInterval(createHeart, 1200);

let musicPlaying = false;

function toggleMusic(){

    const music =
        document.getElementById("bgMusic");

    const btn =
        document.getElementById("musicBtn");

    if(musicPlaying){

        music.pause();

        btn.textContent =
            "🎵";

    }else{

        music.play();

        btn.textContent =
            "⏸";

    }

    musicPlaying = !musicPlaying;
}

