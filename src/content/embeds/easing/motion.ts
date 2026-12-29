const duration = 720;
const easeOut = (t: number) => 1 - (1 - t) ** 3;
const reduced = matchMedia("(prefers-reduced-motion: reduce)");

for (const experiment of document.querySelectorAll<HTMLElement>(".easing-experiment")) {
  const controls = experiment.querySelector("form")!;
  const input = controls.querySelector("input")!;
  const play = controls.querySelector("button")!;
  const time = controls.querySelector("[data-time]")!;
  const label = controls.querySelector("[data-label]")!.textContent;
  const distance = controls.querySelector("[data-distance]")!;
  let frame = 0;

  function draw(t: number) {
    const eased = easeOut(t) * 100;
    experiment.style.setProperty("--time", `${t * 100}%`);
    experiment.style.setProperty("--distance", `${eased}%`);
    time.textContent = `${Math.round(t * 100)}%`;
    distance.textContent = `${Number(eased.toFixed(1))}%`;
    input.ariaValueText = `${time.textContent}, ${label} ${distance.textContent}`;
  }

  const stop = () => cancelAnimationFrame(frame);

  function updateMotion() {
    play.hidden = reduced.matches;
    if (reduced.matches) stop();
  }

  input.addEventListener("input", () => {
    stop();
    draw(input.valueAsNumber / 100);
  });

  play.addEventListener("click", () => {
    stop();
    let start: number | undefined;
    function tick(now: number) {
      start ??= now;
      const t = Math.min(1, (now - start) / duration);
      input.valueAsNumber = t * 100;
      draw(t);
      if (t < 1) frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
  });

  document.addEventListener("visibilitychange", stop);
  reduced.addEventListener("change", updateMotion);
  updateMotion();
  draw(input.valueAsNumber / 100);
  controls.hidden = false;
}
