window.addEventListener("DOMContentLoaded", () => {
  const title = document.querySelector(".title");
  const card = document.querySelector(".card");
  const audio = document.querySelector("audio");
  const buttonContainer = document.querySelector(".button-container");
  const audioControllerButtonIcon = document.querySelector(
    ".button-container .hgi"
  );

  audioControllerButtonIcon.addEventListener("click", () => {
    audio.paused ? audio.play() : audio.pause();
  });

  audio.addEventListener("playing", () => {
    audioControllerButtonIcon.classList.replace("hgi-play-circle", "hgi-pause-circle");
  });

  audio.addEventListener("pause", () => {
    audioControllerButtonIcon.classList.replace("hgi-pause-circle", "hgi-play-circle");
  });

  setTimeout(() => {
    card.classList.remove("hidden");
    title.classList.remove("hidden");
    buttonContainer.classList.remove("rotate");
    buttonContainer.classList.remove("hidden");

    audioControllerButtonIcon.click();
    audio.autoplay = true;
    audio.loop = true;
  }, 2000);
});
