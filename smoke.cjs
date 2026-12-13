const vm = require("node:vm"),
  assert = require("node:assert");
const noop = () => {};
const ctx = new Proxy(
  { createLinearGradient: () => ({ addColorStop: noop }) },
  { get: (obj, key) => obj[key] || noop },
);
const env = {
  location: {},
  URLSearchParams,
  app: {},
  cash: {},
  localStorage: {},
  document: { body: {}, querySelectorAll: () => [] },
  track: { getContext: () => ctx },
  pack: { value: 6 },
  share: {},
  end: {},
  scrollTo: noop,
  cancelAnimationFrame: () => (env.next = null),
  requestAnimationFrame: (f) => (env.next = f),
};
vm.createContext(env);
vm.runInContext(require("fs").readFileSync("game.js", "utf8"), env);
for (let i = 0; i < 8; i++) {
  env.openMode(i);
  assert(env.app.innerHTML.length > 100);
  if ([4, 7].includes(i)) continue;
  env.onkeydown({ key: "ArrowUp", preventDefault: noop });
  for (let t = 16; t < 48000 && env.next; t += 16) env.next(t);
  let best = JSON.parse(env.localStorage.mafia).best[i];
  console.log(i, best);
  assert(Number.isFinite(best));
  if ([0, 1, 3, 5].includes(i)) assert(best > 0);
}
