// Illustrative envelopes only. No audio devices, files or network access.
document.querySelectorAll(".track").forEach((track, index) => {
  const wave = track.querySelector(".wave");
  const slider = track.querySelector("input");
  const value = track.querySelector("output");
  for (let i = 0; i < 96; i++) {
    const bar = document.createElement("i");
    const amplitude = index ? Math.exp(-(i % 12) / 6) : Math.sin(i / 8) ** 2;
    bar.style.height = (6 + amplitude * (60 + 32 * Math.sin(i * 4.3))) + "%";
    wave.appendChild(bar);
  }
  function adjust() {
    wave.style.setProperty("--level", slider.value / 100);
    value.value = slider.value + "%";
  }
  slider.addEventListener("input", adjust);
  adjust();
});
