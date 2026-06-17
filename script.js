const music = document.getElementById("bgMusic");
const playBtn = document.getElementById("playMusic");

playBtn.addEventListener("click", () => {

    if (music.paused) {
        music.play();
        playBtn.textContent = "⏸ Pause Music";
    } else {
        music.pause();
        playBtn.textContent = "🎵 Play Our Song";
    }

});


const giftBtn = document.getElementById("giftBtn");
const reveal = document.getElementById("giftReveal");

giftBtn.addEventListener("click", () => {

    reveal.classList.remove("hidden");
    reveal.classList.add("show");

    giftBtn.style.display = "none";
});


function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * window.innerWidth + "px";

    heart.style.bottom = "-20px";

    heart.style.fontSize =
        Math.random() * 20 + 15 + "px";

    heart.style.animationDuration =
        Math.random() * 4 + 4 + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 8000);
}

setInterval(createHeart, 400);