// 1. Smooth Intro Morph -> Dock to Top Navbar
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


// 3. Subtle Interactive Particle & Orb Canvas Background (As Before)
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


// 4. Countdown Timer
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


// 5. Expanded Form Validation & Redirect to Confirmation Page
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
    const pass = document.getElementById("passType").value;
    const qty = document.getElementById("ticketQty").value;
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
    if (!pass || !qty || !shirt || !attendDay) {
      errorMsg.textContent = "Please select your pass tier, quantity, T-shirt size, and entry schedule.";
      return;
    }
    if (!agreed) {
      errorMsg.textContent = "Please agree to the festival entry guidelines before booking.";
      return;
    }

    errorMsg.textContent = "";
    localStorage.setItem(
      "musicBlastUser",
      JSON.stringify({ name, email, phone, age, city, emergencyPhone, pass, qty, shirt, attendDay })
    );
    window.location.href = "confirm.html";
  });
}
