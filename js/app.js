const defaultMembers = [
    { num: 1, symbol: "An", name: "Anirudh", color: "#ff9900", bg: "rgba(255, 153, 0, 0.18)", glow: "rgba(255, 153, 0, 0.5)", status: "single", date: "", featured: false, modified: false },
    { num: 2, symbol: "Ch", name: "Chandrasekhar", color: "#2979ff", bg: "rgba(41, 121, 255, 0.18)", glow: "rgba(41, 121, 255, 0.5)", status: "single", date: "", featured: false, modified: false },
    { num: 3, symbol: "Cm", name: "Chandramouli", color: "#39ff14", bg: "rgba(57, 255, 20, 0.16)", glow: "rgba(57, 255, 20, 0.5)", status: "married", date: "29/04/2026", featured: false, modified: false },
    { num: 4, symbol: "Go", name: "Goutham", color: "#ff3b30", bg: "rgba(255, 59, 48, 0.18)", glow: "rgba(255, 59, 48, 0.5)", status: "married", date: "26/06/2026", featured: false, modified: false },
    { num: 5, symbol: "Gn", name: "Gnana", color: "#ffbe0b", bg: "rgba(255, 190, 11, 0.18)", glow: "rgba(255, 190, 11, 0.5)", status: "single", date: "", featured: false, modified: false },
    { num: 6, symbol: "Ha", name: "Harish", color: "#fb8500", bg: "rgba(251, 133, 0, 0.18)", glow: "rgba(251, 133, 0, 0.5)", status: "single", date: "", featured: false, modified: false },
    { num: 7, symbol: "Ma", name: "Manikanta", color: "#ff2a85", bg: "rgba(255, 42, 133, 0.18)", glow: "rgba(255, 42, 133, 0.5)", status: "married", date: "18/12/2026", featured: true, modified: false },
    { num: 8, symbol: "Ng", name: "Nagendra", color: "#00e5ff", bg: "rgba(0, 229, 255, 0.18)", glow: "rgba(0, 229, 255, 0.5)", status: "single", date: "", featured: false, modified: false },
    { num: 9, symbol: "Nr", name: "Narasimha", color: "#8b5cf6", bg: "rgba(139, 92, 246, 0.2)", glow: "rgba(139, 92, 246, 0.5)", status: "single", date: "", featured: false, modified: false },
    { num: 10, symbol: "Ps", name: "PremSai", color: "#00f5d4", bg: "rgba(0, 245, 212, 0.18)", glow: "rgba(0, 245, 212, 0.5)", status: "married", date: "16/04/2025", featured: false, modified: false },
    { num: 11, symbol: "Ra", name: "Ravi", color: "#ff3b30", bg: "rgba(255, 59, 48, 0.18)", glow: "rgba(255, 59, 48, 0.5)", status: "single", date: "", featured: false, modified: false },
    { num: 12, symbol: "Sa", name: "Satish", color: "#ffaa00", bg: "rgba(255, 170, 0, 0.18)", glow: "rgba(255, 170, 0, 0.5)", status: "single", date: "", featured: false, modified: false }
  ];

  let members = JSON.parse(localStorage.getItem("flat16ArtworkMembers")) || JSON.parse(JSON.stringify(defaultMembers));
  let activeIndex = null;

  const overlayGrid = document.getElementById("overlayGrid");
  const modalBackdrop = document.getElementById("modalBackdrop");
  const editName = document.getElementById("editName");
  const editStatus = document.getElementById("editStatus");
  const editDate = document.getElementById("editDate");
  const editCrown = document.getElementById("editCrown");
  const dateGroup = document.getElementById("dateGroup");

  function renderOverlay() {
    overlayGrid.innerHTML = "";
    members.forEach(function(m, index) {
      const spot = document.createElement("div");
      spot.className = "hotspot";
      spot.title = "Click to edit " + m.name;

      // Render a matching styled tile overlay only if the user edited this tile
      if (m.modified) {
        const card = document.createElement("div");
        card.className = "custom-tile" + (m.featured ? " featured" : "");
        card.style.setProperty("--c", m.color);
        card.style.setProperty("--c-bg", m.bg);
        card.style.setProperty("--c-glow", m.glow);

        if (m.featured) {
          const crown = document.createElement("div");
          crown.className = "c-crown";
          crown.textContent = "👑";
          card.appendChild(crown);
        }

        const num = document.createElement("div");
        num.className = "c-num";
        num.textContent = m.num;
        card.appendChild(num);

        const sym = document.createElement("div");
        sym.className = "c-sym";
        sym.textContent = m.symbol;
        card.appendChild(sym);

        const name = document.createElement("div");
        name.className = "c-name";
        name.textContent = m.name;
        card.appendChild(name);

        const emoji = document.createElement("div");
        emoji.className = "c-emoji";
        emoji.textContent = m.status === "married" ? "👨‍👩‍👧" : "😎";
        card.appendChild(emoji);

        if (m.status === "married" && m.date) {
          const dt = document.createElement("div");
          dt.className = "c-date";
          dt.textContent = m.date;
          card.appendChild(dt);
        }

        spot.appendChild(card);
      }

      spot.addEventListener("click", function() { openModal(index); });
      overlayGrid.appendChild(spot);
    });
  }

  function openModal(index) {
    activeIndex = index;
    const m = members[index];
    document.getElementById("modalTitle").textContent = "Edit #" + m.num + " (" + m.symbol + ")";
    editName.value = m.name;
    editStatus.value = m.status;
    editDate.value = m.date;
    editCrown.checked = m.featured;
    dateGroup.style.display = m.status === "married" ? "block" : "none";
    modalBackdrop.classList.add("open");
  }

  editStatus.addEventListener("change", function() {
    dateGroup.style.display = editStatus.value === "married" ? "block" : "none";
  });

  document.getElementById("cancelEditBtn").addEventListener("click", function() {
    modalBackdrop.classList.remove("open");
  });

  document.getElementById("saveEditBtn").addEventListener("click", function() {
    if (activeIndex === null) return;
    if (editCrown.checked) {
      members.forEach(function(item) {
        if (item.featured) {
          item.featured = false;
          item.modified = true;
        }
      });
    }
    members[activeIndex].name = editName.value.trim() || members[activeIndex].name;
    members[activeIndex].status = editStatus.value;
    members[activeIndex].date = editStatus.value === "married" ? editDate.value.trim() : "";
    members[activeIndex].featured = editCrown.checked;
    members[activeIndex].modified = true;

    localStorage.setItem("flat16ArtworkMembers", JSON.stringify(members));
    renderOverlay();
    modalBackdrop.classList.remove("open");
  });

  document.getElementById("resetBtn").addEventListener("click", function() {
    members = JSON.parse(JSON.stringify(defaultMembers));
    localStorage.removeItem("flat16ArtworkMembers");
    renderOverlay();
  });

  document.getElementById("downloadBtn").addEventListener("click", function() {
    const btn = document.getElementById("downloadBtn");
    const originalText = btn.textContent;
    btn.textContent = "⏳ Exporting...";
    btn.disabled = true;

    const baseImg = document.getElementById("baseArtwork");
    const canvas = document.createElement("canvas");
    const W = baseImg.naturalWidth || 1024;
    const H = baseImg.naturalHeight || 1024;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");

    // Draw exact full-res poster artwork first
    ctx.drawImage(baseImg, 0, 0, W, H);

    // Draw any user-edited tiles directly onto their exact grid positions
    const gridX = W * 0.138;
    const gridY = H * 0.245;
    const gridW = W * 0.724;
    const gridH = H * 0.626;
    const gapX = gridW * 0.018;
    const gapY = gridH * 0.022;
    const cellW = (gridW - 3 * gapX) / 4;
    const cellH = (gridH - 2 * gapY) / 3;

    members.forEach(function(m, idx) {
      if (!m.modified) return;
      const r = Math.floor(idx / 4);
      const c = idx % 4;
      const x = gridX + c * (cellW + gapX);
      const y = gridY + r * (cellH + gapY);

      ctx.save();
      ctx.fillStyle = "#080b12";
      ctx.beginPath();
      ctx.roundRect(x - 2, y - 2, cellW + 4, cellH + 4, 14);
      ctx.fill();

      ctx.shadowColor = m.featured ? "rgba(255, 215, 0, 0.85)" : m.glow;
      ctx.shadowBlur = m.featured ? 22 : 14;
      ctx.fillStyle = m.featured ? "rgba(255, 215, 0, 0.16)" : m.bg;
      ctx.strokeStyle = m.featured ? "#ffd700" : m.color;
      ctx.lineWidth = m.featured ? 4 : 3;
      ctx.beginPath();
      ctx.roundRect(x, y, cellW, cellH, 12);
      ctx.fill();
      ctx.stroke();

      if (m.featured) {
        ctx.font = Math.round(cellH * 0.22) + "px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("👑", x + cellW / 2, y - 4);
      }

      ctx.shadowBlur = 0;
      ctx.textAlign = "left";
      ctx.fillStyle = "#f1f5f9";
      ctx.font = "bold " + Math.round(cellH * 0.11) + "px sans-serif";
      ctx.fillText(String(m.num), x + cellW * 0.08, y + cellH * 0.16);

      ctx.textAlign = "center";
      ctx.shadowColor = m.glow;
      ctx.shadowBlur = 12;
      ctx.fillStyle = m.color;
      ctx.font = "900 " + Math.round(cellH * 0.34) + "px sans-serif";
      ctx.fillText(m.symbol, x + cellW / 2, y + cellH * 0.48);

      ctx.shadowBlur = 0;
      ctx.fillStyle = "#f8fafc";
      ctx.font = "600 " + Math.round(cellH * 0.105) + "px sans-serif";
      ctx.fillText(m.name, x + cellW / 2, y + cellH * 0.64);

      ctx.font = Math.round(cellH * 0.18) + "px sans-serif";
      ctx.fillText(m.status === "married" ? "👨‍👩‍👧" : "😎", x + cellW / 2, y + cellH * 0.83);

      if (m.status === "married" && m.date) {
        ctx.shadowColor = "rgba(57, 255, 20, 0.85)";
        ctx.shadowBlur = 8;
        ctx.fillStyle = "#39ff14";
        ctx.font = "bold " + Math.round(cellH * 0.092) + "px monospace";
        ctx.fillText(m.date, x + cellW / 2, y + cellH * 0.95);
      }
      ctx.restore();
    });

    const link = document.createElement("a");
    link.download = "Periodic-Table-of-Flat-16-Legends.png";
    link.href = canvas.toDataURL("image/png");
    link.click();

    btn.textContent = originalText;
    btn.disabled = false;
  });

  renderOverlay();
