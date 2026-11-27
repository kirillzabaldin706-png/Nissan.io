(function () {
  const tip = document.getElementById("tip");
  const spots = document.querySelectorAll(".hotspot");
  if (!tip || !spots.length) return;

  spots.forEach((el) => {
    el.addEventListener("mouseenter", (e) => {
      tip.textContent = el.dataset.tip || "";
      tip.classList.add("on");
      move(e);
    });
    el.addEventListener("mousemove", move);
    el.addEventListener("mouseleave", () => tip.classList.remove("on"));
  });

  function move(e) {
    tip.style.left = e.clientX + 14 + "px";
    tip.style.top = e.clientY + 14 + "px";
  }
})();
