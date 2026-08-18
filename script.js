const wishes = [
  {
    title: "A year full of light",
    text: "May your 20th year be filled with gentle days, beautiful memories, and people who make you feel at home wherever you are.",
    from: "— with love, an Aungdan ♡"
  },
  {
    title: "Keep chasing the stars",
    text: "I hope you never stop dreaming. May every goal you reach become the beginning of an even brighter adventure.",
    from: "— from someone cheering for you ✦"
  },
  {
    title: "More reasons to smile",
    text: "May you have countless little moments that make you smile without even realizing it. You deserve so many happy days.",
    from: "— a birthday wish for Chihen"
  },
  {
    title: "A safe place",
    text: "Wherever life takes you, I hope you always find people, places, and moments where you can simply be yourself.",
    from: "— from an Aungdan 💙"
  },
  {
    title: "For every tired day",
    text: "When things get difficult, I hope you remember how far you've already come. Rest when you need to, then keep going at your own pace.",
    from: "— someone proud of you"
  },
  {
    title: "Beautiful memories",
    text: "May your 20s become a collection of stories you'll look back on with the biggest smile. Here's to new beginnings.",
    from: "— your little star in the sky"
  },
  {
    title: "A little courage",
    text: "I wish you courage for every unfamiliar road and confidence in every decision your heart tells you to make.",
    from: "— with lots of love ♡"
  },
  {
    title: "Dreams coming true",
    text: "May the dreams you've kept quietly in your heart find their way to you, one beautiful step at a time.",
    from: "— wishing upon this star ✨"
  },
  {
    title: "Good health, good days",
    text: "More than anything, I wish you peaceful days, good health, enough rest, and plenty of reasons to laugh.",
    from: "— a wish made just for you"
  },
  {
    title: "Never alone",
    text: "Even on days when the world feels huge, I hope you remember that there are people rooting for you from every corner of the world.",
    from: "— from your global Aungdans 🌎"
  },
  {
    title: "A soft heart",
    text: "May you keep the kindness that makes you who you are, while also learning to give yourself the same kindness you give to others.",
    from: "— with warmth"
  },
  {
    title: "New adventures",
    text: "Here's to places you've never seen, songs you've never heard, people you've never met, and memories you haven't made yet.",
    from: "— cheers to your 20s!"
  },
  {
    title: "Your own constellation",
    text: "You don't have to shine like anyone else. I hope you keep growing in your own way, at your own pace, in your own light.",
    from: "— one star among many"
  },
  {
    title: "A year to remember",
    text: "May this birthday mark the beginning of a chapter you'll always treasure. May there be more laughter than worries.",
    from: "— happy birthday, Chihen ♡"
  },
  {
    title: "For your dreams",
    text: "Whenever a dream feels far away, I hope you find one more reason to take another step toward it.",
    from: "— believing in you"
  },
  {
    title: "Little victories",
    text: "I wish you the ability to celebrate every small victory, because every tiny step is still a step forward.",
    from: "— a tiny wish with a big heart"
  },
  {
    title: "People who stay",
    text: "May you always be surrounded by people who celebrate your wins, comfort you on hard days, and stay for the ordinary moments too.",
    from: "— with love from afar"
  },
  {
    title: "A sky without limits",
    text: "May you look up at the sky and remember that there is always more ahead: more dreams, more chances, and more beautiful beginnings.",
    from: "— wishing you the world ✦"
  },
  {
    title: "Thank you",
    text: "Thank you for giving people moments to smile about. I hope some of the happiness you've shared finds its way back to you.",
    from: "— an Aungdan, always"
  },
  {
    title: "The brightest wish",
    text: "My biggest wish is simple: be happy. Truly, genuinely, peacefully happy. May your 20th year be kind to you.",
    from: "— Happy 20th Birthday, Chihen! 🐰✨"
  }
];

const opening = document.getElementById("opening");
const sky = document.getElementById("sky");
const ending = document.getElementById("ending");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const noMessage = document.getElementById("noMessage");
const starField = document.getElementById("starField");
const modal = document.getElementById("wishModal");
const closeWish = document.getElementById("closeWish");
const wishTitle = document.getElementById("wishTitle");
const wishText = document.getElementById("wishText");
const wishFrom = document.getElementById("wishFrom");
const wishNumber = document.getElementById("wishNumber");
const nextWish = document.getElementById("nextWish");
const openedCount = document.getElementById("openedCount");
const progressFill = document.getElementById("progressFill");
const endingBtn = document.getElementById("endingBtn");
const backToSky = document.getElementById("backToSky");

let opened = new Set();
let currentWish = 0;

const noMessages = [
  "The stars are waiting... 🥺",
  "Just one little yes? ✨",
  "But I prepared the prettiest sky... 🌙",
  "The bunny is looking at you. 🐰",
  "Okay okay... last chance? 💜"
];

let noClicks = 0;

noBtn.addEventListener("click", () => {
  noMessage.textContent = noMessages[noClicks % noMessages.length];
  noClicks++;
  noBtn.animate(
    [
      { transform: "translateX(0)" },
      { transform: "translateX(-6px)" },
      { transform: "translateX(6px)" },
      { transform: "translateX(0)" }
    ],
    { duration: 280 }
  );
});

yesBtn.addEventListener("click", () => {
  opening.classList.add("hidden");
  sky.classList.remove("hidden");
  createStars();
  startSkyCanvas();
});

function createStars() {
  const positions = [
    [8, 23], [19, 36], [31, 19], [43, 31], [55, 18],
    [68, 29], [81, 20], [91, 38], [12, 51], [25, 65],
    [38, 49], [50, 61], [63, 48], [75, 66], [88, 54],
    [7, 79], [22, 86], [41, 77], [61, 84], [82, 80]
  ];

  wishes.forEach((wish, index) => {
    const star = document.createElement("button");
    star.className = "star";
    star.dataset.index = index;
    star.setAttribute("aria-label", `Open wish ${index + 1}`);

    const [left, top] = positions[index];
    star.style.left = `${left}%`;
    star.style.top = `${top}%`;
    star.style.setProperty("--size", `${10 + (index % 4) * 3}px`);
    star.style.setProperty("--duration", `${2.1 + (index % 5) * .35}s`);
    star.style.setProperty("--delay", `${-(index % 6) * .4}s`);

    star.addEventListener("click", () => openWish(index));
    starField.appendChild(star);
  });
}

function openWish(index) {
  currentWish = index;
  opened.add(index);

  const star = starField.querySelector(`[data-index="${index}"]`);
  if (star) star.classList.add("discovered");

  const wish = wishes[index];
  wishNumber.textContent = `WISH ${String(index + 1).padStart(2, "0")} OF 20`;
  wishTitle.textContent = wish.title;
  wishText.textContent = wish.text;
  wishFrom.textContent = wish.from;

  updateProgress();
  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.classList.add("hidden");
  document.body.style.overflow = "";
}

closeWish.addEventListener("click", closeModal);
document.querySelector(".modal-backdrop").addEventListener("click", closeModal);

nextWish.addEventListener("click", () => {
  const next = (currentWish + 1) % wishes.length;
  openWish(next);
});

function updateProgress() {
  const count = opened.size;
  openedCount.textContent = count;
  progressFill.style.width = `${count * 5}%`;

  if (count === wishes.length) {
    endingBtn.classList.remove("hidden");
  }
}

endingBtn.addEventListener("click", () => {
  sky.classList.add("hidden");
  ending.classList.remove("hidden");
});

backToSky.addEventListener("click", () => {
  ending.classList.add("hidden");
  sky.classList.remove("hidden");
});

/* Tiny animated background starfield using canvas — no image needed. */
function startSkyCanvas() {
  const canvas = document.getElementById("skyCanvas");
  const ctx = canvas.getContext("2d");
  let particles = [];
  let width, height;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    particles = Array.from({ length: Math.min(170, Math.floor(width * height / 8500)) }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.1 + .25,
      a: Math.random() * .55 + .15,
      speed: Math.random() * .003 + .001
    }));
  }

  function draw(t) {
    ctx.clearRect(0, 0, width, height);

    particles.forEach(p => {
      const alpha = p.a + Math.sin(t * p.speed) * .12;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(220,215,255,${Math.max(.05, alpha)})`;
      ctx.fill();
    });

    requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener("resize", resize);
  requestAnimationFrame(draw);
}

/* Music player */
const bgMusic = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");
let musicPlaying = false;

musicBtn.addEventListener("click", () => {
  if (musicPlaying) {
    bgMusic.pause();
    musicBtn.textContent = "♫";
    musicPlaying = false;
  } else {
    bgMusic.play();
    musicBtn.textContent = "♪";
    musicPlaying = true;
  }
});
