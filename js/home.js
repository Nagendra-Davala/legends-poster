(function () {
  var home = document.getElementById("home");
  var members = (typeof defaultMembers !== "undefined") ? defaultMembers : [];
  var married = members.filter(function (m) { return m.status === "married"; });
  var singles = members.filter(function (m) { return m.status !== "married"; });
  var all = MEMORIES.recent.concat(MEMORIES.old);

  home.innerHTML =
    '<div class="home-hero">' +
      '<div class="home-emoji">🏠🎆</div>' +
      '<h1>Welcome to <span>Flat 16</span></h1>' +
      '<p>Home of ' + members.length + ' legends, ' + married.length + ' weddings so far and unlimited chai.</p>' +
      '<div class="home-btns">' +
        '<button class="btn btn-download" data-go="memory">📸 Open Memory Wall</button>' +
        '<button class="btn btn-reset" data-go="poster">🧪 Open the Periodic Table</button>' +
      '</div>' +
    '</div>' +
    '<div class="home-stats">' +
      '<div><b>' + members.length + '</b><span>Legends</span></div>' +
      '<div><b>' + married.length + '</b><span>Exited as Family Men</span></div>' +
      '<div><b>' + singles.length + '</b><span>Still in the game</span></div>' +
      '<div><b>' + all.length + '</b><span>Memories saved</span></div>' +
    '</div>' +
    '<div class="home-cards">' +
      '<div class="home-card">' +
        '<h2>🎰 Who exits next?</h2>' +
        '<p class="hc-sub">Scientifically unreliable. Emotionally accurate.</p>' +
        '<div class="spin-out" id="spinOut">?</div>' +
        '<p class="spin-msg" id="spinMsg">Press the button. No refunds.</p>' +
        '<button class="btn btn-download" id="spinBtn">Spin the wheel</button>' +
      '</div>' +
      '<div class="home-card">' +
        '<h2>📷 Memory of the moment</h2>' +
        '<img id="rndImg" alt="" class="rnd-img">' +
        '<p class="spin-msg" id="rndCap"></p>' +
        '<button class="btn btn-reset" id="rndBtn">Another one</button>' +
      '</div>' +
    '</div>' +
    '<p class="home-foot">Made for the Flat 16 legends. Happy New Year 2027! 🥂</p>';

  // Who exits next?
  var out = document.getElementById("spinOut");
  var msg = document.getElementById("spinMsg");
  var lines = [
    "Start saving for the gift.",
    "Practise the 'I'm so happy for you' face.",
    "Lock the bachelor trip date now.",
    "Phone is already buzzing with relatives.",
    "Keep your formal shirt ironed.",
    "Don't blame us, the wheel decided."
  ];
  var spinning = false;
  document.getElementById("spinBtn").addEventListener("click", function () {
    if (spinning || !singles.length) return;
    spinning = true;
    msg.textContent = "Calculating...";
    var n = 0;
    var t = setInterval(function () {
      out.textContent = singles[Math.floor(Math.random() * singles.length)].name;
      if (++n > 20) {
        clearInterval(t);
        spinning = false;
        msg.textContent = lines[Math.floor(Math.random() * lines.length)];
      }
    }, 90);
  });

  // Random memory
  var rndImg = document.getElementById("rndImg");
  var rndCap = document.getElementById("rndCap");
  function randomMemory() {
    var m = all[Math.floor(Math.random() * all.length)];
    rndImg.src = "images/memories/" + m.file;
    rndCap.textContent = m.when + " · " + m.cap;
  }
  document.getElementById("rndBtn").addEventListener("click", randomMemory);
  randomMemory();

  // Tabs: home / poster / memory
  var tabs = document.querySelectorAll(".tab-btn");
  function goTab(name) {
    tabs.forEach(function (x) { x.classList.toggle("active", x.dataset.tab === name); });
    document.body.classList.remove("tab-home", "tab-poster", "tab-memory");
    document.body.classList.add("tab-" + name);
    window.scrollTo(0, 0);
  }
  tabs.forEach(function (b) { b.addEventListener("click", function () { goTab(b.dataset.tab); }); });
  home.querySelectorAll("[data-go]").forEach(function (b) {
    b.addEventListener("click", function () { goTab(b.dataset.go); });
  });
  goTab(location.hash === "#memories" ? "memory" : location.hash === "#poster" ? "poster" : "home");
})();
