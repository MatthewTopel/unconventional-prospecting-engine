/* Unconventional Prospecting Engine
 * Vanilla JS. No build step, no libraries. Works from file://.
 * AI: Google Gemini REST API, called straight from the browser with the user's own key.
 */
const MODELS = ["gemini-flash-latest", "gemini-flash-lite-latest"];
const API_URL = (model) => `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;
const KEY_STORAGE = "upe_gemini_key";

/* ---------- Live JSON schema (demo-data.js follows the same shape) ----------
{
  "icp_summary": string,
  "start_here": { "play_index": number (0-based), "reasoning": string },
  "plays": [{
    "name": string, "signal": string, "why_it_works": string,
    "where": string[], "steps": string[], "message": string,
    "next_step": string, "effort": 1-5, "payoff": 1-5, "why_reps_miss": string
  }]
}
*/

const COLORS = ["var(--lilac)", "var(--sky)", "var(--tang)", "var(--mint)", "var(--pink)", "var(--lime)", "#ffd66b", "#b9e3ff"];
const QUADS = {
  quick: { label: "Quick win", fill: "var(--lime)" },
  bet:   { label: "Big bet",   fill: "var(--lilac)" },
  fill:  { label: "Fill-in",   fill: "var(--sky)" },
  pit:   { label: "Skip for now", fill: "var(--pink)" }
};

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const state = {
  mode: "demo",
  demoId: null,
  data: null,      // normalized result
  filter: "all",
  sort: "ratio",
  running: false
};

/* ---------- Helpers ---------- */
function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
const clamp15 = (n) => Math.min(5, Math.max(1, Math.round(Number(n) || 3)));
const wordCount = (s) => (String(s).trim().match(/\S+/g) || []).length;
const quadOf = (p) => (p.payoff >= 4 ? (p.effort <= 3 ? "quick" : "bet") : (p.effort <= 3 ? "fill" : "pit"));
const ratio = (p) => p.payoff / p.effort;

function getKey() { try { return localStorage.getItem(KEY_STORAGE) || ""; } catch { return ""; } }
function setKey(k) { try { k ? localStorage.setItem(KEY_STORAGE, k) : localStorage.removeItem(KEY_STORAGE); } catch { /* storage blocked */ } }

function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.remove("show"), 1800);
}

/* ---------- Normalize whatever came back into a safe shape ---------- */
function normalize(raw) {
  if (!raw || typeof raw !== "object") throw new Error("BAD_SHAPE");
  const arr = (v) => (Array.isArray(v) ? v.map((x) => String(x)).filter(Boolean) : v ? [String(v)] : []);
  const plays = (Array.isArray(raw.plays) ? raw.plays : [])
    .filter((p) => p && typeof p === "object" && p.name)
    .slice(0, 8)
    .map((p, i) => ({
      idx: i,
      name: String(p.name),
      signal: String(p.signal || p.trigger || ""),
      why_it_works: String(p.why_it_works || ""),
      where: arr(p.where),
      steps: arr(p.steps).slice(0, 5),
      message: String(p.message || ""),
      next_step: String(p.next_step || ""),
      effort: clamp15(p.effort),
      payoff: clamp15(p.payoff),
      why_reps_miss: String(p.why_reps_miss || ""),
      color: COLORS[i % COLORS.length]
    }));
  if (!plays.length) throw new Error("BAD_SHAPE");

  let startIdx = Number(raw.start_here && raw.start_here.play_index);
  if (!Number.isInteger(startIdx) || startIdx < 0 || startIdx >= plays.length) {
    startIdx = plays.reduce((best, p) => (ratio(p) > ratio(plays[best]) ? p.idx : best), 0);
  }
  return {
    icp_summary: String(raw.icp_summary || ""),
    start_here: { play_index: startIdx, reasoning: String((raw.start_here && raw.start_here.reasoning) || "Best payoff for the effort.") },
    plays
  };
}

/* ---------- Prompt ---------- */
function buildPrompt(input) {
  return `You are an elite B2B sales development strategist who designs creative, signal-based prospecting plays that most sales reps are NOT using.

THE SELLER
- Product or service: ${input.product}
- Target customer (ICP): ${input.icp}
- Deal size / price range: ${input.deal || "not given"}
- Already tried: ${input.tried || "not given"}

YOUR JOB
Create 6 to 8 prospecting plays tailored to THIS product and THIS customer. Each play is built on a real, observable buying trigger (signal) that tells the seller a specific account is more likely to buy right now.

Think across signal types and pick the ones that truly fit this industry, for example: job postings that reveal pain or a new owner of the problem, new executive or manager hires, recent funding or expansion, mergers and acquisitions, tech-stack or vendor changes visible on websites or job posts, review-site complaints about a competitor, public community threads (Reddit, forums, Facebook groups), podcast and conference speakers, government permits, licenses and filings, law or regulation changes with effective dates, partner and referral ecosystems, and trigger events unique to this industry.

RULES FOR QUALITY
- Be SPECIFIC to the input. Name real, well-known public data sources, directories, job boards, marketplaces, associations, events, or government databases that actually fit this market. Give concrete search strings (e.g. Google site: searches, job board queries) where useful.
- Do NOT give generic advice like "use LinkedIn", "attend networking events" or "build a referral program" unless you make it specific and non-obvious for this market.
- Do not repeat what the seller already tried; go beyond it.
- Never invent statistics, results, customer names, or private individuals. Use job titles, not people's names.

NO INVENTED CLAIMS (mandatory, applies to every field, especially messages)
- Never cite or imply a law, regulation, guideline, bulletin, standard, or requirement unless it is widely known AND you name it specifically (e.g. "CAN-SPAM", "HIPAA"). If you are not sure one exists, leave it out entirely. Do not hedge with "if your state requires..." or "recent updates to guidelines"; just drop the idea.
- No false urgency: no invented deadlines, no "everyone is scrambling", no "before an inspection".
- Never claim certifications, credentials, integrations, time savings, guarantees, or results for the seller's product unless they appear in the product description above. Describe the product only with what the seller wrote.
- In messages, never assume the prospect's size, headcount, situation, or feelings (e.g. "a 150-person firm", "you're scrambling", "drowning in admin"). Reference only the observable trigger, then ask.
- Placeholders: the ONLY allowed bracket placeholders are [Name] (the recipient's first name) and [Company] (their business name). No other brackets such as [Partner Name], [POS System], [City], [Job Title], [Building Name]; use natural generic wording instead ("your new partner", "your POS", "your area").
- Effort and payoff are honest 1-5 estimates (1 = very low, 5 = very high). Spread them out; not every play is a 5.

ETHICS GUARDRAILS (mandatory)
- Only use public information gathered by hand or through permitted tools. No scraping personal data in violation of a website's terms of service, no buying shady contact lists, no fake accounts.
- No deceptive outreach: no fake familiarity, no false urgency, no pretending to be a customer or patient, no misleading subject lines.
- Respect opt-outs and CAN-SPAM (and similar laws): honest identity, a way to opt out on email sequences.
- When a signal is sensitive (a breach, complaints, bad reviews, layoffs), be tactful: never shame the prospect or quote complaints back at them.
- Contact finding: only through the company's own public website, public business registries (e.g. Secretary of State filings), or LinkedIn company pages. Never suggest email-finder or lookup tools, never guess personal email addresses, never use purchased lists.

FOR EACH PLAY RETURN
- name: catchy, short play name (2-6 words)
- signal: the buying trigger, one sentence
- why_it_works: why this trigger means they are likely to buy now, 1-2 sentences
- where: 3-4 concrete places to find these leads (sources and/or exact search strings)
- steps: 3-4 short, step-by-step instructions to find and qualify the leads
- message: a ready-to-send first message, UNDER 90 words, that references the trigger, sounds human (no buzzwords), and ends with ONE easy question
- next_step: how to turn a reply into a meeting and move toward a close, 1-2 sentences
- effort: integer 1-5
- payoff: integer 1-5
- why_reps_miss: why most reps miss this play, one sentence

ALSO RETURN
- icp_summary: the ideal customer in ONE line (under 25 words)
- start_here: the single best effort-to-payoff play to run first, as a 0-based index into plays, with 1-2 sentences of reasoning

Respond with ONLY valid JSON, no markdown, matching exactly:
{
  "icp_summary": "string",
  "start_here": { "play_index": 0, "reasoning": "string" },
  "plays": [
    {
      "name": "string",
      "signal": "string",
      "why_it_works": "string",
      "where": ["string"],
      "steps": ["string"],
      "message": "string",
      "next_step": "string",
      "effort": 1,
      "payoff": 1,
      "why_reps_miss": "string"
    }
  ]
}`;
}

/* ---------- Gemini call ---------- */
class FriendlyError extends Error {
  constructor(title, detail) { super(title); this.title = title; this.detail = detail; }
}

// Try each model in MODELS order. Move on for "model unavailable / busy" errors
// (404, 429, 500, 503); stop right away for key problems (400/401/403).
async function callGemini(input, key) {
  const body = {
    contents: [{ role: "user", parts: [{ text: buildPrompt(input) }] }],
    generationConfig: { responseMimeType: "application/json", temperature: 0.9 }
  };
  let lastStatus = 0;
  for (const model of MODELS) {
    let res;
    try {
      res = await fetch(API_URL(model), {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": key },
        body: JSON.stringify(body)
      });
    } catch {
      throw new FriendlyError("Could not reach Google", "Check your internet connection (or an ad blocker) and try again.");
    }

    let json = null;
    try { json = await res.json(); } catch { /* non-JSON error page */ }

    if (!res.ok) {
      const msg = (json && json.error && json.error.message) || "";
      const reason = JSON.stringify((json && json.error && json.error.details) || "");
      if (res.status === 400 && /API_KEY_INVALID|API key not valid/i.test(msg + reason)) {
        throw new FriendlyError("That API key did not work", "Google says the key is not valid. Copy it again from aistudio.google.com/apikey and paste the whole thing.");
      }
      if (res.status === 401 || res.status === 403) {
        throw new FriendlyError("Key not allowed", "This key does not have access to the Gemini API. Create a fresh key at aistudio.google.com/apikey.");
      }
      if ([404, 429, 500, 503].includes(res.status)) { lastStatus = res.status; continue; }
      throw new FriendlyError(`Request failed (${res.status})`, msg || "Something went wrong talking to Gemini.");
    }

    const cand = json && json.candidates && json.candidates[0];
    const text = cand && cand.content && cand.content.parts && cand.content.parts.map((p) => p.text || "").join("");
    if (!text) {
      const why = (cand && cand.finishReason) || (json && json.promptFeedback && json.promptFeedback.blockReason) || "empty response";
      throw new FriendlyError("Gemini returned nothing", `The response came back empty (${why}). Try rewording your input.`);
    }
    return { data: parseJsonLoose(text), model };
  }

  // Every model failed with a "try another model" error.
  if (lastStatus === 429) {
    throw new FriendlyError("Rate limit hit (429)", "The free Gemini tier allows a limited number of requests per minute and per day. Wait a minute and try again, or switch to Demo mode.");
  }
  if (lastStatus === 404) {
    throw new FriendlyError("Models not available", `Google could not serve any of: ${MODELS.join(", ")}. They may have been renamed.`);
  }
  throw new FriendlyError("Gemini is busy right now", "Google's servers are overloaded (" + (lastStatus || "error") + "). Try again in a minute, or switch to Demo mode.");
}

function parseJsonLoose(text) {
  let t = String(text).trim().replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/i, "").trim();
  try { return JSON.parse(t); } catch { /* try to cut to the outer object */ }
  const a = t.indexOf("{"), b = t.lastIndexOf("}");
  if (a !== -1 && b > a) {
    try { return JSON.parse(t.slice(a, b + 1)); } catch { /* fall through */ }
  }
  throw new FriendlyError("Could not read the AI's answer", "Gemini replied, but not in the expected format. Click Generate again, it usually works on the second try.");
}

/* ---------- Status UI ---------- */
function showStatus(kind, title, detail) {
  const icons = { error: "⚠️", info: "🔑", loading: "🧭" };
  $("#status").innerHTML = `<div class="status-box ${kind}"><span class="ico" aria-hidden="true">${icons[kind] || ""}</span><div><h3>${esc(title)}</h3><p>${esc(detail)}</p></div></div>`;
}
function clearStatus() { $("#status").innerHTML = ""; }

let loadingTimer = null;
function showLoading() {
  const steps = ["Reading your ICP", "Hunting for buying signals", "Finding where the leads hide", "Writing first messages", "Scoring effort vs. payoff"];
  $("#status").innerHTML = `<div class="status-box loading"><span class="ico" aria-hidden="true">🧭</span><div><h3>Building your playbook…</h3><p>Usually 15-40 seconds on the free tier.</p><ul class="loading-steps">${steps.map((s) => `<li>${s}</li>`).join("")}</ul></div></div><div class="skeletons" aria-hidden="true"><div class="skel"></div><div class="skel"></div><div class="skel"></div></div>`;
  let i = 0;
  const lis = $$(".loading-steps li");
  lis[0].classList.add("on");
  loadingTimer = setInterval(() => {
    if (i < lis.length - 1) { lis[i].classList.remove("on"); i++; lis[i].classList.add("on"); }
  }, 5000);
}
function stopLoading() { clearInterval(loadingTimer); loadingTimer = null; }

function setRunning(on) {
  state.running = on;
  const btn = $("#run-btn");
  btn.disabled = on;
  btn.classList.toggle("is-loading", on);
  $(".btn-label", btn).textContent = on ? "Generating…" : "Generate my plays";
  $$(".demo-chip, .mode-btn, #save-key, #clear-key").forEach((b) => (b.disabled = on));
}

/* ---------- Rendering ---------- */
function pips(n) {
  return `<span class="pips" aria-hidden="true">${[1, 2, 3, 4, 5].map((i) => `<span class="pip${i <= n ? " on" : ""}"></span>`).join("")}</span>`;
}

function renderResults(data, sourceLabel) {
  state.data = data;
  state.filter = "all";
  $$("#filters .chip").forEach((c) => { const on = c.dataset.filter === "all"; c.classList.toggle("is-on", on); c.setAttribute("aria-pressed", on); });

  $("#results").hidden = false;
  $("#results-source").textContent = sourceLabel;
  $("#icp-summary").textContent = data.icp_summary || "Your ideal customer";

  const sp = data.plays[data.start_here.play_index];
  $("#start-here").innerHTML = `
    <div class="star" aria-hidden="true">#${sp.idx + 1}</div>
    <div>
      <p class="label" style="color:var(--ink)">★ Start here · best effort-to-payoff</p>
      <h3>${esc(sp.name)}</h3>
      <p>${esc(data.start_here.reasoning)}</p>
      <div class="start-meta">
        <span class="tag">Effort ${sp.effort}/5</span>
        <span class="tag">Payoff ${sp.payoff}/5</span>
        <span class="tag">${QUADS[quadOf(sp)].label}</span>
      </div>
    </div>
    <button type="button" class="btn" data-jump="${sp.idx}">See the play ↓</button>`;

  renderMatrix();
  renderPlays();
}

function renderMatrix() {
  const plays = state.data.plays;
  const W = 440, H = 400, L = 48, T = 14, R = 14, B = 46;
  const pw = W - L - R, ph = H - T - B;
  const x = (e) => L + ((e - 0.5) / 5) * pw;          // effort 1..5 -> left..right
  const y = (p) => T + ((5.5 - p) / 5) * ph;          // payoff 5..1 -> top..bottom
  const midX = x(3.5), midY = y(3.5);

  // Spread dots that share the same cell so they don't overlap.
  const groups = {};
  plays.forEach((p) => { (groups[p.effort + "-" + p.payoff] ||= []).push(p); });
  const pos = {};
  Object.values(groups).forEach((g) => {
    g.forEach((p, i) => {
      const n = g.length;
      const ang = (i / n) * Math.PI * 2 - Math.PI / 2;
      const r = n === 1 ? 0 : 20;
      pos[p.idx] = [x(p.effort) + Math.cos(ang) * r, y(p.payoff) + Math.sin(ang) * r];
    });
  });

  const quad = (x0, y0, w, h, fill, label, lx, ly, anchor) =>
    `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="${fill}" opacity=".55"/>` +
    `<text class="q-label" x="${lx}" y="${ly}" text-anchor="${anchor}">${label}</text>`;

  const ticks = [1, 2, 3, 4, 5];
  const startIdx = state.data.start_here.play_index;
  const svg = `
  <svg viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="mx-t mx-d">
    <title id="mx-t">Effort versus payoff matrix</title>
    <desc id="mx-d">${esc(plays.map((p) => `Play ${p.idx + 1}, ${p.name}: effort ${p.effort}, payoff ${p.payoff}`).join(". "))}</desc>
    <g>
      ${quad(L, T, midX - L, midY - T, "var(--lime)", "Quick wins", L + 10, T + 20, "start")}
      ${quad(midX, T, L + pw - midX, midY - T, "var(--lilac)", "Big bets", L + pw - 10, T + 20, "end")}
      ${quad(L, midY, midX - L, T + ph - midY, "var(--sky)", "Fill-ins", L + 10, T + ph - 10, "start")}
      ${quad(midX, midY, L + pw - midX, T + ph - midY, "var(--pink)", "Skip for now", L + pw - 10, T + ph - 10, "end")}
      <rect x="${L}" y="${T}" width="${pw}" height="${ph}" fill="none" stroke="var(--ink)" stroke-width="2" rx="14"/>
      <line x1="${midX}" y1="${T}" x2="${midX}" y2="${T + ph}" stroke="var(--ink)" stroke-width="2" stroke-dasharray="5 5"/>
      <line x1="${L}" y1="${midY}" x2="${L + pw}" y2="${midY}" stroke="var(--ink)" stroke-width="2" stroke-dasharray="5 5"/>
    </g>
    ${ticks.map((t) => `<text class="tick" x="${x(t)}" y="${T + ph + 16}" text-anchor="middle">${t}</text>`).join("")}
    ${ticks.map((t) => `<text class="tick" x="${L - 10}" y="${y(t) + 4}" text-anchor="end">${t}</text>`).join("")}
    <text class="axis-label" x="${L + pw / 2}" y="${H - 6}" text-anchor="middle">Effort →</text>
    <text class="axis-label" transform="translate(14 ${T + ph / 2}) rotate(-90)" text-anchor="middle">Payoff →</text>
    ${plays.map((p) => {
      const [cx, cy] = pos[p.idx];
      const isStar = p.idx === startIdx;
      return `<g class="dot${isStar ? " star-dot" : ""}" data-idx="${p.idx}" tabindex="0" role="button" aria-label="Play ${p.idx + 1}: ${esc(p.name)}. Effort ${p.effort}, payoff ${p.payoff}. Jump to card.">
        <title>${esc(p.name)} (effort ${p.effort}, payoff ${p.payoff})</title>
        ${isStar ? `<circle cx="${cx}" cy="${cy}" r="22" fill="none" stroke-dasharray="3 3"></circle>` : ""}
        <circle cx="${cx}" cy="${cy}" r="16" fill="${p.color}"></circle>
        <text x="${cx}" y="${cy + 5}" text-anchor="middle">${p.idx + 1}</text>
      </g>`;
    }).join("")}
  </svg>`;
  $("#matrix").innerHTML = svg;
}

function sortedFiltered() {
  let list = state.data.plays.slice();
  if (state.filter !== "all") list = list.filter((p) => quadOf(p) === state.filter);
  const by = {
    ratio: (a, b) => ratio(b) - ratio(a) || b.payoff - a.payoff,
    payoff: (a, b) => b.payoff - a.payoff || a.effort - b.effort,
    effort: (a, b) => a.effort - b.effort || b.payoff - a.payoff,
    original: (a, b) => a.idx - b.idx
  }[state.sort];
  // Keep the "Start here" pick first unless the user picked a specific order other than ratio.
  list.sort(by);
  return list;
}

function renderPlays() {
  const list = sortedFiltered();
  const total = state.data.plays.length;
  const startIdx = state.data.start_here.play_index;
  $("#count").textContent = `Showing ${list.length} of ${total} plays`;

  // Dim matrix dots that are filtered out.
  const shown = new Set(list.map((p) => p.idx));
  $$("#matrix .dot").forEach((d) => d.classList.toggle("dim", !shown.has(Number(d.dataset.idx))));

  if (!list.length) {
    $("#plays").innerHTML = `<div class="empty-state"><strong>No plays in this quadrant.</strong><br/>That is useful too: try another filter.</div>`;
    return;
  }

  $("#plays").innerHTML = list.map((p, i) => {
    const q = quadOf(p);
    const wc = wordCount(p.message);
    return `
    <article class="play" id="play-${p.idx}" style="--c:${p.color}; animation-delay:${i * 60}ms" aria-labelledby="play-title-${p.idx}">
      <header class="play-head">
        <div class="play-head-top">
          <span class="num" aria-hidden="true">${p.idx + 1}</span>
          <div class="tags">
            ${p.idx === startIdx ? `<span class="tag star-tag">★ Start here</span>` : ""}
            <span class="tag">${QUADS[q].label}</span>
          </div>
        </div>
        <h3 id="play-title-${p.idx}">${esc(p.name)}</h3>
        <p class="signal"><span class="label" style="color:var(--ink)">Signal · </span>${esc(p.signal)}</p>
        <div class="meters">
          <span class="meter"><span class="label" style="color:var(--ink)">Effort</span>${pips(p.effort)}<span class="sr">${p.effort} of 5</span></span>
          <span class="meter"><span class="label" style="color:var(--ink)">Payoff</span>${pips(p.payoff)}<span class="sr">${p.payoff} of 5</span></span>
        </div>
      </header>
      <div class="play-body">
        <div class="block"><h4>Why it works</h4><p>${esc(p.why_it_works)}</p></div>
        <div class="block"><h4>Where to find them</h4><ul class="where">${p.where.map((w) => `<li>${esc(w)}</li>`).join("")}</ul></div>
        <div class="block"><h4>How to find them</h4><ol class="steps">${p.steps.map((s) => `<li><span>${esc(s)}</span></li>`).join("")}</ol></div>
        <div class="block">
          <div class="msg">
            <div class="msg-top">
              <span class="label">First message<span class="wc">${wc} words</span></span>
              <button type="button" class="btn copy-btn" data-copy="${p.idx}" aria-label="Copy first message for ${esc(p.name)}">Copy message</button>
            </div>
            <p class="msg-text">${esc(p.message)}</p>
          </div>
        </div>
        <div class="block"><h4>Turn it into a meeting</h4><p>${esc(p.next_step)}</p></div>
        <div class="block miss"><h4>Why most reps miss it</h4><p>${esc(p.why_reps_miss)}</p></div>
      </div>
    </article>`;
  }).join("");
}

function jumpTo(idx) {
  let card = document.getElementById(`play-${idx}`);
  if (!card) {
    // It may be filtered out: reset the filter first.
    setFilter("all");
    card = document.getElementById(`play-${idx}`);
  }
  if (!card) return;
  card.scrollIntoView({ behavior: "smooth", block: "start" });
  card.classList.remove("flash");
  void card.offsetWidth;
  card.classList.add("flash");
  card.setAttribute("tabindex", "-1");
  card.focus({ preventScroll: true });
}

function setFilter(f) {
  state.filter = f;
  $$("#filters .chip").forEach((c) => { const on = c.dataset.filter === f; c.classList.toggle("is-on", on); c.setAttribute("aria-pressed", on); });
  renderPlays();
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch { ok = false; }
    ta.remove();
    return ok;
  }
}

/* ---------- Mode / form ---------- */
function setMode(mode) {
  state.mode = mode;
  $$(".mode-btn").forEach((b) => b.setAttribute("aria-checked", String(b.dataset.mode === mode)));
  $("#demo-picker").hidden = mode !== "demo";
  $("#key-box").hidden = mode !== "live";
  $(".btn-label", $("#run-btn")).textContent = "Generate my plays";
  clearStatus();
  if (mode === "live") {
    $("#api-key").value = getKey();
    updateKeyStatus();
    $$(".demo-chip").forEach((c) => c.setAttribute("aria-pressed", "false"));
    state.demoId = null;
  }
}

function updateKeyStatus() {
  const el = $("#key-status");
  const k = getKey();
  el.className = "key-status" + (k ? " ok" : "");
  el.textContent = k ? `Key saved in this browser (ends in …${k.slice(-4)}).` : "No key saved yet.";
}

function fillForm(input) {
  $("#product").value = input.product || "";
  $("#icp").value = input.icp || "";
  $("#deal").value = input.deal || "";
  $("#tried").value = input.tried || "";
  $$(".field").forEach((f) => f.classList.remove("invalid"));
}

function readForm() {
  return {
    product: $("#product").value.trim(),
    icp: $("#icp").value.trim(),
    deal: $("#deal").value.trim(),
    tried: $("#tried").value.trim()
  };
}

function loadDemo(id, scroll = true) {
  const demo = (window.DEMO_DATA || []).find((d) => d.id === id);
  if (!demo) return;
  state.demoId = id;
  $$(".demo-chip").forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.id === id)));
  fillForm(demo.input);
  clearStatus();
  try {
    renderResults(normalize(demo.result), `Demo mode · saved example: ${demo.label}` + (demo.model ? ` · Generated by ${demo.model}` : ""));
    if (scroll) $("#results").scrollIntoView({ behavior: "smooth", block: "start" });
  } catch {
    showStatus("error", "Demo data is broken", "The saved example could not be read. Check demo-data.js.");
  }
}

async function onSubmit(e) {
  e.preventDefault();
  if (state.running) return;
  const input = readForm();

  let ok = true;
  [["product", input.product], ["icp", input.icp]].forEach(([id, v]) => {
    const field = $("#" + id).closest(".field");
    field.classList.toggle("invalid", !v);
    $("#" + id).setAttribute("aria-invalid", String(!v));
    if (!v) ok = false;
  });
  if (!ok) {
    showStatus("error", "Two quick things first", "Fill in what you sell and who you sell to. The other two fields are optional.");
    (input.product ? $("#icp") : $("#product")).focus();
    return;
  }

  if (state.mode === "demo") {
    // In demo mode, if the form matches a saved example, show it. Otherwise nudge to live mode.
    const match = (window.DEMO_DATA || []).find((d) => d.input.product === input.product && d.input.icp === input.icp);
    if (match) { loadDemo(match.id); return; }
    showStatus("info", "Custom input needs Live mode", "Demo mode only shows the 3 saved examples. Switch to Live mode and paste a free Gemini key to run your own product and customer.");
    return;
  }

  const key = getKey() || $("#api-key").value.trim();
  if (!key) {
    showStatus("info", "Add your free Gemini key first", "Live mode runs on your own key. Grab one at aistudio.google.com/apikey, paste it above and click Save key. Or switch back to Demo mode.");
    $("#api-key").focus();
    return;
  }
  if (!getKey()) { setKey(key); updateKeyStatus(); }

  setRunning(true);
  showLoading();
  try {
    const { data: raw, model } = await callGemini(input, key);
    let data;
    try { data = normalize(raw); } catch { throw new FriendlyError("Could not read the AI's answer", "Gemini replied, but the plays were missing. Click Generate again."); }
    stopLoading();
    clearStatus();
    renderResults(data, `Live mode · Generated by ${model}`);
    $("#results").scrollIntoView({ behavior: "smooth", block: "start" });
  } catch (err) {
    stopLoading();
    if (err instanceof FriendlyError) showStatus("error", err.title, err.detail);
    else showStatus("error", "Something went wrong", "Unexpected error. Try again, or switch to Demo mode.");
  } finally {
    setRunning(false);
  }
}

/* ---------- Wire up ---------- */
function init() {
  // Demo chips
  const chips = (window.DEMO_DATA || []).map((d) => {
    const short = d.input.icp.split(".")[0];
    return `<button type="button" class="demo-chip" data-id="${esc(d.id)}" aria-pressed="false"><span class="emo" aria-hidden="true">${d.emoji || "✨"}</span><span><strong>${esc(d.label)}</strong><small>${esc(short)}</small></span></button>`;
  }).join("");
  $("#demo-chips").innerHTML = chips || `<p class="hint">No demo data found.</p>`;

  $("#demo-chips").addEventListener("click", (e) => {
    const b = e.target.closest(".demo-chip");
    if (b && !state.running) loadDemo(b.dataset.id);
  });

  $$(".mode-btn").forEach((b) => b.addEventListener("click", () => !state.running && setMode(b.dataset.mode)));
  // Arrow-key support for the radiogroup
  $(".mode-toggle").addEventListener("keydown", (e) => {
    if (!["ArrowLeft", "ArrowRight"].includes(e.key) || state.running) return;
    const next = state.mode === "demo" ? "live" : "demo";
    setMode(next);
    $(`.mode-btn[data-mode="${next}"]`).focus();
    e.preventDefault();
  });

  $("#save-key").addEventListener("click", () => {
    const k = $("#api-key").value.trim();
    if (!k) { $("#key-status").textContent = "Paste a key first."; return; }
    setKey(k); updateKeyStatus(); toast("Key saved in this browser");
  });
  $("#clear-key").addEventListener("click", () => {
    setKey(""); $("#api-key").value = ""; updateKeyStatus(); toast("Key removed");
  });

  $("#prospect-form").addEventListener("submit", onSubmit);
  ["product", "icp"].forEach((id) => $("#" + id).addEventListener("input", (e) => {
    if (e.target.value.trim()) { e.target.closest(".field").classList.remove("invalid"); e.target.removeAttribute("aria-invalid"); }
  }));

  $("#filters").addEventListener("click", (e) => {
    const c = e.target.closest(".chip");
    if (c) setFilter(c.dataset.filter);
  });
  $("#sort").addEventListener("change", (e) => { state.sort = e.target.value; renderPlays(); });

  $("#start-here").addEventListener("click", (e) => {
    const b = e.target.closest("[data-jump]");
    if (b) jumpTo(Number(b.dataset.jump));
  });

  $("#matrix").addEventListener("click", (e) => {
    const d = e.target.closest(".dot");
    if (d) jumpTo(Number(d.dataset.idx));
  });
  $("#matrix").addEventListener("keydown", (e) => {
    const d = e.target.closest(".dot");
    if (d && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); jumpTo(Number(d.dataset.idx)); }
  });

  $("#plays").addEventListener("click", async (e) => {
    const b = e.target.closest("[data-copy]");
    if (!b) return;
    const p = state.data.plays[Number(b.dataset.copy)];
    const ok = await copyText(p.message);
    b.textContent = ok ? "Copied ✓" : "Copy failed";
    b.classList.toggle("copied", ok);
    toast(ok ? "Message copied" : "Could not copy. Select the text instead.");
    setTimeout(() => { b.textContent = "Copy message"; b.classList.remove("copied"); }, 1800);
  });

  // Start in demo mode with the first example loaded, so the page is never empty.
  setMode("demo");
  if (window.DEMO_DATA && window.DEMO_DATA.length) loadDemo(window.DEMO_DATA[0].id, false);
}

document.addEventListener("DOMContentLoaded", init);
