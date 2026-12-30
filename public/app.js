const photos = [
  ["/images/whatsapp-new/IMG-20261203-WA0029.jpg","أجمل الذكريات ♡"],
  ["/images/whatsapp-new/IMG-20261203-WA0032.jpg","لحظة حلوة من حكايتنا ❤️"],
  ["/images/whatsapp-new/IMG-20261203-WA0031.jpg","تفاصيل صغيرة غالية علينا."],
  ["/images/whatsapp-new/IMG-20261203-WA0066.jpg","ذكرى تستاهل تفضل معانا."],
  ["/images/whatsapp-new/IMG-20261203-WA0067.jpg","كل صورة وليها حكاية ♡"],
  ["/images/whatsapp-new/IMG-20261203-WA0075.jpg","لحظة جميلة مبتتنسيش."],
  ["/images/whatsapp-new/IMG-20261203-WA0071.jpg","من أجمل تفاصيل أيامنا."],
  ["/images/whatsapp-new/IMG-20261203-WA0079.jpg","ذكرى جديدة في حكايتنا."],
  ["/images/whatsapp-new/IMG-20261203-WA0069.jpg","أوقات حلوة تستاهل تتصور."],
  ["/images/whatsapp-new/IMG-20261203-WA0073.jpg","كل تفصيلة ليها مكانة."],
  ["/images/whatsapp-new/IMG-20261203-WA0077.jpg","صورة وراها ألف إحساس."],
  ["/images/whatsapp-new/IMG-20261203-WA0068.jpg","والحكاية لسه مكملة ♡"],
  ["/images/whatsapp-20261230/IMG-20261230-WA0012.jpg","ذكرى جديدة ❤️"],
  ["/images/whatsapp-20261230/IMG-20261230-WA0013.jpg","تفصيلة حلوة ♡"],
  ["/images/whatsapp-20261230/IMG-20261230-WA0014.jpg","لحظة من حكايتنا."],
  ["/images/whatsapp-20261230/IMG-20261230-WA0015.jpg","والذكريات مكملة ❤️"]
];

const videos = [
  ["/videos/whatsapp-new/VID-20261203-WA0035.mp4","ذكرى جميلة ♡"],
  ["/videos/whatsapp-new/VID-20261203-WA0082.mp4","لحظة من حكايتنا ❤️"],
  ["/videos/whatsapp-new/VID-20261203-WA0081.mp4","فيديو من ذكرياتنا."],
  ["/videos/whatsapp-20261230/VID-20261230-WA0016.mp4","لحظة جديدة من حكايتنا ♡"],
  ["/videos/whatsapp-20261230/VID-20261230-WA0017.mp4","ذكرى تستاهل تتعاد ❤️"]
];

const quotes = [
  "مش كل الكلام يقدر يوصف مكانة بعض الناس في القلب.",
  "أجمل صدفة هي اللي بتغيّر شكل الأيام للأحسن.",
  "في تفاصيل صغيرة بتفضل عايشة جوانا مهما الوقت عدى.",
  "وجودك في الحكاية بيخلّي لكل فصل معنى.",
  "بعض الذكريات مبتكبرش، بتفضل جديدة في القلب.",
  "مش محتاجين ألف حكاية، كفاية حكاية واحدة صادقة.",
  "كل لحظة جميلة تستحق إنها تتسجل.",
  "في ناس حضورهم راحة، وكلامهم طمأنينة.",
  "أجمل ما في الأيام هو أثرها الحلو.",
  "الحكايات الحلوة مبتخلصش عند آخر صفحة."
];

const songs = [
  ["عمرو دياب","تملي معاك"],
  ["عمرو دياب","نور العين"],
  ["عمرو دياب","قمرين"],
  ["عمرو دياب","أماكن السهر"],
  ["عمرو دياب","يتعلموا"],
  ["عمرو دياب","شكراً من هنا لبكرة"],
  ["رامي صبري","يمكن خير"],
  ["رامي صبري","بحكي عليكي"],
  ["رامي صبري","حياتي مش تمام"],
  ["رامي صبري","غالي"],
  ["رامي صبري","أنتي جنان"],
  ["رامي صبري","كلمة"]
];

function makePhoto(url, caption, index = 0) {
  const card = document.createElement("article");
  card.className = "photo-card envelope-card";

  const envelope = document.createElement("div");
  envelope.className = "love-envelope";

  const img = document.createElement("img");
  img.src = url;
  img.alt = caption;
  img.loading = "lazy";

  const heart = document.createElement("span");
  heart.className = "envelope-heart";
  heart.textContent = "♥";

  const p = document.createElement("p");
  p.textContent = caption;

  envelope.append(img, heart);
  card.append(envelope, p);

  return card;
}

function renderMusic() {
  const box = document.getElementById("tracks");
  const audio = document.getElementById("player");

  box.innerHTML = "";
  audio.pause();

  const title = document.createElement("h3");
  title.className = "now-playing";
  title.id = "nowPlaying";
  title.textContent = "اختار أول مقطع وابدأ الحكاية ♡";

  const playlist = document.createElement("div");
  playlist.className = "remix-playlist";

  box.append(title, playlist);

  let current = 0;
  let playing = false;

  // كل مقطع 30 ثانية. يمكن ضبط بداية المقطع لاحقاً بالثواني.
  const clipStarts = Array(songs.length).fill(0);

  function playTrack(index) {
    if (index >= songs.length) {
      current = 0;
      playing = false;
      title.textContent = "انتهى الريمكس ❤️";
      audio.pause();
      return;
    }

    current = index;
    const [artist, name] = songs[current];
    const number = String(current + 1).padStart(2, "0");

    title.textContent = "♫ " + name + " — " + artist;
    audio.src = "/audio/" + number + ".mp3";
    audio.load();

    audio.onloadedmetadata = () => {
      audio.currentTime = clipStarts[current];
      audio.play().then(() => {
        playing = true;
        updateButtons();
      }).catch(() => {
        title.textContent = "اضغط تشغيل لبدء المقطع ♡";
      });
    };

    updateButtons();
  }

  function updateButtons() {
    [...playlist.children].forEach((button, i) => {
      button.classList.toggle("active-track", i === current);
      button.textContent =
        (i === current && playing ? "▶ " : "♫ ") +
        songs[i][1] + " — " + songs[i][0];
    });
  }

  songs.forEach(([artist, name], index) => {
    const button = document.createElement("button");
    button.className = "remix-track";
    button.textContent = "♫ " + name + " — " + artist;

    button.addEventListener("click", () => {
      playTrack(index);
    });

    playlist.append(button);
  });

  audio.ontimeupdate = () => {
    if (playing && audio.currentTime >= clipStarts[current] + 30) {
      playTrack(current + 1);
    }
  };

  audio.onended = () => {
    if (playing) playTrack(current + 1);
  };

  audio.onplay = () => {
    playing = true;
    updateButtons();
  };

  audio.onpause = () => {
    playing = false;
    updateButtons();
  };
}



function initLoveEffects() {
  const layer = document.createElement("div");
  layer.className = "floating-love";
  layer.setAttribute("aria-hidden", "true");

  for (let i = 0; i < 22; i++) {
    const item = document.createElement("span");
    item.textContent = i % 4 === 0 ? "بحبك" : "♥";
    item.style.left = (Math.random() * 100) + "%";
    item.style.animationDelay = (Math.random() * 18) + "s";
    item.style.animationDuration = (12 + Math.random() * 12) + "s";
    item.style.fontSize = (14 + Math.random() * 17) + "px";
    layer.append(item);
  }

  document.body.prepend(layer);

  const startDate = new Date("2026-11-05T00:00:00+02:00").getTime();

  function updateLoveCounter() {
    const elapsed = Math.max(0, Date.now() - startDate);
    const totalSeconds = Math.floor(elapsed / 1000);

    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    document.getElementById("love-days").textContent = days;
    document.getElementById("love-hours").textContent = String(hours).padStart(2, "0");
    document.getElementById("love-minutes").textContent = String(minutes).padStart(2, "0");
    document.getElementById("love-seconds").textContent = String(seconds).padStart(2, "0");
  }

  updateLoveCounter();
  setInterval(updateLoveCounter, 1000);
}

async function load() {
  let data = { items: [] };

  try {
    const response = await fetch("/api/content");
    if (response.ok) data = await response.json();
  } catch (error) {
    console.log("عرض المحتوى الافتراضي");
  }

  if (!Array.isArray(data.items)) data.items = [];

  if (data.welcome) {
    document.getElementById("welcome").textContent = data.welcome;
  }

  const gallery = document.getElementById("galleryGrid");
  gallery.innerHTML = "";

  data.items.filter(x => x.type === "photo" && x.url).forEach((x, i) => {
    gallery.append(makePhoto(x.url, x.caption || "ذكرى جميلة", i));
  });

  photos.forEach((photo, i) => {
    gallery.append(makePhoto(photo[0], photo[1], i));
  });

  const videoGrid = document.getElementById("videoGrid");
  if (videoGrid) {
    videoGrid.innerHTML = "";
    videos.forEach(([url, caption]) => {
      const card = document.createElement("article");
      card.className = "video-card";
      const video = document.createElement("video");
      video.src = url;
      video.controls = true;
      video.playsInline = true;
      video.preload = "metadata";
      const title = document.createElement("p");
      title.textContent = caption;
      card.append(video, title);
      videoGrid.append(card);
    });
  }

  const quoteBox = document.getElementById("quotes");
  quoteBox.innerHTML = "";

  const savedQuotes = data.items.filter(x => x.type === "quote");
  const allQuotes = savedQuotes.length
    ? savedQuotes.map(x => x.caption)
    : quotes;

  allQuotes.forEach(quote => {
    const card = document.createElement("article");
    card.className = "quote";
    card.textContent = quote;
    quoteBox.append(card);
  });

  renderMusic();
}

initLoveEffects();
load();

// زر تشغيل أغنية ROKA في نهاية الصفحة
document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("finalSongButton");
  const audio = document.getElementById("finalSongAudio");
  if (!button || !audio) return;

  button.addEventListener("click", async () => {
    try {
      if (audio.paused) {
        await audio.play();
        button.textContent = "إيقاف الأغنية ♡";
      } else {
        audio.pause();
        button.textContent = "ابدأ الحكاية ♡";
      }
    } catch (error) {
      button.textContent = "ملف الأغنية لسه مش موجود ♡";
    }
  });

  audio.addEventListener("ended", () => {
    button.textContent = "ابدأ الحكاية ♡";
  });
});


document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("startStoryButton");
  const audio = document.getElementById("storyAudio");

  if (!button || !audio) return;

  button.addEventListener("click", async () => {
    try {
      if (audio.paused) {
        await audio.play();
        button.textContent = "إيقاف الأغنية ♡";
      } else {
        audio.pause();
        button.textContent = "ابدأ الحكاية ♡";
      }
    } catch (error) {
      button.textContent = "تعذر تشغيل الأغنية ♡";
    }
  });

  audio.addEventListener("ended", () => {
    button.textContent = "ابدأ الحكاية ♡";
  });
});


// ROKA birthday and heart interactions
document.addEventListener("DOMContentLoaded", () => {
  const get = id => document.getElementById(id);

  // زر الانتقال لعيد الميلاد
  get("birthdayShortcut")?.addEventListener("click", () => {
    get("birthday")?.scrollIntoView({ behavior: "smooth" });
  });

  // عداد عيد الميلاد: 29 مارس من كل سنة
  function updateBirthday() {
    const now = new Date();
    const isBirthday = now.getMonth() === 2 && now.getDate() === 29;
    const countdown = get("birthdayCountdown");
    const surprise = get("birthdaySurprise");

    if (isBirthday) {
      countdown.hidden = true;
      surprise.hidden = false;
      return;
    }

    countdown.hidden = false;
    surprise.hidden = true;

    let target = new Date(now.getFullYear(), 2, 29, 0, 0, 0);
    if (now > target) {
      target = new Date(now.getFullYear() + 1, 2, 29, 0, 0, 0);
    }

    const remaining = Math.max(0, target.getTime() - now.getTime());
    const totalSeconds = Math.floor(remaining / 1000);

    get("birthdayDays").textContent = Math.floor(totalSeconds / 86400);
    get("birthdayHours").textContent = String(Math.floor((totalSeconds % 86400) / 3600)).padStart(2, "0");
    get("birthdayMinutes").textContent = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
    get("birthdaySeconds").textContent = String(totalSeconds % 60).padStart(2, "0");
  }


  // ROKA YEAR-END PHOTO INTRO
  const apologyPopup = get("welcomeApology");
  const introImage = get("yearIntroImage");
  const introCaption = get("yearIntroCaption");
  const introFinal = get("yearIntroFinal");
  const closeIntro = get("closeApology");
  const introStorageKey = "roka-year-end-start";
  const introDuration = 4 * 24 * 60 * 60 * 1000;
  let introTimer = null;

  function getYearIntroStart() {
    try {
      let start = Number(localStorage.getItem(introStorageKey));
      if (!start || !Number.isFinite(start)) {
        start = Date.now();
        localStorage.setItem(introStorageKey, String(start));
      }
      return start;
    } catch (error) {
      return Date.now();
    }
  }

  const introStart = getYearIntroStart();
  const introActive = Date.now() - introStart < introDuration;

  if (apologyPopup) {
    if (!introActive || !Array.isArray(photos) || photos.length === 0) {
      apologyPopup.hidden = true;
    } else {
      let photoIndex = 0;

      function showIntroPhoto() {
        const photo = photos[photoIndex];
        introImage.src = photo[0];
        introImage.alt = photo[1] || "ذكرى جميلة";
        introCaption.textContent = photo[1] || "";
        introImage.classList.remove("year-photo-show");
        void introImage.offsetWidth;
        introImage.classList.add("year-photo-show");
      }

      function showIntroFinal() {
        introImage.hidden = true;
        introCaption.hidden = true;
        introFinal.hidden = false;
        introFinal.classList.add("year-final-show");
      }

      showIntroPhoto();

      function nextIntroPhoto() {
        photoIndex++;
        if (photoIndex >= photos.length) {
          showIntroFinal();
          return;
        }
        showIntroPhoto();
        introTimer = setTimeout(nextIntroPhoto, 2200);
      }

      introTimer = setTimeout(nextIntroPhoto, 2200);
    }

    closeIntro?.addEventListener("click", () => {
      if (introTimer) clearTimeout(introTimer);
      apologyPopup.hidden = true;
    });
  }

  updateBirthday();
  setInterval(updateBirthday, 1000);

  // صندوق القلب
  const heartButton = get("heartBoxButton");
  const loveLanguages = get("multilingualLove");

  heartButton?.addEventListener("click", () => {
    loveLanguages.hidden = !loveLanguages.hidden;
    heartButton.classList.remove("heart-pop");
    void heartButton.offsetWidth;
    heartButton.classList.add("heart-pop");
    heartButton.querySelector("span:last-child").textContent =
      loveLanguages.hidden ? "افتحي صندوق الحب" : "اقفلي صندوق الحب ♡";
  });

  // رسائل عشوائية لطيفة
  const messages = [
    "لو زعلتك من غير قصد، حقك عليا. يهمني إنك تكوني مبسوطة ❤️",
    "مش لازم كل حاجة تبقى مثالية، المهم نسمع بعض ونفهم بعض 💗",
    "انتي ليكي مكانة جميلة، وزعلك مش حاجة أحب أعديها من غير ما أسمعك.",
    "أنا آسف لو ضايقتك، ويهمني أصلح اللي حصل بالأفعال مش بالكلام بس 🌷",
    "خدي وقتك لو محتاجة تهدي، وأنا مستعد أسمعك لما تحبي تتكلمي.",
    "ابتسامتك غالية، وبتمنى دايمًا أشوفك مرتاحة وسعيدة ❤️",
    "حتى لو اختلفنا، الاحترام والاهتمام بيكي يفضلوا موجودين.",
    "مفيش رسالة تقدر توصف قد إيه انتي غالية 💞",
    "لو في حاجة مضايقاكي مني قوليلي، خلينا نفهم بعض بهدوء.",
    "بحب تفاصيلك الحلوة، وبتمنى أكون سبب في أيام أحلى ليكي 🌸",
    "حقك تزعلي وحقك تعبري عن اللي جواكي، وأنا هسمعك.",
    "انتي حكاية جميلة، وكل يوم فيها يستاهل ذكرى حلوة 💗"
  ];

  let lastMessage = -1;
  get("sorryButton")?.addEventListener("click", () => {
    let next;
    do {
      next = Math.floor(Math.random() * messages.length);
    } while (messages.length > 1 && next === lastMessage);

    lastMessage = next;
    const box = get("sorryMessage");
    box.innerHTML = "";
    const paragraph = document.createElement("p");
    paragraph.textContent = messages[next];
    box.append(paragraph);
    box.hidden = false;
  });
});
