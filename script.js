const CONFIG = {
  unlockPassword: "0815",
  birthday: "2026-08-15T00:00:00+08:00",
  metAt: "2025-10-01T00:00:00+08:00",
  loveAt: "2025-10-25T17:10:00+08:00",
  photos: [
    ["./assets/photos-mobile/photo01.jpg?v=2", "这张光很好，也刚好把你拍得很安静。"],
    ["./assets/photos-mobile/photo02.jpg?v=2", "像一次普通合照，但我每次翻到都会停一下。"],
    ["./assets/photos-mobile/photo03.jpg?v=2", "牵手这件小事，后来变成我很喜欢的习惯。"],
    ["./assets/photos-mobile/photo05.jpg?v=2", "我们那时候的表情，有点傻，也很真实。"],
    ["./assets/photos-mobile/photo06.jpg?v=2", "没有特别摆拍，却很像我记忆里的你。"],
    ["./assets/photos-mobile/photo11.jpg?v=2", "那天的爱心落叶，我到现在还记得。"],
    ["./assets/photos-mobile/photo12.jpg?v=2", "树、风、路，还有你，拼成了很完整的一天。"],
    ["./assets/photos-mobile/photo13.jpg?v=2", "黄昏不稀奇，和你一起看才稀奇。"],
    ["./assets/photos-mobile/photo15.jpg?v=2", "有些照片不用解释，看一眼就知道那天很好。"],
    ["./assets/photos-mobile/photo16.jpg?v=2", "画面有点糊，但开心这件事很清楚。"],
    ["./assets/photos-mobile/photo18.jpg?v=2", "这张我会记得，因为那一刻离你很近。"],
    ["./assets/photos-mobile/photo20.jpg?v=2", "靠近你的时候，很多话反而不用说了。"],
    ["./assets/photos-mobile/photo21.jpg?v=2", "光线不完美，不过这就是我们那天的样子。"],
    ["./assets/photos-mobile/photo22.jpg?v=2", "我喜欢这种自然的照片，不用证明什么。"],
    ["./assets/photos-mobile/photo23.jpg?v=2", "甜的东西很多，但你在画面里最明显。"],
    ["./assets/photos-mobile/photo24.jpg?v=2", "这段路本来普通，因为一起走过才被记住。"],
    ["./assets/photos-mobile/photo25.jpg?v=2", "烟花一下就散了，照片替我们留了一会儿。"],
    ["./assets/photos-mobile/photo26.jpg?v=2", "灯亮起来的时候，那天像被悄悄收藏了。"],
    ["./assets/photos-mobile/photo28.jpg?v=2", "这张有点调皮，很像我们平时的状态。"],
    ["./assets/photos-mobile/photo29.jpg?v=2", "你在画面里，我就会觉得这张值得留下。"],
    ["./assets/photos-mobile/photo30.jpg?v=2", "生日蛋糕旁边的你，看起来比愿望还认真。"],
    ["./assets/photos-mobile/photo32.jpg?v=2", "把平凡的一天，过成以后会想翻看的片段。"],
    ["./assets/photos-mobile/photo33.jpg?v=2", "这张有一种很踏实的亲近感。"],
    ["./assets/photos-mobile/photo34.jpg?v=2", "花束只是道具，真正想送的是我的认真。"],
    ["./assets/photos-mobile/photo35.jpg?v=2", "最后这张，留给我最舍不得忘掉的你。"]
  ],
  timeline: [
    ["2025.10.25", "17:10 正式在一起", "这个时间我会认真记住，因为它是我们关系真正开始的坐标。", "./assets/photos-mobile/photo03.jpg?v=2"],
    ["在一起后", "把普通日子过成回忆", "不一定每一天都很特别，但和你有关的片段，我都想慢慢存下来。", "./assets/photos-mobile/photo22.jpg?v=2"],
    ["08.15", "为你的生日准备惊喜", "这不是模板网页，是我想认真交给你的一份生日礼物。", "./assets/photos-mobile/photo30.jpg?v=2"],
    ["以后", "继续把故事写下去", "还有很多地方想一起去，很多照片想一起拍，很多生日想陪你过。", "./assets/photos-mobile/photo34.jpg?v=2"]
  ],
  quiz: [
    {
      tag: "情绪雷达",
      clue: "她忽然安静，不一定是不开心，也可能是在等你发现。",
      sticker: "./assets/kuromi/stickers/23-tears.png",
      q: "她突然安静下来的时候，男朋友第一步该做什么？",
      a: "先靠近，温柔问她怎么了",
      options: ["立刻讲道理", "先靠近，温柔问她怎么了", "假装没发现"],
      right: "答对了。先让她感到被接住，比急着解决问题更重要。",
      wrong: "这题要重选。她安静的时候，最需要的是被看见。",
      reward: 25
    },
    {
      tag: "偏爱认证",
      clue: "有些“随便”不是没有想法，是想看看你有没有把她放在心上。",
      sticker: "./assets/kuromi/stickers/24-heart-bubble.png",
      q: "如果她说“随便”，正确翻译是什么？",
      a: "希望你有认真想过",
      options: ["真的什么都可以", "希望你有认真想过", "让她自己决定"],
      right: "通过。所谓随便，很多时候是在等一份被放在心上的安排。",
      wrong: "再想想。答案不是省事，是认真替她想一想。",
      reward: 25
    },
    {
      tag: "小脾气处理",
      clue: "小脾气不是扣分项，是她把真实的一面交给你的时候。",
      sticker: "./assets/kuromi/stickers/07-kuromi-cry.png",
      q: "她有一点小脾气时，最不能做什么？",
      a: "冷处理，等她自己好",
      options: ["抱抱她，慢慢说", "冷处理，等她自己好", "先哄她吃点喜欢的"],
      right: "命中。小脾气不是麻烦，是她也想被好好接住。",
      wrong: "这题是反选。最不能做的是把她一个人晾在那里。",
      reward: 25
    },
    {
      tag: "长期承诺",
      clue: "惊喜是今天的光，陪伴才是以后每一年都亮着的灯。",
      sticker: "./assets/kuromi/stickers/29-kuromi-love.png",
      q: "未来的生日，最应该准备的不是惊喜，而是？",
      a: "一年一年都在场",
      options: ["更贵的礼物", "更复杂的网页", "一年一年都在场"],
      right: "满分。礼物会被打开，陪伴才会一直留在生活里。",
      wrong: "礼物当然重要，但真正珍贵的是每一年都认真出现。",
      reward: 25
    }
  ],
  memories: [
    { title: "第一条消息", text: "那时候只是普通聊天，我却会认真看你每一句回复。" },
    { title: "等你出现", text: "有一段时间，我会不自觉看手机。不是着急，只是期待你。" },
    { title: "第一次靠近", text: "真正见到你的时候，我才发现自己比想象中更紧张。" },
    { title: "关于牵手", text: "牵手不是很大的事，但从那天起，我开始记住你的手心温度。" },
    { title: "一张合照", text: "有些照片拍得不完美，可它留下了我们当时最真实的样子。" },
    { title: "小脾气", text: "你偶尔的小脾气，我也想好好接住。因为那也是你的一部分。" },
    { title: "普通一天", text: "和你在一起后，我开始觉得普通日子也可以很值得期待。" },
    { title: "聊天记录", text: "翻到以前的聊天，会想起那时候一点点靠近你的自己。" },
    { title: "你的笑", text: "你笑起来的时候，我经常会慢半拍，因为想多看一会儿。" },
    { title: "一起走路", text: "很多路本来没什么特别，和你走过以后就有了位置。" },
    { title: "你的认真", text: "我喜欢你可爱的样子，也喜欢你认真对待事情的样子。" },
    { title: "我的笨拙", text: "我可能不是最会表达的人，但我是真的在认真学着爱你。" },
    { title: "一点安心", text: "你靠近我的时候，很多乱七八糟的事情都会安静下来。" },
    { title: "以后想去", text: "还有很多地方没去，我想慢慢和你一起补上。" },
    { title: "关于生日", text: "这一天属于你，我想把它做得郑重一点，也做得像我们一点。" },
    { title: "小愿望", text: "希望你新的一岁，不用勉强自己，也能被温柔地对待。" },
    { title: "很久以后", text: "如果以后再看到这个网页，希望你会想起我们现在很认真。" },
    { title: "我想说", text: "我喜欢你，不只是今天。是很多个很小的瞬间加在一起。" },
    { title: "留给未来", text: "未来不一定每天都浪漫，但我希望每天都站在你这边。" },
    { title: "第 20 颗星", text: "你把它们都点亮的时候，也等于把我藏起来的话都看完了。" }
  ],
  wishes: [
    "愿你新的一岁，轻松一点，开心多一点。",
    "愿你想做的事慢慢有结果，不喜欢的事可以少遇到一点。",
    "愿你不用总是懂事，也有人认真把你放在心上。",
    "愿我能把说过的话，一点点变成真的行动。",
    "愿今天的你被好好庆祝，也被好好记住。"
  ],
  dreams: [
    {
      mode: "片段 01",
      title: "生日后的下一次见面",
      text: "傍晚的路灯亮起来，我们慢慢走，手里拿着你喜欢的小东西，谁都不急着回家。"
    },
    {
      mode: "片段 02",
      title: "一段只和你有关的旅行",
      text: "我们把手机调成静音，慢慢走过一条没去过的街，拍很多张以后还会想翻看的照片。"
    },
    {
      mode: "片段 03",
      title: "很久以后的生日",
      text: "那时候我们已经有很多旧照片，但我还是会认真准备新的礼物，像今天一样把你放在心上。"
    }
  ],
  letter:
    "宝宝，生日快乐。\n\n我做这个网页的时候，其实想了很久：不想只是把照片放上去，也不想写一堆听起来很漂亮但不像我的话。我更想把我们走到现在的这些小瞬间，认真放在一个地方，等你慢慢打开。\n\n和你在一起以后，我发现喜欢不是一直轰轰烈烈。更多时候，它藏在等你消息、记住你随口说的话、想把好看的东西第一时间给你看，也藏在吵闹以后仍然想牵你的手。\n\n我不敢说自己每一次都做得很好，但我会继续学。学着更懂你一点，更稳一点，也更认真地把你放进我的生活里。\n\n新的一岁，希望你少一点委屈，多一点自由；希望你想要的东西慢慢靠近你；也希望我能一直在你身边，把普通日子过得不那么普通。\n\n未来的每一个生日，我都希望陪你一起过。"
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

let sceneIndex = 0;
let photoIndex = 0;
let quizIndex = 0;
let quizScore = 0;
let entryStarted = false;
let heartCount = 0;
let touchStart = null;
let pointerStart = null;
let lastWheelAt = 0;
let lastOrbitDraw = 0;
let memoryTreeStarted = false;
let ambientAudio = null;
let musicFileReady = false;
let musicStarting = false;
let musicAutoArmed = true;
const unlockedMemories = new Set();
const visitedScenes = new Set([0]);

const scenes = $$(".scene");
const bgm = $("#bgm");

function setViewportHeight() {
  document.documentElement.style.setProperty("--vh", `${window.innerHeight * 0.01}px`);
}

function setScene(index) {
  const nextIndex = Math.max(0, Math.min(scenes.length - 1, index));
  if (nextIndex !== sceneIndex) {
    document.body.dataset.direction = nextIndex > sceneIndex ? "forward" : "back";
  }
  sceneIndex = nextIndex;
  scenes.forEach((scene, i) => scene.classList.toggle("is-active", i === sceneIndex));
  document.body.dataset.scene = scenes[sceneIndex]?.dataset.scene || String(sceneIndex);
  visitedScenes.add(sceneIndex);
  try {
    sessionStorage.setItem("birthdayVisitedScenes", JSON.stringify([...visitedScenes]));
  } catch {}
  const progress = $("#sceneProgressBar");
  if (progress) progress.style.width = `${Math.round((sceneIndex / Math.max(1, scenes.length - 1)) * 100)}%`;
  updateChapterNav();
  if (sceneIndex === scenes.length - 1) launchFireworks();
}

function nextScene() {
  setScene(sceneIndex + 1);
}

function prevScene() {
  setScene(sceneIndex - 1);
}

function initLoading() {
  const bar = $("#progressBar");
  const text = $("#loadingText");
  let value = 0;
  const timer = setInterval(() => {
    value += Math.random() * 13 + 5;
    bar.style.width = `${Math.min(value, 100)}%`;
    if (value > 45) text.textContent = "正在打开那些舍不得忘记的瞬间";
    if (value >= 100) {
      clearInterval(timer);
      setTimeout(nextScene, 520);
    }
  }, 180);
}

function startEntryFlow() {
  if (entryStarted) return;
  entryStarted = true;
  const previewScene = new URLSearchParams(window.location.search).get("scene");
  if (previewScene !== null && !Number.isNaN(Number(previewScene))) {
    $("#progressBar").style.width = "100%";
    setScene(Number(previewScene));
  } else {
    initLoading();
  }
}

function unlockSite() {
  document.body.classList.remove("is-locked");
  $("#accessGate")?.setAttribute("aria-hidden", "true");
  sessionStorage.setItem("birthdayAccessUnlocked", "yes");
  startEntryFlow();
}

function initAccessGate() {
  const gate = $("#accessGate");
  const form = $("#accessForm");
  const input = $("#accessCode");
  const hint = $("#accessHint");
  if (!gate || !form || !input) {
    startEntryFlow();
    return;
  }
  const localPreviewHost = ["localhost", "127.0.0.1"].includes(window.location.hostname);
  const previewScene = new URLSearchParams(window.location.search).get("scene");
  if (localPreviewHost && previewScene !== null) {
    unlockSite();
    return;
  }
  if (sessionStorage.getItem("birthdayAccessUnlocked") === "yes") {
    unlockSite();
    return;
  }
  setTimeout(() => input.focus({ preventScroll: true }), 360);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = input.value.trim();
    if (value === CONFIG.unlockPassword) {
      hint.textContent = "密码正确，正在打开我们的故事。";
      gate.classList.add("is-unlocking");
      requestMusicStart();
      setTimeout(unlockSite, 520);
      return;
    }
    gate.classList.remove("is-wrong");
    void gate.offsetWidth;
    gate.classList.add("is-wrong");
    input.value = "";
    input.focus({ preventScroll: true });
    hint.textContent = "密码不对，再想想她的生日。";
  });
}

function updateCountdown() {
  const target = new Date(CONFIG.birthday).getTime();
  const diff = Math.max(0, target - Date.now());
  const day = 24 * 60 * 60 * 1000;
  const hour = 60 * 60 * 1000;
  const minute = 60 * 1000;
  const values = [
    Math.floor(diff / day),
    Math.floor((diff % day) / hour),
    Math.floor((diff % hour) / minute),
    Math.floor((diff % minute) / 1000)
  ];
  $$("#countdown strong").forEach((node, index) => {
    node.textContent = String(values[index]).padStart(index === 0 ? 1 : 2, "0");
  });
}

function initTimeline() {
  $("#timeline").innerHTML = CONFIG.timeline
    .map(
      ([mark, title, text, photo], index) => `
        <div class="time-item" style="animation-delay:${index * 120}ms">
          <div class="time-dot"><img src="${photo}" alt="${title}" loading="lazy" decoding="async" /><span>${mark}</span></div>
          <div class="time-copy"><strong>${title}</strong><span>${text}</span></div>
        </div>`
    )
    .join("");
}

function renderPhoto() {
  const [src, caption] = CONFIG.photos[photoIndex];
  const img = $("#galleryImage");
  img.style.opacity = "0";
  setTimeout(() => {
    img.src = src;
    $("#galleryCaption").textContent = caption;
    img.style.opacity = "1";
    img.style.transform = "scale(1.04)";
    requestAnimationFrame(() => {
      img.style.transform = "scale(1.015)";
    });
  }, 160);
}

function changePhoto(step) {
  photoIndex = (photoIndex + step + CONFIG.photos.length) % CONFIG.photos.length;
  renderPhoto();
}

function renderQuiz() {
  const item = CONFIG.quiz[quizIndex];
  const progress = Math.round(((quizIndex + 1) / CONFIG.quiz.length) * 100);
  const score = Math.min(100, quizScore);
  const caseId = String(quizIndex + 1).padStart(2, "0");
  $("#quiz").innerHTML = `
    <div class="quiz-top">
      <div>
        <span>${item.tag}</span>
        <strong>Case ${caseId} / ${String(CONFIG.quiz.length).padStart(2, "0")}</strong>
      </div>
      <div class="quiz-score" style="--score:${score}%">
        <b>${score}</b>
        <small>心动值</small>
      </div>
    </div>
    <div class="quiz-progress" aria-hidden="true"><span style="width:${progress}%"></span></div>
    <div class="quiz-case">
      <div class="case-sticker" aria-hidden="true">
        <img src="${item.sticker}" alt="" loading="lazy" decoding="async" />
      </div>
      <div class="case-copy">
        <span>观察线索</span>
        <strong>${item.clue}</strong>
      </div>
    </div>
    <div class="question"><span>你的判断</span>${item.q}</div>
    <div class="answers">
      ${item.options
        .map((option, index) => `<button class="answer" data-answer="${option}">
          <i>${String.fromCharCode(65 + index)}</i>
          <span>${option}</span>
          <small>轻触选择</small>
        </button>`)
        .join("")}
    </div>
    <p class="quiz-note"><span>等待判断</span><strong>选对后会点亮一段心动值。</strong></p>
  `;
  $$("#quiz .answer").forEach((btn) => {
    btn.addEventListener("click", () => {
      const note = $(".quiz-note");
      const isRight = btn.dataset.answer === item.a;
      $$("#quiz .answer").forEach((answer) => {
        answer.disabled = true;
        if (answer.dataset.answer === item.a) answer.classList.add("is-correct");
      });
      if (isRight) {
        quizScore = Math.min(100, quizScore + item.reward);
        btn.classList.add("is-picked");
        note.innerHTML = `<span>判断正确</span><strong>${item.right}</strong>`;
        burst(innerWidth / 2, innerHeight / 2, "heart");
        if (quizIndex === CONFIG.quiz.length - 1) {
          setTimeout(renderQuizResult, 1120);
        } else {
          quizIndex += 1;
          setTimeout(renderQuiz, 1120);
        }
      } else {
        btn.classList.add("is-wrong");
        note.innerHTML = `<span>重新观察</span><strong>${item.wrong}</strong>`;
        burst(innerWidth / 2, innerHeight * 0.55, "soft");
        setTimeout(() => {
          $$("#quiz .answer").forEach((answer) => {
            answer.disabled = false;
            answer.classList.remove("is-correct", "is-wrong", "is-picked");
          });
          note.innerHTML = `<span>再想一次</span><strong>这次不用急，先把她的感受放前面。</strong>`;
        }, 1200);
      }
    });
  });
}

function renderQuizResult() {
  $("#quiz").innerHTML = `
    <div class="quiz-result">
      <span class="result-ring"><b>${Math.min(100, quizScore)}</b><small>%</small></span>
      <p class="kicker">Compatibility unlocked</p>
      <h3>心动默契认证完成</h3>
      <p>真正的默契不是每一道题都猜中，而是愿意把她的感受放在第一位。</p>
      <div class="quiz-summary" aria-label="默契认证结果">
        <span>会观察</span>
        <span>会哄她</span>
        <span>会在场</span>
      </div>
      <div class="quiz-actions">
        <button class="answer small" id="quizAgain"><span>再玩一次</span></button>
        <button class="answer small primary" id="quizNext"><span>继续看星图</span></button>
      </div>
    </div>
  `;
  burst(innerWidth / 2, innerHeight * 0.42, "heart");
  $("#quizAgain").addEventListener("click", () => {
    quizIndex = 0;
    quizScore = 0;
    renderQuiz();
  });
  $("#quizNext").addEventListener("click", () => setScene(4));
}

function initMemoryStars() {
  const field = $("#memoryStars");
  field.querySelectorAll(".memory-star").forEach((star) => star.remove());
  const positions = [
    [14, 25], [30, 21], [46, 23], [62, 20], [76, 27],
    [76, 40], [60, 44], [44, 40], [28, 45], [14, 42],
    [14, 58], [30, 55], [46, 59], [62, 55], [76, 61],
    [76, 74], [60, 77], [44, 73], [28, 77], [14, 72]
  ];
  const memoryPhotos = CONFIG.photos.map(([src]) => src);
  CONFIG.memories.forEach((memory, index) => {
    const star = document.createElement("button");
    star.className = "memory-star";
    const [left, top] = positions[index] || [9 + ((index * 31) % 78), 10 + ((index * 47) % 70)];
    star.style.left = `${left}%`;
    star.style.top = `${top}%`;
    star.style.animationDelay = `${(index % 7) * 0.18}s`;
    star.style.setProperty("--tilt", `${[-9, 6, -4, 8, -7][index % 5]}deg`);
    star.style.setProperty("--scale", `${0.82 + (index % 4) * 0.06}`);
    star.dataset.index = String(index);
    star.innerHTML = `
      <img src="${memoryPhotos[index % memoryPhotos.length]}" alt="" loading="lazy" decoding="async" />
      <b>${String(index + 1).padStart(2, "0")}</b>
      <span>${memory.title}</span>
    `;
    star.setAttribute("aria-label", `${memory.title}，点击查看`);
    star.addEventListener("click", () => openMemory(index, memory));
    field.appendChild(star);
  });
  updateMemoryProgress();
  requestAnimationFrame(drawConstellation);
}

function drawConstellation() {
  const canvas = $("#constellation");
  const field = $("#memoryStars");
  if (!canvas || !field) return;
  const ctx = canvas.getContext("2d");
  const box = field.getBoundingClientRect();
  const dpr = Math.min(devicePixelRatio || 1, 2);
  canvas.width = Math.floor(box.width * dpr);
  canvas.height = Math.floor(box.height * dpr);
  canvas.style.width = `${box.width}px`;
  canvas.style.height = `${box.height}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, box.width, box.height);
  const points = $$(".memory-star").map((star) => {
    const rect = star.getBoundingClientRect();
    return {
      x: rect.left - box.left + rect.width / 2,
      y: rect.top - box.top + rect.height / 2
    };
  });

  const drawRiver = (riverPoints, style, width, blur = 0) => {
    if (riverPoints.length < 2) return;
    ctx.save();
    ctx.shadowColor = typeof style === "string" ? style : "rgba(242,167,199,0.24)";
    ctx.shadowBlur = blur;
    ctx.strokeStyle = style;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(riverPoints[0].x, riverPoints[0].y);
    for (let i = 1; i < riverPoints.length - 1; i++) {
      const midX = (riverPoints[i].x + riverPoints[i + 1].x) / 2;
      const midY = (riverPoints[i].y + riverPoints[i + 1].y) / 2;
      ctx.quadraticCurveTo(riverPoints[i].x, riverPoints[i].y, midX, midY);
    }
    ctx.lineTo(riverPoints[riverPoints.length - 1].x, riverPoints[riverPoints.length - 1].y);
    ctx.stroke();
    ctx.restore();
  };

  const riverGradient = ctx.createLinearGradient(0, 0, box.width, box.height);
  riverGradient.addColorStop(0, "rgba(155,215,255,0.12)");
  riverGradient.addColorStop(0.45, "rgba(255,226,239,0.2)");
  riverGradient.addColorStop(1, "rgba(143,124,255,0.12)");
  drawRiver(points, "rgba(255,255,255,0.05)", 15, 18);
  drawRiver(points, riverGradient, 2.2, 10);

  const now = Date.now() / 1200;
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  for (let i = 0; i < 76; i++) {
    if (points.length < 2) break;
    const segment = i % (points.length - 1);
    const p0 = points[segment];
    const p1 = points[segment + 1];
    const t = (now * 0.18 + i * 0.137) % 1;
    const wave = Math.sin((t + i) * Math.PI * 2) * 9;
    const x = p0.x + (p1.x - p0.x) * t + wave * 0.18;
    const y = p0.y + (p1.y - p0.y) * t - wave * 0.12;
    const radius = 0.8 + (i % 5) * 0.28;
    ctx.fillStyle = i % 3 === 0 ? "rgba(255,224,239,0.58)" : "rgba(184,219,255,0.38)";
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  const unlocked = [...unlockedMemories].sort((a, b) => a - b).map((index) => points[index]).filter(Boolean);
  if (unlocked.length > 1) {
    drawRiver(unlocked, "rgba(255,222,239,0.82)", 5, 18);
    drawRiver(unlocked, "rgba(255,255,255,0.84)", 1.4, 6);
  }

  const pulse = (Math.sin(Date.now() / 520) + 1) / 2;
  points.forEach((point, index) => {
    const active = unlockedMemories.has(index);
    if (!active && index % 3 !== 0) return;
    const glow = ctx.createRadialGradient(point.x, point.y, 2, point.x, point.y, active ? 42 + pulse * 10 : 24);
    glow.addColorStop(0, active ? "rgba(255,240,248,0.34)" : "rgba(155,215,255,0.12)");
    glow.addColorStop(1, "rgba(242,167,199,0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(point.x, point.y, active ? 42 + pulse * 10 : 24, 0, Math.PI * 2);
    ctx.fill();
  });
}

function openMemory(index, memory) {
  if (index < CONFIG.memories.length) unlockedMemories.add(index);
  const star = $(`.memory-star[data-index="${index}"]`);
  if (star) {
    star.classList.add("is-unlocked");
    const rect = star.getBoundingClientRect();
    burst(rect.left + rect.width / 2, rect.top + rect.height / 2, "soft");
  }
  $("#modalTitle").textContent = memory.title || `第 ${index + 1} 颗星`;
  $("#modalText").textContent = memory.text || memory;
  $("#memoryModal").classList.add("is-open");
  $("#memoryModal").setAttribute("aria-hidden", "false");
  updateMemoryProgress();
  drawConstellation();
  if (unlockedMemories.size === CONFIG.memories.length) {
    setTimeout(() => {
      burst(innerWidth / 2, innerHeight * 0.42, "spark");
      burst(innerWidth / 2, innerHeight * 0.42, "heart");
    }, 160);
  }
}

function updateMemoryProgress() {
  const total = CONFIG.memories.length;
  const count = unlockedMemories.size;
  const label = $("#memoryProgress");
  const bar = $("#memoryProgressBar");
  const complete = count === total;
  if (label) label.textContent = complete ? "20 / 20 记忆轨道完成" : `${count} / ${total} 已点亮`;
  if (bar) bar.style.width = `${Math.round((count / total) * 100)}%`;
  $("#memoryStars")?.classList.toggle("is-complete", complete);
}

function closeMemory() {
  $("#memoryModal").classList.remove("is-open");
  $("#memoryModal").setAttribute("aria-hidden", "true");
}

function initGift() {
  $("#gift").addEventListener("click", () => {
    $("#gift").classList.add("is-open");
    $("#giftMessage").classList.add("is-visible");
    burst(innerWidth / 2, innerHeight * 0.45, "spark");
  });
}

function initBirthdayTree() {
  const tree = $("#memoryTree");
  if (!tree || memoryTreeStarted) return;
  memoryTreeStarted = true;
  const canvas = $("#particleTree");
  const ctx = canvas.getContext("2d");
  const particles = [];
  const snow = [];
  const treePhotos = [
    ["./assets/photos-mobile/photo02.jpg?v=2", "这一张挂在树上，像把那天的心动偷偷亮起来。"],
    ["./assets/photos-mobile/photo05.jpg?v=2", "我们靠近镜头的时候，世界也靠近了一点。"],
    ["./assets/photos-mobile/photo15.jpg?v=2", "这张照片很适合留在树枝上，慢慢发光。"],
    ["./assets/photos-mobile/photo18.jpg?v=2", "每次看到这里，都会想再抱你一下。"],
    ["./assets/photos-mobile/photo22.jpg?v=2", "自然一点的我们，反而最像永远。"],
    ["./assets/photos-mobile/photo33.jpg?v=2", "生日树上最亮的位置，也要留给你。"]
  ];
  const photoPositions = [
    { x: 0.46, y: 0.34, scale: 0.92, tilt: -7 },
    { x: 0.65, y: 0.42, scale: 0.86, tilt: 7 },
    { x: 0.32, y: 0.55, scale: 0.86, tilt: -10 },
    { x: 0.59, y: 0.58, scale: 0.9, tilt: 5 },
    { x: 0.72, y: 0.67, scale: 0.82, tilt: -6 },
    { x: 0.4, y: 0.78, scale: 0.86, tilt: 6 }
  ];
  tree.innerHTML = "";
  const items = treePhotos.map(([src, caption], index) => {
    const button = document.createElement("button");
    button.className = "tree-photo";
    button.style.setProperty("--tilt", `${photoPositions[index].tilt}deg`);
    button.innerHTML = `<img src="${src}" alt="回忆照片 ${index + 1}" loading="lazy" decoding="async" />`;
    button.addEventListener("click", () => openPhotoModal(src, caption));
    tree.appendChild(button);
    return {
      el: button,
      src,
      caption,
      ...photoPositions[index],
      drift: Math.random() * Math.PI * 2
    };
  });

  function resizeTree() {
    const box = tree.getBoundingClientRect();
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    canvas.width = Math.floor(box.width * dpr);
    canvas.height = Math.floor(box.height * dpr);
    canvas.style.width = `${box.width}px`;
    canvas.style.height = `${box.height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildParticles(box.width, box.height);
  }

  function buildParticles(width, height) {
    particles.length = 0;
    snow.length = 0;
    const treeHeight = 12;
    const treeCount = 50000;
    const spiralCount = Math.floor(treeCount * 0.7);
    const fillCount = treeCount - spiralCount;
    const loops = 9;

    function push3d(kind, x, y, z, size, alpha, color) {
      particles.push({
        kind,
        x,
        y,
        z,
        size,
        alpha,
        color,
        twinkle: Math.random() * Math.PI * 2
      });
    }

    function gaussianRandom() {
      let u = 0;
      let v = 0;
      while (u === 0) u = Math.random();
      while (v === 0) v = Math.random();
      return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
    }

    for (let i = 0; i < spiralCount; i++) {
      const u = Math.random();
      const h = Math.pow(u, 1.6);
      let radius = Math.pow(1 - h, 1.1) * 3.2;
      const branchWave = Math.max(0, Math.sin((h * 5.8 + 0.15) * Math.PI * 2));
      radius *= 1 + 0.65 * branchWave;
      const angle = u * loops * Math.PI * 2 + (Math.random() - 0.5) * 0.44;
      const r = radius * (0.85 + Math.random() * 0.23);
      const midBoost = Math.max(0.15, 1 - Math.abs(h - 0.55) * 1.5);
      const green = Math.min(255, 155 + Math.floor(90 * midBoost) + Math.floor(Math.random() * 36 - 15));
      const blue = Math.min(255, 185 + Math.floor(70 * midBoost) + Math.floor(Math.random() * 50 - 15));
      const bright = Math.random() < 0.09;
      push3d(
        "ribbon",
        Math.cos(angle) * r,
        treeHeight * h + 0.2,
        Math.sin(angle) * r,
        1.1 + Math.random() * 1.7,
        bright ? 1 : 0.76 + Math.random() * 0.22,
        bright ? [255, 250, 244] : [255, green, blue]
      );
    }

    for (let i = 0; i < fillCount; i++) {
      const h = Math.pow(Math.random(), 1.9);
      let radius = Math.pow(1 - h, 1.1) * 4.3;
      const branchWave = Math.max(0, Math.sin((h * 5.8 + 0.15) * Math.PI * 2));
      radius *= 1 + 0.65 * branchWave;
      const r = radius * Math.sqrt(Math.random());
      const angle = Math.random() * Math.PI * 2;
      push3d(
        "foliage",
        Math.cos(angle) * r + (Math.random() - 0.5) * 0.16,
        treeHeight * h + 0.2 + (Math.random() - 0.5) * 0.16,
        Math.sin(angle) * r + (Math.random() - 0.5) * 0.16,
        0.78 + Math.random() * 1.25,
        0.52 + Math.random() * 0.42,
        [255, 165 + Math.floor(Math.random() * 61), 190 + Math.floor(Math.random() * 61)]
      );
    }

    const rings = [4.6, 6, 7.4, 8.8, 10.2, 11.4];
    for (let i = 0; i < 4000; i++) {
      const ring = rings[Math.floor(Math.random() * rings.length)];
      const r = ring + gaussianRandom() * 0.3;
      const angle = Math.random() * Math.PI * 2;
      const white = Math.random() < 0.15 ? 235 + Math.floor(Math.random() * 21) : 190 + Math.floor(Math.random() * 46);
      push3d("ground", Math.cos(angle) * r, -0.25, Math.sin(angle) * r, 1, 1, [white, white, 255]);
    }

    for (let i = 0; i < 1100; i++) {
      const x = Math.random() * 36 - 18;
      const y = 3 + Math.random() * 15;
      const z = Math.random() * 36 - 18;
      const base = 215 + Math.floor(Math.random() * 41);
      push3d("star", x, y, z, 0.8 + Math.random() * 1.9, 0.35 + Math.random() * 0.45, [base, base, 255]);
    }

    let heartMade = 0;
    while (heartMade < 1000) {
      const x = Math.random() * 2.6 - 1.3;
      const y = Math.random() * 2.8 - 1.4;
      const f = Math.pow(x * x + y * y - 1, 3) - x * x * Math.pow(y, 3);
      if (f > 0) continue;
      const dist = Math.hypot(x, y);
      const factor = Math.max(0.35, 1.15 - dist * 0.5);
      push3d(
        "heart",
        x * 0.9 * 0.8,
        treeHeight + 0.05 + (y + 1) * 0.9 * 0.5,
        (Math.random() - 0.5) * 0.36,
        1,
        1,
        [
          255,
          Math.max(120, Math.min(255, Math.floor(130 * factor + 80))),
          Math.max(120, Math.min(255, Math.floor(190 * factor + 70)))
        ]
      );
      heartMade += 1;
    }

    for (let i = 0; i < 10; i++) {
      snow.push({
        x: Math.random() * width,
        y: -80 - Math.random() * 60,
        r: 4.5 + Math.random() * 6,
        speed: 0.45 + Math.random() * 0.35,
        alpha: 0.75 + Math.random() * 0.25
      });
    }
  }

  function projectPoint(p, angle, width, height) {
    const camDist = 13;
    const camHeight = 6;
    const pitch = -0.25;
    const cosA = Math.cos(angle);
    const sinA = Math.sin(angle);
    const xz = p.x * cosA - p.z * sinA;
    const zz = p.x * sinA + p.z * cosA;
    const cosP = Math.cos(pitch);
    const sinP = Math.sin(pitch);
    const yp = p.y * cosP - zz * sinP - camHeight;
    const zp = p.y * sinP + zz * cosP + camDist;
    if (zp <= 0.1) return null;
    const focal = height * 0.63 / zp;
    return {
      x: width / 2 + xz * focal,
      y: height / 2 - yp * focal,
      depth: zp,
      scale: Math.max(1, Math.floor(3.6 - zp * 0.13))
    };
  }

  function render() {
    const box = tree.getBoundingClientRect();
    const now = performance.now();
    const spin = now * 0.00028;
    const heartBreath = 0.92 + Math.sin(now * 0.0022) * 0.08;
    const heartTilt = Math.sin(now * 0.0012) * 0.05;
    ctx.clearRect(0, 0, box.width, box.height);
    const glow = ctx.createRadialGradient(box.width / 2, box.height * 0.58, 0, box.width / 2, box.height * 0.58, box.width * 0.82);
    glow.addColorStop(0, "rgba(255, 178, 214, 0.22)");
    glow.addColorStop(0.5, "rgba(255, 178, 214, 0.065)");
    glow.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, box.width, box.height);

    snow.forEach((flake) => {
      flake.y += flake.speed;
      if (flake.y > box.height + 12) {
        flake.y = -80 - Math.random() * 60;
        flake.x = Math.random() * box.width;
      }
      ctx.fillStyle = `rgba(255, 238, 248, ${flake.alpha})`;
      ctx.beginPath();
      ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
      ctx.fill();
    });

    const heartCenter = projectPoint({ x: 0, y: 12.62, z: 0 }, heartTilt, box.width, box.height);
    if (heartCenter) {
      const heartHalo = ctx.createRadialGradient(
        heartCenter.x,
        heartCenter.y,
        0,
        heartCenter.x,
        heartCenter.y,
        box.width * (0.12 + heartBreath * 0.025)
      );
      heartHalo.addColorStop(0, `rgba(255, 238, 248, ${0.34 * heartBreath})`);
      heartHalo.addColorStop(0.42, `rgba(255, 168, 214, ${0.22 * heartBreath})`);
      heartHalo.addColorStop(1, "rgba(255, 168, 214, 0)");
      ctx.fillStyle = heartHalo;
      ctx.fillRect(0, 0, box.width, box.height);
    }

    const projected = particles.map((p) => {
      const point = projectPoint(p, p.kind === "heart" ? heartTilt : spin, box.width, box.height);
      if (!point) return null;
      return {
        ...point,
        size: point.scale,
        alpha: 1,
        color: p.color,
        twinkle: p.twinkle,
        kind: p.kind
      };
    }).filter(Boolean).sort((a, b) => b.depth - a.depth);

    projected.forEach((p) => {
      if (p.x < -20 || p.x > box.width + 20 || p.y < -20 || p.y > box.height + 20) return;
      if (p.kind === "heart") {
        const twinkle = 0.72 + Math.sin(now * 0.008 + p.twinkle) * 0.28;
        const g = Math.min(255, p.color[1] + 42);
        const b = Math.min(255, p.color[2] + 28);
        ctx.fillStyle = `rgba(255, ${g}, ${b}, ${Math.min(1, 0.82 + twinkle * 0.18)})`;
        ctx.shadowBlur = 7 + heartBreath * 5;
        ctx.shadowColor = "rgba(255, 176, 218, 0.95)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (1.02 + heartBreath * 0.08), 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
        return;
      }
      ctx.fillStyle = `rgb(${p.color[0]}, ${p.color[1]}, ${p.color[2]})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.shadowBlur = 0;

    items.forEach((item, index) => {
      const float = Math.sin(now * 0.0012 + item.drift);
      const x = box.width * item.x + float * 3.5;
      const y = box.height * item.y + Math.cos(now * 0.001 + item.drift) * 4;
      const scale = item.scale + float * 0.018;
      item.el.style.left = `${x}px`;
      item.el.style.top = `${y}px`;
      item.el.style.zIndex = String(24 + index);
      item.el.style.setProperty("--photo-scale", scale.toFixed(3));
      item.el.style.setProperty("--photo-opacity", "0.98");
    });
    requestAnimationFrame(render);
  }
  resizeTree();
  window.addEventListener("resize", resizeTree);
  render();
}

function openPhotoModal(src, caption) {
  $("#photoModalImage").src = src;
  $("#photoModalCaption").textContent = caption;
  $("#photoModal").classList.add("is-open");
  $("#photoModal").setAttribute("aria-hidden", "false");
}

function initLetter() {
  const button = $("#startLetter");
  const card = $("#letterCard");
  const preview = $("#letterPreview");
  if (!button || !card) return;
  button.addEventListener("click", () => {
    button.style.display = "none";
    card.classList.add("is-open");
    if (preview) preview.setAttribute("aria-hidden", "true");
    const target = $("#typewriter");
    target.textContent = "";
    let i = 0;
    const timer = setInterval(() => {
      target.textContent += CONFIG.letter[i] || "";
      i++;
      if (i >= CONFIG.letter.length) clearInterval(timer);
    }, 32);
  });
}

function initWish() {
  const button = $("#drawWish");
  const text = $("#wishText");
  const card = $("#wishCard");
  const label = $("#wishIndex");
  if (!button || !text || !card) return;
  let index = 0;
  button.addEventListener("click", () => {
    index = (index + 1) % CONFIG.wishes.length;
    card.classList.remove("is-drawing");
    void card.offsetWidth;
    card.classList.add("is-drawing");
    text.style.opacity = "0";
    text.style.transform = "translateY(10px)";
    setTimeout(() => {
      text.textContent = CONFIG.wishes[index];
      if (label) label.textContent = `${String(index + 1).padStart(2, "0")} / ${String(CONFIG.wishes.length).padStart(2, "0")}`;
      text.style.opacity = "1";
      text.style.transform = "translateY(0)";
      burst(innerWidth / 2, innerHeight * 0.46, "soft");
    }, 180);
  });
}

function initDreamLab() {
  const title = $("#dreamTitle");
  const text = $("#dreamText");
  const mode = $("#dreamMode");
  const orb = $(".dream-orb");
  const prompts = $$(".dream-prompt");
  if (!title || !text || !mode || prompts.length === 0) return;
  prompts.forEach((button) => {
    button.addEventListener("click", () => {
      const index = Number(button.dataset.dream || 0);
      const dream = CONFIG.dreams[index] || CONFIG.dreams[0];
      prompts.forEach((item) => item.classList.toggle("is-active", item === button));
      mode.textContent = dream.mode;
      title.style.opacity = "0";
      text.style.opacity = "0";
      title.style.transform = "translateY(8px)";
      text.style.transform = "translateY(8px)";
      orb?.classList.remove("is-switching");
      void orb?.offsetWidth;
      orb?.classList.add("is-switching");
      setTimeout(() => {
        title.textContent = dream.title;
        text.textContent = dream.text;
        title.style.opacity = "1";
        text.style.opacity = "1";
        title.style.transform = "translateY(0)";
        text.style.transform = "translateY(0)";
        burst(innerWidth / 2, innerHeight * 0.45, "soft");
      }, 180);
    });
  });
}

function initPromises() {
  $$(".promise-card").forEach((card) => {
    card.setAttribute("aria-pressed", "false");
    card.addEventListener("click", () => {
      const kept = card.classList.toggle("is-kept");
      card.setAttribute("aria-pressed", String(kept));
      if (kept) {
        const rect = card.getBoundingClientRect();
        burst(rect.left + rect.width * 0.82, rect.top + rect.height * 0.28, "soft");
      }
    });
  });
}

function initCake() {
  const cake = $("#cake");
  const wish = $("#cakeWish");
  if (!cake || !wish) return;
  cake.addEventListener("click", () => {
    cake.classList.add("is-wished");
    wish.textContent = "愿望已经替宝宝收好，接下来交给我慢慢实现。";
    burst(innerWidth / 2, innerHeight * 0.42, "heart");
  });
}

function initEnvelope() {
  const envelope = $("#envelope");
  if (!envelope) return;
  envelope.addEventListener("click", () => {
    envelope.classList.toggle("is-open");
    if (envelope.classList.contains("is-open")) {
      burst(innerWidth / 2, innerHeight * 0.45, "spark");
      $("#gestureTip").textContent = "信已经打开 · 上滑继续读情书";
    }
  });
}

function initStats() {
  const now = new Date();
  const day = 24 * 60 * 60 * 1000;
  const metDays = Math.max(1, Math.floor((now - new Date(CONFIG.metAt)) / day));
  const loveDays = Math.max(1, Math.floor((now - new Date(CONFIG.loveAt)) / day));
  const hours = Math.max(1, Math.floor((now - new Date(CONFIG.loveAt)) / 3600000));
  $("#stats").innerHTML = `
    <div class="stat"><strong>${metDays}</strong><span>相识天</span></div>
    <div class="stat"><strong>${loveDays}</strong><span>恋爱天</span></div>
    <div class="stat"><strong>${hours}</strong><span>陪伴小时</span></div>
  `;
}

function createAmbientAudio() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return null;
  const context = new AudioContextClass();
  const master = context.createGain();
  master.gain.value = 0.0001;
  master.connect(context.destination);
  const melody = [392, 493.88, 523.25, 659.25, 587.33, 523.25, 493.88, 440, 392, 440, 493.88, 587.33, 523.25, 493.88, 440, 329.63];
  const roots = [130.81, 110, 146.83, 98];
  let timer = null;
  let step = 0;

  const tone = (frequency, startsAt, duration, peak, type = "sine", detune = 0) => {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = type;
    oscillator.frequency.value = frequency;
    oscillator.detune.value = detune;
    gain.gain.setValueAtTime(0.0001, startsAt);
    gain.gain.exponentialRampToValueAtTime(peak, startsAt + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.0001, startsAt + duration);
    oscillator.connect(gain);
    gain.connect(master);
    oscillator.start(startsAt);
    oscillator.stop(startsAt + duration + 0.04);
  };

  const playStep = () => {
    const now = context.currentTime + 0.02;
    const note = melody[step % melody.length];
    tone(note, now, 1.02, 0.105, "sine");
    tone(note * 2, now, 0.74, 0.018, "triangle", -5);
    if (step % 4 === 0) {
      const root = roots[Math.floor(step / 4) % roots.length];
      tone(root, now, 2.65, 0.052, "sine");
      tone(root * 1.5, now + 0.08, 2.35, 0.026, "triangle", 4);
      tone(root * 2, now + 0.14, 2.1, 0.02, "sine", -4);
    }
    step += 1;
  };

  return {
    playing: false,
    async start() {
      const resumeAttempt = context.resume();
      master.gain.cancelScheduledValues(context.currentTime);
      master.gain.exponentialRampToValueAtTime(0.92, context.currentTime + 0.35);
      playStep();
      timer = window.setInterval(playStep, 720);
      this.playing = true;
      resumeAttempt?.catch?.(() => {});
    },
    stop() {
      if (timer) window.clearInterval(timer);
      timer = null;
      master.gain.cancelScheduledValues(context.currentTime);
      master.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.3);
      this.playing = false;
    }
  };
}

function setMusicUi(playing, failed = false) {
  const button = $("#musicBtn");
  const state = $("#musicState");
  const status = $("#musicStatus");
  button?.classList.toggle("is-playing", playing);
  button?.classList.toggle("is-error", failed);
  button?.setAttribute("aria-pressed", String(playing));
  button?.setAttribute("aria-label", playing ? "暂停音乐" : "播放音乐");
  if (state) state.textContent = failed ? "!" : "♪";
  if (status) status.textContent = failed ? "音乐启动失败" : playing ? "音乐正在播放" : "音乐已暂停";
}

async function requestMusicStart() {
  if (musicStarting || ambientAudio?.playing || !bgm.paused) return true;
  musicStarting = true;
  try {
    if (musicFileReady) {
      await bgm.play();
    } else {
      ambientAudio ||= createAmbientAudio();
      if (!ambientAudio) throw new Error("Web Audio unavailable");
      await ambientAudio.start();
    }
    musicAutoArmed = false;
    setMusicUi(true);
    return true;
  } catch {
    try {
      ambientAudio ||= createAmbientAudio();
      if (!ambientAudio) throw new Error("Web Audio unavailable");
      await ambientAudio.start();
      musicAutoArmed = false;
      setMusicUi(true);
      return true;
    } catch {
      setMusicUi(false, true);
      return false;
    }
  } finally {
    musicStarting = false;
  }
}

function stopMusic() {
  ambientAudio?.stop();
  bgm.pause();
  setMusicUi(false);
}

function updateChapterNav() {
  const index = $("#chapterIndex");
  if (index) index.textContent = `${String(sceneIndex + 1).padStart(2, "0")} / ${String(scenes.length).padStart(2, "0")}`;
  $$(".chapter-link").forEach((link) => {
    const target = Number(link.dataset.targetScene);
    link.classList.toggle("is-current", target === sceneIndex);
    link.classList.toggle("is-visited", visitedScenes.has(target));
    link.setAttribute("aria-current", target === sceneIndex ? "step" : "false");
  });
}

function closeChapterSheet(restoreFocus = true) {
  const sheet = $("#chapterSheet");
  if (!sheet) return;
  sheet.classList.remove("is-open");
  sheet.setAttribute("aria-hidden", "true");
  sheet.inert = true;
  if (restoreFocus) $("#chapterIndex")?.focus({ preventScroll: true });
}

function initChapterMap() {
  const sheet = $("#chapterSheet");
  const open = $("#chapterIndex");
  const close = $("#closeChapters");
  if (!sheet || !open || !close) return;
  try {
    const saved = JSON.parse(sessionStorage.getItem("birthdayVisitedScenes") || "[]");
    if (Array.isArray(saved)) saved.forEach((item) => visitedScenes.add(Number(item)));
  } catch {}
  updateChapterNav();
  open.addEventListener("click", () => {
    updateChapterNav();
    sheet.inert = false;
    sheet.classList.add("is-open");
    sheet.setAttribute("aria-hidden", "false");
  });
  close.addEventListener("click", closeChapterSheet);
  sheet.addEventListener("click", (event) => {
    if (event.target === sheet) closeChapterSheet();
  });
  $$(".chapter-link").forEach((link) => {
    link.addEventListener("click", () => {
      setScene(Number(link.dataset.targetScene));
      closeChapterSheet(false);
    });
  });
}

function initMusic() {
  if (bgm?.dataset.src) {
    bgm.preload = "auto";
    bgm.src = bgm.dataset.src;
    bgm.volume = 0.72;
    musicFileReady = true;
    bgm.addEventListener("canplay", () => { musicFileReady = true; }, { once: true });
    bgm.addEventListener("error", () => { musicFileReady = false; }, { once: true });
    bgm.load();
  }

  $("#musicBtn").addEventListener("click", async () => {
    if (ambientAudio?.playing || !bgm.paused) stopMusic();
    else await requestMusicStart();
  });

  const unlockFromGesture = (event) => {
    if (!musicAutoArmed || document.body.classList.contains("is-locked")) return;
    if (event.target.closest?.("#musicBtn")) return;
    requestMusicStart();
  };
  window.addEventListener("pointerdown", unlockFromGesture, { capture: true, passive: true });
  window.addEventListener("touchstart", unlockFromGesture, { capture: true, passive: true });
  window.addEventListener("keydown", unlockFromGesture, { capture: true });
}

function openMusicFallback() {
  const modal = $("#musicModal");
  if (!modal) return;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
}

function initGestures() {
  window.addEventListener("touchstart", (event) => {
    const touch = event.touches[0];
    touchStart = {
      x: touch.clientX,
      y: touch.clientY,
      at: Date.now(),
      ignoreSceneSwipe: Boolean(event.target.closest?.(".letter.is-open, .modal-card, .photo-modal-card, .chapter-panel"))
    };
  }, { passive: true });

  window.addEventListener("touchend", (event) => {
    if (!touchStart) return;
    if (touchStart.ignoreSceneSwipe) {
      touchStart = null;
      return;
    }
    const touch = event.changedTouches[0];
    const dx = touch.clientX - touchStart.x;
    const dy = touch.clientY - touchStart.y;
    if (Math.abs(dx) > 54 && Math.abs(dx) > Math.abs(dy)) {
      if (sceneIndex === 2) changePhoto(dx < 0 ? 1 : -1);
      else setScene(sceneIndex + (dx < 0 ? 1 : -1));
    }
    if (Math.abs(dy) > 62 && Math.abs(dy) > Math.abs(dx)) {
      dy < 0 ? nextScene() : prevScene();
    }
    touchStart = null;
  }, { passive: true });

  let pressTimer = null;
  $("#memoryStars").addEventListener("touchstart", () => {
    pressTimer = setTimeout(() => openMemory(20, "长按也被发现了。你看，我藏起来的喜欢比星星还多。"), 720);
  }, { passive: true });
  $("#memoryStars").addEventListener("touchend", () => clearTimeout(pressTimer), { passive: true });

  window.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "touch") return;
    pointerStart = {
      x: event.clientX,
      y: event.clientY,
      ignoreSceneSwipe: Boolean(event.target.closest?.(".letter.is-open, .modal-card, .photo-modal-card, .chapter-panel"))
    };
  });

  window.addEventListener("pointerup", (event) => {
    if (!pointerStart || event.pointerType === "touch") return;
    if (pointerStart.ignoreSceneSwipe) {
      pointerStart = null;
      return;
    }
    const dx = event.clientX - pointerStart.x;
    const dy = event.clientY - pointerStart.y;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
      if (sceneIndex === 2) changePhoto(dx < 0 ? 1 : -1);
      else setScene(sceneIndex + (dx < 0 ? 1 : -1));
    }
    if (Math.abs(dy) > 54 && Math.abs(dy) > Math.abs(dx)) {
      dy < 0 ? nextScene() : prevScene();
    }
    pointerStart = null;
  });

  window.addEventListener("wheel", (event) => {
    if (event.target.closest?.(".letter.is-open, .chapter-panel")) return;
    const now = Date.now();
    if (now - lastWheelAt < 780) return;
    if (Math.abs(event.deltaY) < 18) return;
    lastWheelAt = now;
    event.deltaY > 0 ? nextScene() : prevScene();
  }, { passive: true });

  window.addEventListener("keydown", (event) => {
    if ($("#chapterSheet")?.classList.contains("is-open")) {
      if (event.key === "Escape") closeChapterSheet();
      return;
    }
    if (event.key === "ArrowDown" || event.key === "PageDown") nextScene();
    if (event.key === "ArrowUp" || event.key === "PageUp") prevScene();
    if (event.key === "ArrowRight") sceneIndex === 2 ? changePhoto(1) : nextScene();
    if (event.key === "ArrowLeft") sceneIndex === 2 ? changePhoto(-1) : prevScene();
  });
}

function initButtons() {
  $("#prevPhoto").addEventListener("click", () => changePhoto(-1));
  $("#nextPhoto").addEventListener("click", () => changePhoto(1));
  $("#closeModal").addEventListener("click", closeMemory);
  $("#closeMusicModal").addEventListener("click", () => {
    $("#musicModal").classList.remove("is-open");
    $("#musicModal").setAttribute("aria-hidden", "true");
  });
  $("#closePhotoModal").addEventListener("click", () => {
    $("#photoModal").classList.remove("is-open");
    $("#photoModal").setAttribute("aria-hidden", "true");
  });
  $("#replay").addEventListener("click", () => setScene(0));
  $("#jumpGallery").addEventListener("click", () => setScene(2));
  $("#heartTap").addEventListener("click", (event) => {
    heartCount++;
    burst(event.clientX, event.clientY, "heart");
    if (heartCount >= 10) {
      $("#secretPage").classList.add("is-open");
      $("#secretPage").setAttribute("aria-hidden", "false");
      heartCount = 0;
    }
  });
  $("#closeSecret").addEventListener("click", () => {
    $("#secretPage").classList.remove("is-open");
    $("#secretPage").setAttribute("aria-hidden", "true");
  });
}

const fx = $("#fx");
const fctx = fx.getContext("2d");
let particles = [];

function resizeCanvas() {
  [$("#stars"), fx].forEach((canvas) => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(innerWidth * dpr);
    canvas.height = Math.floor(innerHeight * dpr);
    canvas.style.width = `${innerWidth}px`;
    canvas.style.height = `${innerHeight}px`;
    canvas.getContext("2d").setTransform(dpr, 0, 0, dpr, 0, 0);
  });
}

function drawStars() {
  const canvas = $("#stars");
  const ctx = canvas.getContext("2d");
  const dots = Array.from({ length: 90 }, () => ({
    x: Math.random() * innerWidth,
    y: Math.random() * innerHeight,
    r: Math.random() * 1.3 + 0.3,
    a: Math.random() * 0.45 + 0.2
  }));
  function frame() {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    dots.forEach((dot) => {
      dot.a += (Math.random() - 0.5) * 0.025;
      dot.a = Math.max(0.15, Math.min(0.75, dot.a));
      ctx.fillStyle = `rgba(255,255,255,${dot.a})`;
      ctx.beginPath();
      ctx.arc(dot.x, dot.y, dot.r, 0, Math.PI * 2);
      ctx.fill();
    });
    requestAnimationFrame(frame);
  }
  frame();
}

function burst(x, y, type = "spark") {
  const romantic = type === "heart";
  const soft = type === "soft";
  const count = romantic ? 30 : soft ? 22 : 44;
  const palette = romantic
    ? ["rgba(255,214,232,0.95)", "rgba(242,167,199,0.92)", "rgba(185,167,255,0.88)", "rgba(255,255,255,0.9)"]
    : soft
      ? ["rgba(197,221,255,0.62)", "rgba(255,226,239,0.58)", "rgba(255,255,255,0.5)"]
      : ["rgba(242,167,199,0.92)", "rgba(143,124,255,0.86)", "rgba(155,215,255,0.9)", "rgba(255,255,255,0.88)"];
  particles.push({
    x,
    y,
    vx: 0,
    vy: 0,
    gravity: 0,
    life: 34,
    maxLife: 34,
    size: romantic ? 52 : soft ? 34 : 42,
    type: "ring",
    color: romantic ? "rgba(242,167,199,0.55)" : soft ? "rgba(197,221,255,0.32)" : "rgba(155,215,255,0.48)"
  });
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.42;
    const speed = (romantic ? 1.05 : soft ? 0.65 : 1.45) + Math.random() * (romantic ? 2.05 : soft ? 1.15 : 2.9);
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed * (0.72 + Math.random() * 0.42),
      vy: Math.sin(angle) * speed - (romantic ? 0.9 : soft ? 0.12 : 0.35),
      gravity: (romantic ? -0.012 : soft ? -0.004 : 0.025) + Math.random() * (soft ? 0.012 : 0.035),
      life: romantic ? 60 + Math.random() * 22 : soft ? 40 + Math.random() * 22 : 46 + Math.random() * 20,
      maxLife: romantic ? 82 : soft ? 62 : 66,
      size: romantic ? 3.4 + Math.random() * 6 : soft ? 4 + Math.random() * 9 : 2.2 + Math.random() * 4.4,
      spin: (Math.random() - 0.5) * 0.16,
      rotation: Math.random() * Math.PI,
      type: romantic ? (i % 5 === 0 ? "ribbon" : i % 3 !== 0 ? "petal" : "glint") : soft ? "mist" : "glint",
      color: palette[i % palette.length]
    });
  }
}

function launchFireworks() {
  for (let i = 0; i < 3; i++) {
    setTimeout(
      () => burst(Math.random() * innerWidth, innerHeight * (0.18 + Math.random() * 0.3), i === 1 ? "heart" : "soft"),
      i * 520
    );
  }
}

function animateFx() {
  fctx.clearRect(0, 0, innerWidth, innerHeight);
  particles = particles.filter((p) => p.life > 0);
  particles.forEach((p) => {
    const maxLife = p.maxLife || 60;
    const progress = 1 - p.life / maxLife;
    const alpha = Math.max(0, Math.min(1, p.life / maxLife));
    p.x += p.vx || 0;
    p.y += p.vy || 0;
    p.vy = (p.vy || 0) + (p.gravity ?? 0.035);
    p.rotation = (p.rotation || 0) + (p.spin || 0);
    p.life--;
    fctx.globalAlpha = alpha;
    if (p.type === "ring") {
      fctx.strokeStyle = p.color;
      fctx.lineWidth = 1.2 * alpha;
      fctx.beginPath();
      fctx.arc(p.x, p.y, p.size * (0.42 + progress * 1.5), 0, Math.PI * 2);
      fctx.stroke();
      return;
    }
    fctx.save();
    fctx.translate(p.x, p.y);
    fctx.rotate(p.rotation || 0);
    fctx.fillStyle = p.color;
    if (p.type === "mist") {
      fctx.globalAlpha = alpha * 0.5;
      fctx.beginPath();
      fctx.arc(0, 0, p.size * (0.72 + progress * 0.8), 0, Math.PI * 2);
      fctx.fill();
    } else if (p.type === "ribbon") {
      const s = p.size;
      fctx.globalAlpha = alpha * 0.72;
      fctx.strokeStyle = p.color;
      fctx.lineWidth = Math.max(1, s * 0.22);
      fctx.lineCap = "round";
      fctx.beginPath();
      fctx.moveTo(-s * 1.4, s * 0.18);
      fctx.bezierCurveTo(-s * 0.45, -s * 0.8, s * 0.35, s * 0.75, s * 1.35, -s * 0.16);
      fctx.stroke();
    } else if (p.type === "petal") {
      fctx.scale(1, 0.58);
      fctx.beginPath();
      fctx.ellipse(0, 0, p.size, p.size * 0.62, 0, 0, Math.PI * 2);
      fctx.fill();
    } else {
      const s = p.size;
      fctx.beginPath();
      fctx.moveTo(0, -s);
      fctx.lineTo(s * 0.24, -s * 0.24);
      fctx.lineTo(s, 0);
      fctx.lineTo(s * 0.24, s * 0.24);
      fctx.lineTo(0, s);
      fctx.lineTo(-s * 0.24, s * 0.24);
      fctx.lineTo(-s, 0);
      fctx.lineTo(-s * 0.24, -s * 0.24);
      fctx.closePath();
      fctx.fill();
    }
    fctx.restore();
  });
  fctx.globalAlpha = 1;
  const now = Date.now();
  if (document.body.dataset.scene === "4" && now - lastOrbitDraw > 90) {
    lastOrbitDraw = now;
    drawConstellation();
  }
  requestAnimationFrame(animateFx);
}

function initShake() {
  let last = 0;
  window.addEventListener("devicemotion", (event) => {
    const acc = event.accelerationIncludingGravity;
    if (!acc) return;
    const power = Math.abs(acc.x || 0) + Math.abs(acc.y || 0) + Math.abs(acc.z || 0);
    const now = Date.now();
    if (power > 38 && now - last > 1600) {
      last = now;
      openMemory(21, "摇一摇也有惊喜：今天的你要比昨天更快乐。");
      burst(innerWidth / 2, innerHeight / 2, "spark");
    }
  });
}

window.addEventListener("resize", resizeCanvas);
window.addEventListener("resize", setViewportHeight);
window.addEventListener("resize", drawConstellation);
window.addEventListener("orientationchange", () => setTimeout(setViewportHeight, 250));
window.addEventListener("orientationchange", () => setTimeout(drawConstellation, 280));
setViewportHeight();
resizeCanvas();
drawStars();
animateFx();
updateCountdown();
setInterval(updateCountdown, 1000);
initTimeline();
renderPhoto();
renderQuiz();
initMemoryStars();
initGift();
initBirthdayTree();
initWish();
initDreamLab();
initPromises();
initCake();
initEnvelope();
initLetter();
initStats();
initMusic();
initChapterMap();
initGestures();
initButtons();
initShake();
initAccessGate();
