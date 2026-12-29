// OUR LITTLE UNIVERSE — RAWAN ❤️
const SECRET_PASSWORD = "30/9/2006";
const relationshipStartDate = "2024-11-20";

const loveMessage = `إنتِ مش بس حبيبتي، ده إنتِ كل حاجة في حياتي.

إنتِ أول حد بحب أحكيله كل حاجة، وبفرح أوي لما ألاقيكي باعتالي رسالة، وبتشاركيني كل حاجة في يومك.

وجودك مريح أوي، وعمري ما حسيت في يوم إني متضايق منك. ودمك عسل، وعندك قبول، وكل الناس بتحبك.

ولو الزمن رجع بيا عشان أختار، هختارك ألف مرة. عمري في يوم ما هندم على معرفتك، وعايزك تعرفي إنك أغلى حد في حياتي، ومعنديش استعداد أخسرك في يوم من الأيام.

أنا آسف لو دايقتك أو زعلتك، وهتفضلي إنتِ حبي الأول والأخير.

طول ما إنتِ موجودة، مش فارق معايا مين يقعد ومين يمشي. ولو لفيت الدنيا كلها، عمري ما هلاقي حد زيك.

ويا رب أشوفك أشطر وأحسن دكتورة في الدنيا دي كلها.`;

const $ = (id) => document.getElementById(id);

// Stars
const starsContainer = $("stars");

for (let i = 0; i < 145; i++) {
  const star = document.createElement("span");
  star.className = "star";
  star.textContent = Math.random() > 0.5 ? "✦" : "·";
  star.style.left = `${Math.random() * 100}%`;
  star.style.top = `${Math.random() * 100}%`;
  star.style.fontSize = `${Math.random() * 7 + 3}px`;
  star.style.animationDelay = `${Math.random() * 4}s`;
  starsContainer.appendChild(star);
}

// Floating hearts
function createHeart() {
  const layer = $("floatingHearts");
  if (layer.childElementCount > 18) return;

  const heart = document.createElement("span");
  heart.className = "heart-particle";
  heart.textContent = ["❤️", "💗", "💕", "💖"][Math.floor(Math.random() * 4)];
  heart.style.left = `${Math.random() * 100}vw`;
  heart.style.fontSize = `${14 + Math.random() * 20}px`;
  heart.style.animationDuration = `${6 + Math.random() * 5}s`;

  layer.appendChild(heart);
  setTimeout(() => heart.remove(), 11000);
}

setInterval(createHeart, 1050);

// Password
function unlockUniverse() {
  const value = $("password").value.trim();

  if (value === SECRET_PASSWORD) {
    $("error").textContent = "";
    $("loginScreen").classList.add("hidden");
    $("welcomeScreen").classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    $("error").textContent = "الباسورد مش صحيح، جربي تاني يا رورا 💗";
    $("password").classList.add("shake");
    setTimeout(() => $("password").classList.remove("shake"), 450);
  }
}

$("unlockBtn").addEventListener("click", unlockUniverse);

$("password").addEventListener("keydown", (event) => {
  if (event.key === "Enter") unlockUniverse();
});

// Start story
$("startStory").addEventListener("click", () => {
  $("welcomeScreen").classList.add("hidden");
  $("mainPage").classList.remove("hidden");

  createGallery();
  updateDaysCounter();
  observeReveals();

  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Days counter
function updateDaysCounter() {
  const count = $("daysCount");
  const label = $("daysLabel");
  const note = $("daysNote");

  if (!relationshipStartDate) {
    count.textContent = "∞";
    label.textContent = "days of love, and counting";
    note.textContent = "هنضيف عداد الأيام أول ما نحدد تاريخ بداية الحكاية ❤️";
    return;
  }

  const start = new Date(`${relationshipStartDate}T00:00:00`);

  if (Number.isNaN(start.getTime()) || start > new Date()) {
    count.textContent = "∞";
    label.textContent = "beautiful days together";
    note.textContent = "راجعي تاريخ بداية الحكاية في script.js";
    return;
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const days = Math.floor((today - start) / 86400000) + 1;

  count.textContent = days.toLocaleString("en-US");
  label.textContent = days === 1
    ? "beautiful day together"
    : "beautiful days together";

  note.textContent = "وكل يوم معاكي يستاهل يتحفظ في القلب. ❤️";
}

// Music player
const song = $("loveSong");
const musicButton = $("musicButton");
const progress = $("songProgress");
const disc = $("musicDisc");
const timeLabel = $("currentTime");
const durationLabel = $("duration");
const hint = $("musicHint");

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";

  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60).toString().padStart(2, "0");

  return `${mins}:${secs}`;
}

musicButton.addEventListener("click", async () => {
  if (song.paused) {
    try {
      await song.play();

      musicButton.textContent = "Ⅱ";
      musicButton.setAttribute("aria-label", "Pause song");
      disc.classList.add("spinning");
      hint.textContent = "الأغنية شغالة… دي أغنيتنا إحنا 💗";

    } catch {
      hint.textContent = "مش قادر أشغل الأغنية. اتأكدي إن song.mp3 جنب ملف Rawan.html.";
    }

  } else {
    song.pause();

    musicButton.textContent = "▶";
    musicButton.setAttribute("aria-label", "Play song");
    disc.classList.remove("spinning");
  }
});

song.addEventListener("loadedmetadata", () => {
  durationLabel.textContent = formatTime(song.duration);
});

song.addEventListener("timeupdate", () => {
  timeLabel.textContent = formatTime(song.currentTime);

  if (Number.isFinite(song.duration) && song.duration > 0) {
    progress.value = (song.currentTime / song.duration) * 100;
  }
});

progress.addEventListener("input", () => {
  if (Number.isFinite(song.duration)) {
    song.currentTime = (progress.value / 100) * song.duration;
  }
});

song.addEventListener("ended", () => {
  musicButton.textContent = "▶";
  musicButton.setAttribute("aria-label", "Play song");
  disc.classList.remove("spinning");
  progress.value = 0;
});

// Gallery and viewer
const gallery = $("gallery");
const totalImages = 16;
let currentImage = 1;

function imagePath(number) {
  return `images/${number}.jpg`;
}

function createGallery() {
  if (gallery.childElementCount) return;

  for (let i = 1; i <= totalImages; i++) {
    const card = document.createElement("button");

    card.type = "button";
    card.className = "photo-card";
    card.setAttribute("aria-label", `Open memory ${i}`);

    card.innerHTML = `
      <img src="${imagePath(i)}" alt="Rawan memory ${i}" loading="lazy">
      <span class="photo-number">${i} ❤️</span>
    `;

    card.addEventListener("click", () => openImage(i));
    gallery.appendChild(card);
  }
}

const viewer = $("imageViewer");

function openImage(number) {
  currentImage = number;
  updateImage();

  viewer.classList.remove("hidden");
  document.body.classList.add("modal-open");

  $("closeViewer").focus();
}

function closeViewer() {
  viewer.classList.add("hidden");
  document.body.classList.remove("modal-open");
}

function updateImage() {
  $("viewerImage").src = imagePath(currentImage);
  $("imageCounter").textContent = `${currentImage} / ${totalImages}`;
}

function nextImage() {
  currentImage = currentImage === totalImages ? 1 : currentImage + 1;
  updateImage();
}

function previousImage() {
  currentImage = currentImage === 1 ? totalImages : currentImage - 1;
  updateImage();
}

$("nextImage").addEventListener("click", nextImage);
$("prevImage").addEventListener("click", previousImage);
$("closeViewer").addEventListener("click", closeViewer);

viewer.addEventListener("click", (event) => {
  if (event.target === viewer) closeViewer();
});

// Swipe on phone
let touchStartX = 0;

viewer.addEventListener("touchstart", (e) => {
  touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

viewer.addEventListener("touchend", (e) => {
  const delta = e.changedTouches[0].screenX - touchStartX;

  if (Math.abs(delta) > 45) {
    delta > 0 ? previousImage() : nextImage();
  }
}, { passive: true });

document.addEventListener("keydown", (event) => {
  if (!viewer.classList.contains("hidden")) {
    if (event.key === "ArrowRight") nextImage();
    if (event.key === "ArrowLeft") previousImage();
    if (event.key === "Escape") closeViewer();
  }

  if (!$("letterModal").classList.contains("hidden") && event.key === "Escape") {
    closeLetterModal();
  }
});

// Letter typing effect
const letterText = $("letterText");
let typingStarted = false;

function typeLoveLetter() {
  if (typingStarted) return;

  typingStarted = true;
  let index = 0;

  function type() {
    if (index < loveMessage.length) {
      letterText.textContent += loveMessage.charAt(index++);
      setTimeout(type, 32);
    }
  }

  type();
}

// Reveal effects
let revealObserver;

function observeReveals() {
  if (!("IntersectionObserver" in window)) {
    document.querySelectorAll(".reveal").forEach(el => {
      el.classList.add("visible");
    });

    typeLoveLetter();
    return;
  }

  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");

        if (entry.target.classList.contains("letter-section")) {
          typeLoveLetter();
        }

        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll("#mainPage .reveal").forEach(el => {
    revealObserver.observe(el);
  });
}

// Envelope modal
function closeLetterModal() {
  $("letterModal").classList.add("hidden");
  document.body.classList.remove("modal-open");
}

$("openLetter").addEventListener("click", () => {
  $("letterModal").classList.remove("hidden");
  document.body.classList.add("modal-open");
  $("closeLetter").focus();
});

$("closeLetter").addEventListener("click", closeLetterModal);

$("letterModal").addEventListener("click", (event) => {
  if (event.target === $("letterModal")) {
    closeLetterModal();
  }
});

$("readFullLetter").addEventListener("click", () => {
  closeLetterModal();

  $("loveLetter").scrollIntoView({
    behavior: "smooth",
    block: "center"
  });

  typeLoveLetter();
});

// Back to top
$("backToTop").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});