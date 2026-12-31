// ==== Memory wall data: edit captions here ====
// file: image under images/memories/   when: label shown under the photo   cap: funny caption
var MEMORIES = {
  old: [
    { file: "old-08.jpg", when: "Jan 2020", cap: "Night-out selfie: three faces, one working camera angle." },
    { file: "old-02.jpg", when: "Feb 2020", cap: "Fort visit: three legends posing like they own the place. The fort disagrees." },
    { file: "old-03.jpg", when: "Feb 2020", cap: "Same fort, selfie edition. History behind us, hairstyles not ready." },
    { file: "old-04.jpg", when: "Feb 2020", cap: "Chai break #1 of 47. Nobody is working, everybody is 'planning'." },
    { file: "old-05.jpg", when: "Mar 2020", cap: "Rooftop view: one is admiring the city, the other is admiring his phone." },
    { file: "old-09.jpg", when: "Christmas Eve 2020", cap: "Santa cap on at the flat, still no gifts for the roommates." },
    { file: "old-06.jpg", when: "Mar 2021", cap: "Four faces, one selfie, zero personal space." },
    { file: "old-10.jpg", when: "May 2022", cap: "Red light, big grins. Looks like a horror movie, was a great night." },
    { file: "old-01.jpg", when: "Oct 2022", cap: "The food arrived, the photo was just a side effect." },
    { file: "old-11.jpg", when: "Dec 2022", cap: "Snow trip: wrapped in jackets like sleeping bags, still posing for selfies." },
    { file: "old-07.jpg", when: "New Year's Eve 2022", cap: "Grown men on kiddie cars. Best decision of the year." },
    { file: "old-12.jpg", when: "New Year's Eve 2022", cap: "Bumper-car arena: one driver, everyone else 'supervising'." },
    { file: "old-13.jpg", when: "Mar 2023", cap: "Hilltop with the boys. The climb was the legend, the view was the excuse." },
    { file: "old-14.jpg", when: "Oct 2024", cap: "Flat 16 house party: so many people the rent doubled for one night." },
    { file: "old-15.jpg", when: "Aug 2025", cap: "Midnight 2025: 'one more round' is never one." },
    { file: "old-16.jpg", when: "Sep 2025", cap: "Flat 16 selfie. Counting heads: still 'a lot'." },
    { file: "old-17.jpg", when: "Dec 2025", cap: "'Last selfie' number 9. We lied." },
    { file: "old-18.jpg", when: "Dec 2025", cap: "Karting podium: Hamilton and Schumacher on the wall, us in the middle." }
  ],
  recent: [
    { file: "new-05.jpg", when: "Apr 2026", cap: "Night shot: arms out, bikes behind, main-character energy." },
    { file: "new-01.jpg", when: "29 Apr 2026", cap: "Another wedding, another legend off to 'Family Man'. Front-row selfie as proof." },
    { file: "new-08.jpg", when: "May 2026", cap: "Sitting on temple stones, the selfie guy leading the group again." },
    { file: "new-06.jpg", when: "May 2026", cap: "Temple at night, five smiles. The prasadam was the real motive." },
    { file: "new-02.jpg", when: "Jun 2026", cap: "Pool day! Water level rose by 12 legends." },
    { file: "new-07.jpg", when: "26 Jun 2026", cap: "Another wedding hall. We came for the couple, stayed for the lunch." },
    { file: "new-03.jpg", when: "2026", cap: "Function hall: suits, smiles and a stomach on standby." },
    { file: "new-04.jpg", when: "2026", cap: "Stage photo: the couple smiled for the camera, we smiled for the lunch." },
    { file: "new-09.jpg", when: "2026", cap: "Temple trip: tall tower behind us, tall appetite in front." },
    { file: "new-10.jpg", when: "2026", cap: "Beach jump: perfect timing, nobody falling. Yet." },
    { file: "new-11.jpg", when: "2026", cap: "Beach line-up: the sea is dramatic, our shirts are more dramatic." },
    { file: "new-12.jpg", when: "2026", cap: "Hilltop selfie: mist behind us, someone's head cut off. It's tradition." },
    { file: "new-13.jpg", when: "2026", cap: "Waterfall: slippery rocks, confident poses. Very brave, very wet." },
    { file: "new-14.jpg", when: "2026", cap: "Cave visit: coloured lights, serious faces. Boy-band album cover." },
    { file: "new-15.jpg", when: "2026", cap: "Car selfie: five people, one seat belt, ten stories." },
    { file: "new-16.jpg", when: "2026", cap: "Lakeside: calm water, calm photo. The group chat afterwards was not." },
    { file: "new-17.jpg", when: "2026", cap: "Room selfie: whoever holds the camera is the real hero." },
    { file: "new-18.jpg", when: "2026", cap: "Decorated hall, formal shirts: 90% smile, 10% hunger." },
    { file: "new-19.jpg", when: "2026", cap: "Winter night gang: jackets zipped, cheeks frozen, selfie still smiling." }
  ]
};

(function () {
  var wall = document.getElementById("memoryWall");
  var lightbox = document.getElementById("lightbox");
  var lbImg = document.getElementById("lbImg");
  var lbCap = document.getElementById("lbCap");
  var flat = [];

  function section(title, sub, list, startIdx) {
    var sec = document.createElement("section");
    sec.className = "mem-section";
    var h = document.createElement("h2");
    h.textContent = title;
    var p = document.createElement("p");
    p.className = "mem-sub";
    p.textContent = sub;
    var grid = document.createElement("div");
    grid.className = "mem-grid";
    list.forEach(function (m, i) {
      var idx = startIdx + i;
      flat.push(m);
      var card = document.createElement("figure");
      card.className = "polaroid";
      var tilt = ((idx * 37) % 9 - 4) * 0.9; // deterministic tilt, about -3.6 to 3.6 deg
      card.style.setProperty("--tilt", tilt + "deg");
      var img = document.createElement("img");
      img.src = "images/memories/" + m.file;
      img.loading = "lazy";
      img.alt = m.cap;
      var cap = document.createElement("figcaption");
      var w = document.createElement("b");
      w.textContent = m.when;
      cap.appendChild(w);
      cap.appendChild(document.createElement("br"));
      cap.appendChild(document.createTextNode(m.cap));
      card.appendChild(img);
      card.appendChild(cap);
      card.addEventListener("click", function () { openLb(idx); });
      grid.appendChild(card);
    });
    sec.appendChild(h);
    sec.appendChild(p);
    sec.appendChild(grid);
    return sec;
  }

  var head = document.createElement("div");
  head.className = "mem-head";
  head.innerHTML = '<h1>📸 Memory Wall</h1><p>Evidence of our friendship. Admissible in court.</p>' +
    '<button class="btn btn-download" id="surpriseBtn">🎲 Surprise me</button>';
  wall.appendChild(head);
  wall.appendChild(section("🔥 Recent Memories", "2026 edition: weddings, pools, temples, a beach and one very full stomach.", MEMORIES.recent, 0));
  wall.appendChild(section("⏪ Throwback", "Before the wedding invitations started: the original Flat 16 days.", MEMORIES.old, MEMORIES.recent.length));
  var foot = document.createElement("p");
  foot.className = "mem-foot";
  foot.textContent = "More memories loading... (send photos to the admin 😎)";
  wall.appendChild(foot);

  var cur = 0;
  function openLb(i) {
    cur = (i + flat.length) % flat.length;
    var m = flat[cur];
    lbImg.src = "images/memories/" + m.file;
    lbCap.textContent = m.when + " · " + m.cap;
    lightbox.classList.add("open");
  }
  function closeLb() { lightbox.classList.remove("open"); }
  document.getElementById("lbPrev").addEventListener("click", function (e) { e.stopPropagation(); openLb(cur - 1); });
  document.getElementById("lbNext").addEventListener("click", function (e) { e.stopPropagation(); openLb(cur + 1); });
  lightbox.addEventListener("click", closeLb);
  document.addEventListener("keydown", function (e) {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") openLb(cur - 1);
    if (e.key === "ArrowRight") openLb(cur + 1);
  });
  document.getElementById("surpriseBtn").addEventListener("click", function () {
    openLb(Math.floor(Math.random() * flat.length));
  });

  // fade-in on scroll
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("show"); io.unobserve(en.target); }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll(".polaroid").forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll(".polaroid").forEach(function (el) { el.classList.add("show"); });
  }

})();
