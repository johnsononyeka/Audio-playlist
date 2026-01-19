const tracks = document.querySelectorAll(".playlist li");

tracks.forEach(track => {
  track.addEventListener("click", () => {
    tracks.forEach(t => t.classList.remove("active"));
    track.classList.add("active");
  });
});

