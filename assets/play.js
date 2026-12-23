const stage = document.getElementById("stage");
const button = document.getElementById("fullscreen");
const frame = stage.querySelector("iframe");
frame.addEventListener("load", () => frame.focus());
if (stage.requestFullscreen) {
  button.hidden = false;
  button.addEventListener("click", async () => {
    await stage.requestFullscreen();
    frame.focus();
  });
}
