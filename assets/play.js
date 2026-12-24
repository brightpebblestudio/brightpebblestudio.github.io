const stage = document.getElementById("stage");
const button = document.getElementById("fullscreen");
const frame = stage.querySelector("iframe");
frame.addEventListener("load", () => frame.focus());

// iPhones don't allow real full screen for web pages, so there the game fills the whole page instead.
const exit = document.createElement("button");
exit.type = "button";
exit.className = "exit";
exit.textContent = "×";
exit.setAttribute("aria-label", "Exit full screen");
stage.append(exit);
const fill = (on) => {
  document.body.classList.toggle("filled", on);
  (on ? frame : button).focus();
};
exit.addEventListener("click", () => fill(false));

button.hidden = false;
button.addEventListener("click", async () => {
  const request = stage.requestFullscreen ?? stage.webkitRequestFullscreen;
  try {
    if (!request) throw new Error("not supported");
    await request.call(stage);
    frame.focus();
  } catch {
    fill(true);
  }
});
