const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("playVideo").addEventListener("click", () => {
  const shell = document.getElementById("videoShell");
  const frame = document.createElement("iframe");
  frame.src = "https://www.youtube-nocookie.com/embed/NVxCs_42u-w?autoplay=1&rel=0";
  frame.title = "প্রচারণার ভিডিও";
  frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
  frame.allowFullscreen = true;
  shell.replaceChildren(frame);
});