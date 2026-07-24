var bgMusic = document.getElementById("bg-music");
var playBtn = document.getElementById("play-btn");
var volumeSlider = document.getElementById("volume-slider");

bgMusic.volume = volumeSlider.value;

playBtn.addEventListener("click", function () {
  if (bgMusic.paused) {
    bgMusic.play();
    playBtn.textContent = "⏸️";
  } else {
    bgMusic.pause();
    playBtn.textContent = "▶️";
  }
});

volumeSlider.addEventListener("input", function () {
  bgMusic.volume = volumeSlider.value;
});
