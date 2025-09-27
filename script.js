// Select all keys
const keys = document.querySelectorAll(".key");

// Map keyboard letters to keys
const keyMap = {};
keys.forEach(k => {
  keyMap[k.dataset.key] = k;

});

// Play sound function
function playSound(note) {
  const audio = new Audio(`./piano-mp3/${note}.mp3`);
  audio.currentTime = 0; 
  audio.play();
}

// Handle keydown
window.addEventListener("keydown", (e) => {
  const key = keyMap[e.key.toLowerCase()];
  console.log(key)
  if (key && !key.classList.contains("active")) {
    key.classList.add("active");
    playSound(key.dataset.note);
  }
});

// Handle keyup
window.addEventListener("keyup", (e) => {
  const key = keyMap[e.key.toLowerCase()];
  if (key) {
    key.classList.remove("active");
  }
});

// Mouse click support
keys.forEach(k => {
  k.addEventListener("mousedown", () => {
    k.classList.add("active");
    playSound(k.dataset.note);
  });
  k.addEventListener("mouseup", () => k.classList.remove("active"));
  k.addEventListener("mouseleave", () => k.classList.remove("active"));
});



