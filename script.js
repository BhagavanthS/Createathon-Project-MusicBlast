// 1. Opening Morph -> Dock to Top Navbar
const introOverlay = document.getElementById("introOverlay");
const introStage = document.getElementById("introStage");
const navLogoDock = document.getElementById("navLogoDock");

if (introOverlay && introStage && navLogoDock) {
  setTimeout(() => {
    introStage.style.transform = "translate(-38vw, -42vh) scale(0.32)";
  }, 1900);

  setTimeout(() => {
    navLogoDock.classList.add("visible");
    introOverlay.classList.add("hidden");
  }, 2350);
}


// 2. Light / Dark Mode Toggle
const themeBtn = document.getElementById("themeToggle");
let isLight = localStorage.getItem("mbTheme") === "light";

function applyTheme() {
  if (isLight) {
    document.body.classList.add("light-mode");
    if (themeBtn) themeBtn.textContent = "Dark Mode";
  } else {
    document.body.classList.remove("light-mode");
    if (themeBtn) themeBtn.textContent = "Light Mode";
  }
}
applyTheme();

if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    isLight = !isLight;
    localStorage.setItem("mbTheme", isLight ? "light" : "dark");
    applyTheme();
  });
}


// 3. Interactive Particle & Orb Canvas Background
const canvas = document.getElementById("bgCanvas");
const ctx = canvas.getContext("2d");
let w = 0, h = 0, particles = [], orbs = [];
const mouse = { x: -999, y: -999 };

function initCanvasScene() {
  w = canvas.width = document.documentElement.clientWidth || window.innerWidth;
  h = canvas.height = window.innerHeight;

  orbs = [];
  for (let i = 0; i < 4; i++) {
    orbs.push({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 180 + Math.random() * 130,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      idx: i
    });
  }

  particles = [];
  for (let i = 0; i < 55; i++) {
    particles.push({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.8,
      vy: (Math.random() - 0.5) * 0.8,
      size: 1.6 + Math.random() * 1.8
    });
  }
}

window.addEventListener("resize", initCanvasScene);
initCanvasScene();

window.addEventListener("mousemove", (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});

function animateBg() {
  ctx.clearRect(0, 0, w, h);

  const darkOrbs = ["rgba(106, 90, 205, 0.25)", "rgba(0, 255, 255, 0.16)", "rgba(138, 43, 226, 0.22)"];
  const lightOrbs = ["rgba(65, 105, 225, 0.14)", "rgba(147, 112, 219, 0.16)", "rgba(135, 206, 250, 0.2)"];

  orbs.forEach((orb) => {
    orb.x += orb.vx;
    orb.y += orb.vy;
    if (orb.x < 0 || orb.x > w) orb.vx *= -1;
    if (orb.y < 0 || orb.y > h) orb.vy *= -1;

    const grad = ctx.createRadialGradient(orb.x, orb.y, 10, orb.x, orb.y, orb.r);
    grad.addColorStop(0, isLight ? lightOrbs[orb.idx % 3] : darkOrbs[orb.idx % 3]);
    grad.addColorStop(1, "transparent");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(orb.x, orb.y, orb.r, 0, Math.PI * 2);
    ctx.fill();
  });

  particles.forEach((p, idx) => {
    p.x += p.vx;
    p.y += p.vy;
    if (p.x < 0 || p.x > w) p.vx *= -1;
    if (p.y < 0 || p.y > h) p.vy *= -1;

    ctx.fillStyle = isLight ? "rgba(65, 105, 225, 0.65)" : "rgba(0, 255, 255, 0.7)";
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();

    for (let j = idx + 1; j < particles.length; j++) {
      const p2 = particles[j];
      const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
      if (dist < 120) {
        ctx.strokeStyle = isLight
          ? `rgba(72, 61, 139, ${0.18 * (1 - dist / 120)})`
          : `rgba(123, 104, 238, ${0.25 * (1 - dist / 120)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      }
    }

    const mDist = Math.hypot(p.x - mouse.x, p.y - mouse.y);
    if (mDist < 150) {
      ctx.strokeStyle = isLight
        ? `rgba(65, 105, 225, ${0.4 * (1 - mDist / 150)})`
        : `rgba(0, 255, 255, ${0.45 * (1 - mDist / 150)})`;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(mouse.x, mouse.y);
      ctx.stroke();
    }
  });

  requestAnimationFrame(animateBg);
}
animateBg();


// 4. Lineup Day Filter
const filterBtns = document.querySelectorAll(".filter-btn");
const lineupRows = document.querySelectorAll(".lineup-row");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const day = btn.dataset.day;

    lineupRows.forEach((row) => {
      if (day === "all" || row.dataset.day.includes(day)) {
        row.style.display = "flex";
      } else {
        row.style.display = "none";
      }
    });
  });
});


// 5. Countdown Timer
const countdownEl = document.getElementById("countdown");
if (countdownEl) {
  const eventDate = new Date("March 15, 2027 18:00:00").getTime();

  const timer = setInterval(() => {
    const now = new Date().getTime();
    const diff = eventDate - now;

    if (diff <= 0) {
      clearInterval(timer);
      countdownEl.innerHTML = "<h3>The Festival is Live!</h3>";
      return;
    }

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById("days").textContent = String(d).padStart(2, "0");
    document.getElementById("hours").textContent = String(h).padStart(2, "0");
    document.getElementById("minutes").textContent = String(m).padStart(2, "0");
    document.getElementById("seconds").textContent = String(s).padStart(2, "0");
  }, 1000);
}


// 6. BookMyShow-Style Multi-Tier Arena Seat Allocation
const seatMap = document.getElementById("seatMap");
const qtySelect = document.getElementById("ticketQty");
let selectedSeats = []; // Stores objects: { id, tier, price }
let activePayMethod = "UPI";

if (seatMap) {
  const tiers = [
    {
      name: "GENERAL ADMISSION",
      price: 1499,
      rows: ["G", "F", "E"],
      cols: 12,
      aisleAfter: [3, 9],
      sold: ["G5", "G6", "F4", "F9", "E7", "E8"]
    },
    {
      name: "VIP FRONT ROW",
      price: 3999,
      rows: ["D", "C"],
      cols: 10,
      aisleAfter: [5],
      sold: ["D3", "D4", "C6", "C7"]
    },
    {
      name: "ALL-ACCESS BACKSTAGE LOUNGE",
      price: 6999,
      rows: ["B", "A"],
      cols: 8,
      aisleAfter: [4],
      sold: ["B4", "A4", "A5"]
    }
  ];

  tiers.forEach((tier) => {
    const block = document.createElement("div");
    block.className = "bms-tier-block";

    const header = document.createElement("div");
    header.className = "bms-tier-header";
    header.innerHTML = `${tier.name} <span>Rs. ${tier.price}</span>`;
    block.appendChild(header);

    tier.rows.forEach((rowLetter) => {
      const rowDiv = document.createElement("div");
      rowDiv.className = "bms-row";

      const label = document.createElement("span");
      label.className = "bms-row-label";
      label.textContent = rowLetter;
      rowDiv.appendChild(label);

      for (let num = 1; num <= tier.cols; num++) {
        const seatId = `${rowLetter}${num}`;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "bms-seat";
        btn.textContent = String(num).padStart(2, "0");
        btn.dataset.seatId = seatId;
        btn.title = `${seatId} - ${tier.name} (Rs. ${tier.price})`;

        if (tier.sold.includes(seatId)) {
          btn.classList.add("sold");
          btn.disabled = true;
        } else {
          btn.addEventListener("click", () => toggleBmsSeat(seatId, tier.name, tier.price, btn));
        }

        rowDiv.appendChild(btn);

        if (tier.aisleAfter.includes(num)) {
          const aisle = document.createElement("span");
          aisle.className = "bms-aisle";
          rowDiv.appendChild(aisle);
        }
      }
      block.appendChild(rowDiv);
    });

    seatMap.appendChild(block);
  });
}

function getRequiredQty() {
  return qtySelect ? parseInt(qtySelect.value, 10) || 1 : 1;
}

function toggleBmsSeat(seatId, tierName, price, btn) {
  const maxSeats = getRequiredQty();
  const existingIdx = selectedSeats.findIndex((s) => s.id === seatId);

  if (existingIdx > -1) {
    selectedSeats.splice(existingIdx, 1);
    btn.classList.remove("selected");
  } else {
    if (selectedSeats.length >= maxSeats) {
      const oldest = selectedSeats.shift();
      const oldBtn = document.querySelector(`.bms-seat[data-seat-id="${oldest.id}"]`);
      if (oldBtn) oldBtn.classList.remove("selected");
    }
    selectedSeats.push({ id: seatId, tier: tierName, price });
    btn.classList.add("selected");
  }
  updateCheckoutSummary();
}

function updateCheckoutSummary() {
  const maxSeats = getRequiredQty();

  while (selectedSeats.length > maxSeats) {
    const removed = selectedSeats.pop();
    const remBtn = document.querySelector(`.bms-seat[data-seat-id="${removed.id}"]`);
    if (remBtn) remBtn.classList.remove("selected");
  }

  const reqText = document.getElementById("requiredSeatsText");
  const selText = document.getElementById("selectedSeatsText");
  const tierDisplay = document.getElementById("selectedTierDisplay");

  if (reqText) reqText.textContent = `${selectedSeats.length} / ${maxSeats} Selected`;
  if (selText) selText.textContent = selectedSeats.length ? selectedSeats.map((s) => s.id).join(", ") : "None";

  const uniqueTiers = [...new Set(selectedSeats.map((s) => s.tier))];
  if (tierDisplay) {
    tierDisplay.value = uniqueTiers.length ? uniqueTiers.join(" + ") : "Select seats below to auto-detect tier";
  }

  const subtotal = selectedSeats.reduce((sum, s) => sum + s.price, 0);
  const fee = subtotal > 0 ? Math.round(subtotal * 0.05) : 0;
  const total = subtotal + fee;

  const breakdown = document.getElementById("tierBreakdown");
  if (breakdown) {
    breakdown.innerHTML = `
      <span>Selected Tickets (${selectedSeats.length} Seat${selectedSeats.length === 1 ? "" : "s"})</span>
      <strong>Rs. ${subtotal}</strong>
    `;
  }
  if (document.getElementById("summaryFee")) document.getElementById("summaryFee").textContent = fee;
  if (document.getElementById("summaryTotal")) document.getElementById("summaryTotal").textContent = total;
  if (document.getElementById("btnPayAmount")) document.getElementById("btnPayAmount").textContent = total;
}

if (qtySelect) qtySelect.addEventListener("change", updateCheckoutSummary);


// 7. Payment Tabs & Input Formatting
const payTabs = document.querySelectorAll(".pay-tab");
payTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    payTabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    activePayMethod = tab.dataset.method;

    document.getElementById("payPanelUPI").classList.toggle("hidden", activePayMethod !== "UPI");
    document.getElementById("payPanelCard").classList.toggle("hidden", activePayMethod !== "Card");
    document.getElementById("payPanelNetBanking").classList.toggle("hidden", activePayMethod !== "NetBanking");
  });
});

const cardNumberInput = document.getElementById("cardNumber");
if (cardNumberInput) {
  cardNumberInput.addEventListener("input", (e) => {
    let val = e.target.value.replace(/\D/g, "").substring(0, 16);
    e.target.value = val.replace(/(.{4})/g, "$1 ").trim();
  });
}

const cardExpiryInput = document.getElementById("cardExpiry");
if (cardExpiryInput) {
  cardExpiryInput.addEventListener("input", (e) => {
    let val = e.target.value.replace(/\D/g, "").substring(0, 4);
    if (val.length >= 3) val = val.slice(0, 2) + "/" + val.slice(2);
    e.target.value = val;
  });
}


// 8. Validation & Confirmation Redirect
const regForm = document.getElementById("regForm");
if (regForm) {
  regForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const age = parseInt(document.getElementById("age").value, 10);
    const city = document.getElementById("city").value.trim();
    const emergencyPhone = document.getElementById("emergencyPhone").value.trim();
    const qty = getRequiredQty();
    const shirt = document.getElementById("shirtSize").value;
    const attendDay = document.getElementById("attendDay").value;
    const agreed = document.getElementById("agreeTerms").checked;
    const errorMsg = document.getElementById("errorMsg");

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^[0-9]{10}$/;

    if (name.length < 3) {
      errorMsg.textContent = "Please enter a valid full name (at least 3 characters).";
      return;
    }
    if (!emailPattern.test(email)) {
      errorMsg.textContent = "Please enter a valid email address.";
      return;
    }
    if (!phonePattern.test(phone)) {
      errorMsg.textContent = "Please enter a valid 10-digit phone number.";
      return;
    }
    if (isNaN(age) || age < 16 || age > 80) {
      errorMsg.textContent = "Attendee age must be between 16 and 80.";
      return;
    }
    if (city.length < 2) {
      errorMsg.textContent = "Please enter your city or district.";
      return;
    }
    if (!phonePattern.test(emergencyPhone) || emergencyPhone === phone) {
      errorMsg.textContent = "Please enter a valid 10-digit emergency contact different from your phone.";
      return;
    }
    if (!attendDay || !shirt) {
      errorMsg.textContent = "Please select your festival day and complimentary T-shirt size.";
      return;
    }
    if (selectedSeats.length !== qty) {
      errorMsg.textContent = `Please select ${qty} seat${qty > 1 ? "s" : ""} on the arena seat map.`;
      return;
    }

    if (activePayMethod === "UPI") {
      const upi = document.getElementById("upiId").value.trim();
      if (!upi.includes("@") || upi.length < 5) {
        errorMsg.textContent = "Please enter a valid UPI ID (example: name@okicici).";
        return;
      }
    } else if (activePayMethod === "Card") {
      const cName = document.getElementById("cardName").value.trim();
      const cNum = document.getElementById("cardNumber").value.replace(/\s/g, "");
      const cExp = document.getElementById("cardExpiry").value.trim();
      const cCvv = document.getElementById("cardCvv").value.trim();
      if (cName.length < 3 || cNum.length !== 16 || cExp.length !== 5 || cCvv.length !== 3) {
        errorMsg.textContent = "Please enter complete 16-digit card details, expiry (MM/YY), and 3-digit CVV.";
        return;
      }
    } else if (activePayMethod === "NetBanking") {
      const bank = document.getElementById("bankSelect").value;
      if (!bank) {
        errorMsg.textContent = "Please select your bank for Net Banking.";
        return;
      }
    }

    if (!agreed) {
      errorMsg.textContent = "Please agree to the festival entry guidelines before paying.";
      return;
    }

    errorMsg.textContent = "";
    const submitBtn = document.getElementById("paySubmitBtn");
    submitBtn.textContent = "Processing Payment...";
    submitBtn.disabled = true;

    const totalPaid = document.getElementById("summaryTotal").textContent;
    const uniqueTiers = [...new Set(selectedSeats.map((s) => s.tier))].join(" + ");

    setTimeout(() => {
      localStorage.setItem(
        "musicBlastUser",
        JSON.stringify({
          name,
          email,
          phone,
          age,
          city,
          emergencyPhone,
          pass: uniqueTiers,
          qty,
          seats: selectedSeats.map((s) => s.id).join(", "),
          shirt,
          attendDay,
          payMethod: activePayMethod,
          totalPaid
        })
      );
      window.location.href = "confirm.html";
    }, 900);
  });
}
