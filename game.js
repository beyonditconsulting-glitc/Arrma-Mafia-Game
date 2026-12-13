const names = [
  "Skatepark",
  "Bash Kings",
  "Mafia Mayhem",
  "Speed Run",
  "Bash, Break & Build",
  "Wheelie Wars",
  "King of the Lot",
  "Guess That RC",
];
const desc = [
  "Bowls & halfpipes",
  "Big air & flips",
  "Demolition derby",
  "Beat the radar",
  "Tune your truck",
  "Balance on two",
  "Checkpoint chase",
  "RC trivia",
];
const paths = [
  "M2 4v16h20V4h-3q-1 12-7 12T5 4Z",
  "M2 19h20V7L2 19ZM3 11l9-6m-5-1 5 1-2 5",
  "M2 3l8 5 3-6 2 7 7-2-5 7 4 7-9-4-7 5 2-9Z",
  "M2 18a10 10 0 1 1 20 0ZM12 15l5-6M5 14h2M12 6v2",
  "M14 4a6 6 0 0 0-6 8l-6 6 4 4 6-6a6 6 0 0 0 8-7l-4 4-4-4 4-5Z",
  "M8 17a3 3 0 1 1-6 0 3 3 0 1 1 6 0M21 6a3 3 0 1 1-6 0 3 3 0 1 1 6 0M8 16l9-7M3 10l8-7M2 22h20",
  "M5 22V3h15l-4 5 4 5H5M10 3v10M5 8h12",
  "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9q0-4 5-2t-2 6v2m0 2v2",
];
let db = { money: 500, level: 0, damage: 0, best: {}, paint: "#ff422c" },
  frame,
  keys = {},
  m;
try {
  Object.assign(db, JSON.parse(localStorage.mafia));
} catch {}
function save() {
  cash.textContent = "$" + db.money;
  try {
    localStorage.mafia = JSON.stringify(db);
  } catch {}
}
function stop() {
  cancelAnimationFrame(frame);
  keys = {};
  document.body.className = "";
  save();
}
function home() {
  stop();
  app.innerHTML =
    `<section class="hero"><small>///　Featured session</small><h1>Skatepark</h1><p>Hit the bowls. Throw a flip. Stick the landing.</p><button class="go" onclick="openMode(0)">▶　Play now</button></section><div class=row><h2>RC Arcade</h2><button onclick="records()">🏆 Records</button></div><div class=grid>` +
    names
      .map(
        (n, i) =>
          `<button class=tile onclick="openMode(${i})"><svg width=32 height=32 viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="${paths[i]}"/></svg><h3>${n}</h3><span>${desc[i]}</span></button>`,
      )
      .join("") +
    "</div>";
}
function page(title, html) {
  stop();
  app.innerHTML =
    "<div class=row><h2>" +
    title +
    '</h2><button onclick="home()">Arcade ×</button></div>' +
    html;
  scrollTo(0, 0);
}
function records() {
  page(
    "Personal records",
    "<section>" +
      names
        .map((n, i) =>
          i === 4
            ? ""
            : "<p>" +
              n +
              "　<b>" +
              (db.best[i] || 0) +
              " " +
              unit(i) +
              "</b></p>",
        )
        .join("") +
      "Saved in this browser</section>",
  );
}
function unit(i) {
  return ["pts", "pts", "KOs", "mph", "", "ft", "flags", "/ 5"][i];
}
function finish(score, msg) {
  score = Math.floor(score);
  let prize = Math.min(
    300,
    Math.ceil(score * [0.15, 0.15, 60, 0.8, 0, 0.6, 25, 35][m]),
  );
  db.money += prize;
  db.best[m] = Math.max(db.best[m] || 0, score);
  let result = score + " " + unit(m);
  page(
    names[m],
    `<section><small>${msg}</small><h1>${result}</h1><p>Best ${db.best[m]} ${unit(m)}　 •　 Earned $${prize}　 •　 Damage ${db.damage}%</p><button class=go onclick="openMode(m)">Replay</button><button id=share>Share score</button><p id=copy></p></section>`,
  );
  share.onclick = async () => {
    let text =
      "ARRMA Mafia • " +
      names[m] +
      " — I scored " +
      result +
      "! Can you beat me? " +
      location.origin +
      location.pathname +
      "?mode=" +
      m;
    try {
      if (navigator.share) return await navigator.share({ text });
      await navigator.clipboard.writeText(text);
      copy.textContent = "Score copied";
    } catch {
      copy.textContent = text;
    }
  };
}
function garage() {
  page(
    names[4],
    `<section><small>Monster truck • Level ${db.level + 1}</small><h2>Workshop</h2><p>Win cash in arcade events. Motor upgrades add acceleration. Crash damage reduces power.</p><button onclick="buy(true)" ${db.money < 300 || db.level >= 5 ? "disabled" : ""}>${db.level === 5 ? "Max power" : "Upgrade motor $300"}</button><button onclick="buy(false)" ${!db.damage || db.money < db.damage ? "disabled" : ""}>Repair ${db.damage}% • $${db.damage}</button><p>Body paint　<input type=color value="${db.paint}" onchange="db.paint=this.value;save()"></p><button class=go onclick="openMode(1)">Test at Bash Kings</button></section>`,
  );
}
function buy(up) {
  if (up) {
    db.money -= 300;
    db.level++;
  } else {
    db.money -= db.damage;
    db.damage = 0;
  }
  garage();
}
const quiz = [
  ["Which part controls motor speed?", "ESC", "Servo", "Differential"],
  [
    "What does 4WD mean?",
    "Four-wheel drive",
    "Four wheel diameters",
    "Four wire drive",
  ],
  [
    "Which part steers the front wheels?",
    "Steering servo",
    "Pinion",
    "Spur gear",
  ],
  ["Nominal voltage of a standard 2S LiPo?", "7.4 V", "8.4 V", "11.1 V"],
  ["Which part cushions a landing?", "Shock absorber", "Receiver", "Body clip"],
  ["Which gear mounts on the motor shaft?", "Pinion", "Spur", "Ring"],
  [
    "What does RTR stand for?",
    "Ready to run",
    "Race tuned radio",
    "Rear tire rotation",
  ],
  ["Which pack has the most cells in series?", "8S", "6S", "4S"],
];
function trivia() {
  let q = quiz.slice().sort(() => Math.random() - 0.5),
    i = 0,
    s = 0;
  function next() {
    if (i === 5) return finish(s, "Quiz complete");
    let [question, ...answers] = q[i++];
    let correct = answers[0];
    page(
      names[m],
      "<section><small>Question " +
        i +
        " / 5</small><h2>" +
        question +
        "</h2>" +
        answers
          .sort(() => Math.random() - 0.5)
          .map((a) => "<button>" + a + "</button>")
          .join("") +
        "<p id=feedback></p></section>",
    );
    document.querySelectorAll("section button").forEach(
      (b) =>
        (b.onclick = () => {
          let ok = b.textContent === correct;
          s += +ok;
          feedback.innerHTML =
            (ok ? "Correct!" : "Answer • " + correct) +
            " <button>Next →</button>";
          document
            .querySelectorAll("section>button")
            .forEach((x) => (x.disabled = true));
          feedback.firstElementChild.onclick = next;
        }),
    );
  }
  next();
}
onkeydown = (e) => {
  if (e.key.startsWith("Arrow") && document.body.className) {
    e.preventDefault();
    keys[e.key.slice(5)] = 1;
  }
};
onkeyup = (e) => delete keys[e.key.slice(5)];
onblur = () => (keys = {});
home();
function openMode(i) {
  m = i;
  if (i === 4) return garage();
  if (i === 7) return trivia();
  const arena = i === 2 || i === 6,
    wheel = i === 5,
    speed = i === 3;
  page(
    names[i],
    `<canvas id=track width=960 height=460></canvas>
 <div class=pad>${["Left", "Right", "Down", "Up"].map((k, j) => `<button data-key="${k}" class="${j === 3 ? "go" : ""}">${["◀", "▶", "↓ Brake", "↑ Gas"][j]}</button>`).join("")}</div>
 <p>${["Gas up the bowl walls. Use left/right in the air to flip. Land wheels down.", "Launch off dirt ramps. Hold left or right to spin. Land level for points.", "Steer with left/right. Hit blue trucks at speed before they wreck you.", "Choose a pack before starting. Ease off the gas to cool the motor.", "", "Pulse the gas to keep the nose up. Brake to lower it.", "Steer left/right to collect gold flags before time runs out."][i]} Tap controls or use arrow keys.</p>${speed ? "<select id=pack><option value=2>2S</option><option value=4>4S</option><option value=6 selected>6S</option><option value=8>8S</option></select>" : ""}<button onclick="openMode(m)">Restart</button><button id=end>Finish run</button>`,
  );
  document.body.className = "play";
  document.querySelectorAll("[data-key]").forEach((b) => {
    b.oncontextmenu = (e) => e.preventDefault();
    b.onpointerdown = (e) => {
      b.setPointerCapture(e.pointerId);
      keys[b.dataset.key] = 1;
    };
    b.onlostpointercapture = () => delete keys[b.dataset.key];
  });
  let c = track.getContext("2d"),
    x = arena ? 480 : 0,
    y = arena ? 230 : 345,
    v = 0,
    vy = 0,
    a = 0,
    score = 0,
    time = arena ? 45 : 30,
    heat = 0,
    hp = 100,
    active = false,
    air = false,
    last = 0,
    start = 0,
    notice = "",
    until = 0,
    flag = [800, 130],
    bots = [
      [80, 90],
      [880, 360],
      [850, 90],
    ].map(([x, y]) => ({ x, y, h: 3, t: 0 }));
  const power = 1 + db.level * 0.1 - db.damage * 0.003;
  end.onclick = () => finish(score, "Session ended");
  function rect(x, y, w, h, color) {
    c.fillStyle = color;
    c.fillRect(x, y, w, h);
  }
  function label(t, x, y, size = 22, color = "white") {
    c.fillStyle = color;
    c.font = "bold " + size + "px Arial";
    c.fillText(t, x, y);
  }
  function circle(x, y, r, col) {
    c.fillStyle = col;
    c.beginPath();
    c.arc(x, y, r, 0, 7);
    c.fill();
  }
  function truck(X, Y, A, col) {
    c.save();
    c.translate(X, Y);
    c.rotate(A);
    if (arena) {
      for (let j of [-22, 10])
        for (let k of [-19, 10]) rect(j, k, 14, 9, "#090a0b");
      rect(-23, -12, 46, 24, col);
      rect(-10, -10, 19, 20, "#202932");
      rect(19, -10, 4, 20, "#ffeab4");
    } else {
      rect(-39, -12, 78, 17, col);
      rect(-19, -26, 33, 16, col);
      rect(-12, -23, 23, 11, "#182331");
      rect(-34, -8, 64, 4, "#fff");
      rect(34, -11, 6, 6, "#fffbaa");
      for (let j of [-25, 25]) {
        circle(j, 6, 16, "#101113");
        circle(j, 6, 10, "#48505b");
        circle(j, 6, 6, col);
        circle(j, 6, 3, "black");
      }
    }
    c.restore();
  }
  function ground(z) {
    if (wheel || speed) return 345;
    let d = ((z + 450) % 900) - 450;
    return i === 0
      ? 345 - 145 * Math.pow(Math.abs(d) / 450, 4)
      : 345 - Math.max(0, 125 - Math.abs(d - 254) * 0.78);
  }
  function tick(now) {
    let dt = Math.min(0.033, (now - last) / 1000);
    last = now;
    let gas = +!!keys.Up,
      brake = +!!keys.Down,
      turn = (keys.Right || 0) - (keys.Left || 0);
    if (gas) active = true;
    if (!active) dt = 0;
    time -= dt;
    if (time <= 0) return finish(score, "Time up");
    if (arena) {
      rect(0, 0, 960, 460, "#30353a");
      for (let j = 0; j < 960; j += 80) rect(j, 45, 2, 415, "#40454a");
      for (let j = 50; j < 460; j += 80) rect(0, j, 960, 2, "#40454a");
      c.strokeStyle = "#ffa52f";
      c.lineWidth = 6;
      c.strokeRect(4, 51, 952, 405);
      a += turn * dt * 3.7;
      v = Math.max(
        -120,
        Math.min(370, v + (gas * 430 * power - brake * 600 - v * 0.86) * dt),
      );
      x = Math.max(30, Math.min(930, x + v * Math.cos(a) * dt));
      y = Math.max(78, Math.min(430, y + v * Math.sin(a) * dt));
      if (i === 6) {
        circle(...flag, 25, "#ffbb24");
        label("⚑", flag[0] - 10, flag[1] + 9, 26, "black");
        if (Math.hypot(x - flag[0], y - flag[1]) < 40) {
          score++;
          flag = [60 + 840 * Math.random(), 90 + 310 * Math.random()];
        }
      } else
        for (let b of bots) {
          if (!b.h) continue;
          let angle = Math.atan2(y - b.y, x - b.x);
          b.t -= dt;
          let step = b.t > 0.45 ? -220 : 85;
          b.x = Math.max(30, Math.min(930, b.x + dt * step * Math.cos(angle)));
          b.y = Math.max(78, Math.min(430, b.y + dt * step * Math.sin(angle)));
          if (b.t <= 0 && Math.hypot(b.x - x, b.y - y) < 42) {
            b.t = 0.9;
            if (Math.abs(v) > 110) {
              if (!--b.h) score++;
              v *= -0.45;
            } else hp -= 20;
            if (hp <= 0) {
              db.damage = Math.min(100, db.damage + 15);
              return finish(score, "Wrecked");
            }
            if (score === 3) return finish(score, "Last truck standing");
          }
          truck(b.x, b.y, angle, "#46adff");
          rect(b.x - 15, b.y - 26, b.h * 10, 4, "#56e994");
        }
      truck(x, y, a, db.paint);
    } else {
      let cells = speed ? Number(pack.value) : 6;
      if (speed) pack.disabled = active;
      v = Math.max(
        0,
        Math.min(
          speed ? cells * 83 : 520,
          v + dt * ((gas * 210 * power * cells) / 6 - brake * 390 - v * 0.31),
        ),
      );
      x += v * dt;
      if (speed) {
        heat = Math.max(0, heat + dt * (gas ? cells * 3 : -35));
        score = Math.max(score, v / 4);
        if (heat >= 100) {
          db.damage = Math.min(100, db.damage + 10);
          return finish(score, "Motor overheated");
        }
      } else if (wheel) {
        vy += dt * (gas * 5 - 2.4 - brake * 4 - vy * 2);
        a += vy * dt;
        if (a < 0) {
          if (score > 0) return finish(score, "Front wheels down");
          a = vy = 0;
        }
        if (a > 1.48) {
          db.damage = Math.min(100, db.damage + 5);
          return finish(score, "Flipped over");
        }
        if (a > 0.18) score += (v * dt) / 12;
      } else {
        let slope = (ground(x + 2) - ground(x - 2)) / 4;
        if (!air) {
          if (v > 130 && vy < -70 && slope > -0.15) {
            air = true;
            start = x;
            vy = Math.max(-610, vy * 1.32);
          } else {
            y = ground(x);
            vy = slope * v;
            a = Math.atan(slope);
          }
        }
        if (air) {
          vy += 750 * dt;
          y += vy * dt;
          a += turn * dt * 5.8;
          if (y >= ground(x)) {
            let flips = Math.abs(Math.round(a / (2 * Math.PI)));
            if (Math.cos(a - Math.atan(slope)) < 0.45) {
              db.damage = Math.min(100, db.damage + 10);
              notice = "Crash!";
              v = 0;
            } else {
              let points = Math.floor((x - start) / 4) + flips * 300;
              score += points;
              notice = (flips ? flips + "× flip  " : "Air  ") + "+" + points;
            }
            until = now + 1100;
            air = false;
            y = ground(x);
            a = Math.atan(slope);
            vy = 0;
          }
        }
      }
      let sky = c.createLinearGradient(0, 0, 0, 355);
      sky.addColorStop(0, "#564671");
      sky.addColorStop(1, "#ffad63");
      rect(0, 0, 960, 460, sky);
      circle(740, 178, 64, "#ffdc94");
      for (let j = 0; j < 22; j++) {
        let h = 60 + 45 * Math.sin(j * 14);
        rect(j * 60 - ((x * 0.18) % 300), 313 - h, 60, h + 130, "#493949");
      }
      for (let j = 0; j < 960; j += 3) {
        let z = x + j - 245,
          g = ground(z);
        rect(j, g, 3, 460 - g, i === 1 ? "#774331" : "#343941");
        rect(j, g, 3, 6, "#ddd");
        if (z % 120 < 55) rect(j, g + 15, 3, 5, "#ffac42");
      }
      truck(
        245,
        y - 22 - (wheel ? 25 * Math.sin(a) : 0),
        wheel ? -a : a,
        db.paint,
      );
      if (now < until) label(notice, 390, 105, 30);
    }
    rect(0, 0, 960, 48, "#101115");
    label(Math.floor(score) + " " + unit(i), 22, 33, 26);
    label(Math.ceil(time) + "s", 870, 33);
    label(
      speed
        ? "Heat " + Math.floor(heat) + "%"
        : i === 2
          ? "Hull " + hp + "%"
          : Math.floor(v / 4) + " mph",
      410,
      32,
    );
    if (!active) {
      rect(310, 183, 340, 62, "#101115ec");
      label("HOLD ↑ GAS TO START", 346, 223, 24);
    }
    frame = requestAnimationFrame(tick);
  }
  frame = requestAnimationFrame(tick);
}
let requested = new URLSearchParams(location.search).get("mode");
if (/^[0-7]$/.test(requested)) openMode(+requested);
