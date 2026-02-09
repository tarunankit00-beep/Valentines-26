const music = document.getElementById("bgMusic");
music.src = "song.mp3";   // make sure the file is named EXACTLY this
music.volume = 0.45;

const intro = document.getElementById("intro");
const story = document.getElementById("story");
const storyText = document.getElementById("storyText");
const ouch = document.getElementById("ouch");
const confession = document.getElementById("confession");
const final = document.getElementById("final");

document.getElementById("startYes").onclick = () => {
  // 🎵 start music (browser allows it here)
  music.play().catch((e) => {
    console.log("Audio blocked:", e);
  });

  // 🧭 move from intro to story
  intro.classList.add("hidden");
  story.classList.remove("hidden");

  // ✨ first story line
  storyText.innerText =
    "Let’s travel back in time…\n\n" +
    "Hiiii, this is first-year Anki.\n\n" +
    "I heard post-college Anki has been bad at saying things lately.\n" +
    "So I have showed up for the rescue, because you kids need some schooling.";
};


document.getElementById("startNo").onclick = () => {
  alert("Too late 😌");
};

document.getElementById("noBtn").onclick = () => {
  story.classList.add("hidden");
  ouch.classList.remove("hidden");
};

document.getElementById("recoverBtn").onclick = () => {
  ouch.classList.add("hidden");
  confession.classList.remove("hidden");
};

document.getElementById("yesBtn").onclick = () => {
  story.classList.add("hidden");
  confession.classList.remove("hidden");
};

document.getElementById("finalBtn").onclick = () => {
  confession.classList.add("hidden");
  final.classList.remove("hidden");
};
