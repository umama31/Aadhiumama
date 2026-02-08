const noBtn = document.getElementById("no");
const yesBtn = document.getElementById("yes");
const music = document.getElementById("bgMusic");

/* ❌ NO roaming – limited + sad emoji */
noBtn.addEventListener("mouseover", () => {
  noBtn.style.position = "absolute";
  noBtn.style.left = Math.random() * 80 + "%";
  noBtn.style.top  = Math.random() * 60 + "%";

  let sad = document.createElement("div");
  sad.className = "emoji sad";
  sad.innerHTML = "😢";
  sad.style.left = Math.random() * 90 + "vw";
  sad.style.top = "65%";
  document.body.appendChild(sad);

  setTimeout(() => sad.remove(), 2500);
});

/* ✅ YES click */
yesBtn.addEventListener("click", () => {

  // buttons lock
  yesBtn.disabled = true;
  noBtn.style.display = "none";

  // 🎵 play background music (loop)
  music.volume = 0.8;
  music.play();

  // 🤎😘 hearts burst
  for (let i = 0; i < 20; i++) {
    let heart = document.createElement("div");
    heart.className = "emoji heart";
    heart.innerHTML = ["🤎", "😘"][Math.floor(Math.random() * 2)];
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = "70%";
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 3000);
  }

  // 🌸 after delay → image + slow zoom
  setTimeout(() => {
    document.body.innerHTML = `
      <div class="final-screen zoom">
        <div class="heart-img"></div>

        <p class="quote">
          I LOVE YOU AS ALWAYS🤎
        </p>

        <h2>You're mine always, my lovely MAMA 💕</h2>
      </div>
    `;
  }, 4000);
});