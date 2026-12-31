(function () {
  // Midnight reveal: locks the poster behind a countdown until the target time
  // (viewer's local time), then fires fireworks and opens it.
  var TARGET = new Date(2027, 0, 1, 0, 0, 0).getTime(); // 1 Jan 2027, 00:00 local
  var params = new URLSearchParams(location.search);

  // Test mode: ?demo=10 counts down 10 seconds from page load (so you can preview the reveal)
  var demo = parseInt(params.get("demo"), 10);
  if (demo > 0) TARGET = Date.now() + demo * 1000;

  var overlay = document.getElementById("reveal");
  var canvas = document.getElementById("fxCanvas");
  var ctx = canvas.getContext("2d");
  var greetEl = document.getElementById("revealGreeting");
  var timerEl = document.getElementById("revealTimer");
  var titleEl = document.getElementById("revealTitle");
  var hintEl = document.getElementById("revealHint");
  var banner = document.getElementById("nyBanner");

  // Personalised greeting from ?name=Ravi (set with textContent, so it is safe)
  var name = (params.get("name") || "").trim().slice(0, 30);
  greetEl.textContent = name ? "Hi " + name + " 👋" : "Hi legend 👋";
  if (name) banner.textContent = "🎉 Happy New Year 2027, " + name + "! 🎉";

  var particles = [];
  var running = false;
  var opened = false;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resize);
  resize();

  function burst(x, y) {
    var hue = Math.floor(Math.random() * 360);
    for (var i = 0; i < 70; i++) {
      var a = Math.random() * Math.PI * 2;
      var s = 1 + Math.random() * 5;
      particles.push({
        x: x, y: y,
        vx: Math.cos(a) * s, vy: Math.sin(a) * s,
        life: 60 + Math.random() * 40,
        age: 0,
        hue: hue + Math.random() * 40
      });
    }
  }

  function frame() {
    if (!running) return;
    ctx.globalCompositeOperation = "destination-out";
    ctx.fillStyle = "rgba(0,0,0,0.18)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.globalCompositeOperation = "lighter";
    for (var i = particles.length - 1; i >= 0; i--) {
      var p = particles[i];
      p.x += p.vx; p.y += p.vy; p.vy += 0.06; p.vx *= 0.99; p.age++;
      var alpha = 1 - p.age / p.life;
      if (alpha <= 0) { particles.splice(i, 1); continue; }
      ctx.fillStyle = "hsla(" + p.hue + ",100%,60%," + alpha + ")";
      ctx.beginPath();
      ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(frame);
  }

  function startFx() {
    if (running) return;
    running = true;
    frame();
  }

  function pad(n) { return (n < 10 ? "0" : "") + n; }

  function openPoster() {
    if (opened) return;
    opened = true;
    document.body.classList.remove("locked");
    document.body.classList.add("unlocked");
    banner.style.display = "block";
    overlay.classList.add("fade-out");
    setTimeout(function () {
      overlay.style.display = "none";
      running = false;
    }, 1500);
  }

  function celebrate() {
    titleEl.textContent = "🎆 HAPPY NEW YEAR 2027! 🎆";
    timerEl.style.display = "none";
    hintEl.style.display = "none";
    startFx();
    var n = 0;
    var t = setInterval(function () {
      burst(Math.random() * canvas.width, Math.random() * canvas.height * 0.6);
      if (++n > 14) clearInterval(t);
    }, 350);
    setTimeout(openPoster, 6000);
  }

  function tick() {
    var left = TARGET - Date.now();
    if (left <= 0) {
      if (!opened) celebrate();
      return;
    }
    var s = Math.floor(left / 1000);
    var d = Math.floor(s / 86400); s -= d * 86400;
    var h = Math.floor(s / 3600); s -= h * 3600;
    var m = Math.floor(s / 60); s -= m * 60;
    timerEl.textContent = (d ? d + "d " : "") + pad(h) + ":" + pad(m) + ":" + pad(s);
    setTimeout(tick, 250);
  }

  // Already past the target when the page loads: skip straight to the poster with a short burst.
  if (TARGET - Date.now() <= 0) {
    document.body.classList.add("unlocked");
    banner.style.display = "block";
    overlay.style.display = "none";
    return;
  }

  document.body.classList.add("locked");
  // Occasional ambient sparkles while waiting
  startFx();
  setInterval(function () {
    if (!opened) burst(Math.random() * canvas.width, Math.random() * canvas.height * 0.7);
  }, 2500);
  tick();
})();
