(() => {
  "use strict";

  const { exams } = window.AWS_STUDY;
  const app = document.getElementById("app");
  const nav = document.getElementById("nav");

  // ---------- ユーティリティ ----------
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const shuffle = (arr) => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const pct = (c, t) => (t ? Math.round((c / t) * 100) : 0);
  const fmtTime = (sec) => {
    sec = Math.max(0, Math.floor(sec));
    const m = Math.floor(sec / 60), s = sec % 60;
    return `${m}:${String(s).padStart(2, "0")}`;
  };
  const sameSet = (a, b) => a.length === b.length && [...a].sort().join() === [...b].sort().join();

  // ---------- 保存データ（localStorage） ----------
  const STORE_KEY = "aws-study:v1";
  const store = {
    load() {
      try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch { return {}; }
    },
    save(d) { localStorage.setItem(STORE_KEY, JSON.stringify(d)); },
    get(examId) {
      const d = this.load();
      const e = d[examId] || {};
      return { history: e.history || [], wrong: e.wrong || {}, bookmarks: e.bookmarks || {} };
    },
    update(examId, fn) {
      const d = this.load();
      const e = this.get(examId);
      fn(e);
      d[examId] = e;
      this.save(d);
    },
  };

  // ---------- 画面の切り替え（ハッシュルーティング） ----------
  let quiz = null; // 実行中の模試
  let timerId = null;

  function route() {
    clearInterval(timerId);
    const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
    const [examId, page, sub] = parts;
    window.scrollTo(0, 0);

    if (!examId) return renderHome();
    const exam = exams[examId];
    if (!exam) return renderNotFound();

    renderNav(exam, page);
    if (!page) return renderOverview(exam);
    if (page === "glossary") return sub ? renderTerm(exam, sub) : renderGlossary(exam);
    if (page === "quiz") {
      if (sub === "play") return quiz && quiz.examId === exam.id ? renderPlay() : go(`${exam.id}/quiz`);
      if (sub === "result") return quiz && quiz.finished ? renderResult() : go(`${exam.id}/quiz`);
      return renderQuizSetup(exam);
    }
    if (page === "history") return renderHistory(exam);
    renderNotFound();
  }
  const go = (path) => { location.hash = `#/${path}`; };
  window.addEventListener("hashchange", route);

  function renderNav(exam, page) {
    const item = (p, label) =>
      `<a href="#/${exam.id}${p ? "/" + p : ""}" class="${(page || "") === p ? "active" : ""}">${label}</a>`;
    nav.innerHTML = item("", "概要") + item("glossary", "用語集") + item("quiz", "模試") + item("history", "成績");
  }

  // ---------- ホーム ----------
  function renderHome() {
    nav.innerHTML = "";
    const list = Object.values(exams);
    if (list.length === 1) return go(list[0].id); // 試験が 1 つだけなら直接概要へ
    app.innerHTML = `
      <h1>試験を選ぶ</h1>
      <div class="cards">
        ${list.map((e) => `
          <a class="card exam-card" href="#/${e.id}">
            <div class="badge">${esc(e.level)}</div>
            <h2>${esc(e.code)}</h2>
            <p>${esc(e.name)}</p>
          </a>`).join("")}
      </div>`;
  }

  // ---------- 試験の概要 ----------
  function renderOverview(exam) {
    const s = store.get(exam.id);
    const last = s.history[s.history.length - 1];
    const wrongCount = Object.keys(s.wrong).length;
    app.innerHTML = `
      <section class="hero">
        <div class="badge">${esc(exam.level)}</div>
        <h1>${esc(exam.code)}</h1>
        <p class="sub">AWS Certified ${esc(exam.name)}</p>
        <div class="facts">
          <div><span>問題数</span><b>${exam.questionsCount} 問</b></div>
          <div><span>試験時間</span><b>${exam.minutes} 分</b></div>
          <div><span>合格ライン</span><b>${esc(exam.passing)}</b></div>
        </div>
      </section>

      <section>
        <h2>出題分野と配点</h2>
        <div class="domains">
          ${exam.domains.map((d) => `
            <div class="domain-row">
              <div class="domain-label">分野 ${d.id}: ${esc(d.name)}</div>
              <div class="bar"><div style="width:${d.weight}%"></div></div>
              <div class="domain-weight">${d.weight}%</div>
            </div>`).join("")}
        </div>
      </section>

      <section class="cards">
        <a class="card" href="#/${exam.id}/glossary">
          <h3>📖 用語集</h3>
          <p>${exam.glossary.length} 語を収録。試験で問われやすいポイントも載せています。</p>
        </a>
        <a class="card" href="#/${exam.id}/quiz">
          <h3>📝 模試</h3>
          <p>${exam.questions.length} 問。本番形式・分野別・間違えた問題の復習ができます。</p>
        </a>
        <a class="card" href="#/${exam.id}/history">
          <h3>📊 成績</h3>
          <p>${last ? `前回: ${pct(last.correct, last.total)}%（${new Date(last.date).toLocaleDateString("ja-JP")}）` : "まだ記録がありません"}
          ${wrongCount ? `<br>復習待ちの問題: ${wrongCount} 問` : ""}</p>
        </a>
      </section>`;
  }

  // ---------- 用語集 ----------
  let glossaryState = { q: "", cat: "" };

  function renderGlossary(exam) {
    const cats = [...new Set(exam.glossary.map((t) => t.category))];
    app.innerHTML = `
      <h1>📖 用語集</h1>
      <div class="toolbar">
        <input id="g-search" type="search" placeholder="用語やキーワードで検索（例: キャッシュ, 暗号化）" value="${esc(glossaryState.q)}">
        <select id="g-cat">
          <option value="">すべてのカテゴリ</option>
          ${cats.map((c) => `<option ${c === glossaryState.cat ? "selected" : ""}>${esc(c)}</option>`).join("")}
        </select>
      </div>
      <p class="muted" id="g-count"></p>
      <div id="g-list" class="term-list"></div>`;

    const draw = () => {
      const q = glossaryState.q.trim().toLowerCase();
      const items = exam.glossary.filter((t) =>
        (!glossaryState.cat || t.category === glossaryState.cat) &&
        (!q || [t.term, t.summary, ...t.points].join(" ").toLowerCase().includes(q)))
        // カテゴリごとにまとめて表示する（同じカテゴリ内はデータの並び順）
        .map((t, i) => ({ t, i })).sort((a, b) => cats.indexOf(a.t.category) - cats.indexOf(b.t.category) || a.i - b.i).map((x) => x.t);
      document.getElementById("g-count").textContent = `${items.length} 件`;
      document.getElementById("g-list").innerHTML = items.map((t) => `
        <a class="term-item" href="#/${exam.id}/glossary/${t.id}">
          <div class="term-head"><b>${esc(t.term)}</b><span class="tag">${esc(t.category)}</span></div>
          <p>${esc(t.summary)}</p>
        </a>`).join("") || `<p class="muted">該当する用語がありません。</p>`;
    };
    document.getElementById("g-search").addEventListener("input", (e) => { glossaryState.q = e.target.value; draw(); });
    document.getElementById("g-cat").addEventListener("change", (e) => { glossaryState.cat = e.target.value; draw(); });
    draw();
  }

  function renderTerm(exam, id) {
    const t = exam.glossary.find((x) => x.id === id);
    if (!t) return renderNotFound();
    const related = (t.related || []).map((r) => exam.glossary.find((x) => x.id === r)).filter(Boolean);
    const qs = exam.questions.filter((q) => (q.related || []).includes(t.id));
    app.innerHTML = `
      <p><a href="#/${exam.id}/glossary">← 用語集に戻る</a></p>
      <article class="term-detail">
        <span class="tag">${esc(t.category)}</span>
        <h1>${esc(t.term)}</h1>
        <p class="lead">${esc(t.summary)}</p>
        ${t.points?.length ? `<h2>試験で問われやすいポイント</h2><ul>${t.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
        ${related.length ? `<h2>関連する用語</h2><div class="chips">${related.map((r) => `<a class="chip" href="#/${exam.id}/glossary/${r.id}">${esc(r.term)}</a>`).join("")}</div>` : ""}
        ${qs.length ? `<h2>関連する問題</h2><p>${qs.length} 問あります。 <button class="btn small" id="t-quiz">この用語の問題を解く</button></p>` : ""}
      </article>`;
    document.getElementById("t-quiz")?.addEventListener("click", () => {
      startQuiz(exam, shuffle(qs), { mode: "term", label: `用語: ${t.term}`, feedback: true, timed: false });
    });
  }

  // ---------- 模試の設定 ----------
  function renderQuizSetup(exam) {
    const s = store.get(exam.id);
    const wrongIds = Object.keys(s.wrong).filter((id) => exam.questions.some((q) => q.id === id));
    const total = exam.questions.length;
    const counts = [10, 20, 30, 65].filter((n) => n < total).concat(total);

    app.innerHTML = `
      <h1>📝 模試</h1>
      <form id="setup" class="panel">
        <fieldset>
          <legend>出題範囲</legend>
          <label><input type="radio" name="mode" value="all" checked> すべての分野からランダムに出題</label>
          <label><input type="radio" name="mode" value="domain"> 分野を選んで出題
            <select name="domain">
              ${exam.domains.map((d) => `<option value="${d.id}">分野 ${d.id}: ${esc(d.name)}（${exam.questions.filter((q) => q.domain === d.id).length} 問）</option>`).join("")}
            </select>
          </label>
          <label class="${wrongIds.length ? "" : "disabled"}"><input type="radio" name="mode" value="wrong" ${wrongIds.length ? "" : "disabled"}> 間違えた問題だけを復習（${wrongIds.length} 問）</label>
        </fieldset>

        <fieldset>
          <legend>問題数（最大）</legend>
          <select name="count">${counts.map((n) => `<option value="${n}" ${n === Math.min(20, total) ? "selected" : ""}>${n === total ? `全問（${n} 問）` : n === exam.questionsCount ? `${n} 問（本番と同じ）` : `${n} 問`}</option>`).join("")}</select>
        </fieldset>

        <fieldset>
          <legend>採点のタイミング</legend>
          <label><input type="radio" name="feedback" value="1" checked> 練習モード: 1 問ごとに正解と解説を表示する</label>
          <label><input type="radio" name="feedback" value="0"> 本番モード: 最後にまとめて採点する（タイマー付き）</label>
        </fieldset>

        <button class="btn primary" type="submit">開始する</button>
      </form>`;

    document.getElementById("setup").addEventListener("submit", (e) => {
      e.preventDefault();
      const f = new FormData(e.target);
      const mode = f.get("mode");
      let pool, label;
      if (mode === "domain") {
        const d = Number(f.get("domain"));
        pool = exam.questions.filter((q) => q.domain === d);
        label = `分野 ${d}`;
      } else if (mode === "wrong") {
        pool = exam.questions.filter((q) => wrongIds.includes(q.id));
        label = "間違えた問題の復習";
      } else {
        pool = null; // 全分野は配点の割合で選ぶ（下の pickByWeight）
        label = "全分野";
      }
      const count = Number(f.get("count"));
      const picked = pool ? shuffle(pool).slice(0, count) : pickByWeight(exam, count);
      const feedback = f.get("feedback") === "1";
      startQuiz(exam, picked, {
        mode, label, feedback, timed: !feedback,
      });
    });
  }

  // 本番の配点（例: 30/26/24/20%）の割合で、分野ごとの出題数を決めて選ぶ
  function pickByWeight(exam, count) {
    const byDomain = Object.fromEntries(exam.domains.map((d) => [d.id, shuffle(exam.questions.filter((q) => q.domain === d.id))]));
    // 最大剰余方式で、合計がちょうど count になるように配分する
    const quotas = exam.domains.map((d) => {
      const exact = (count * d.weight) / 100;
      return { id: d.id, n: Math.min(Math.floor(exact), byDomain[d.id].length), rest: exact % 1 };
    });
    let remain = count - quotas.reduce((s, x) => s + x.n, 0);
    for (const x of [...quotas].sort((a, b) => b.rest - a.rest)) {
      if (remain <= 0) break;
      if (x.n < byDomain[x.id].length) { x.n++; remain--; }
    }
    const picked = quotas.flatMap((x) => byDomain[x.id].splice(0, x.n));
    // 問題数が足りない分野があれば、残りの問題で埋める
    if (picked.length < count) picked.push(...shuffle(Object.values(byDomain).flat()).slice(0, count - picked.length));
    return shuffle(picked);
  }

  function startQuiz(exam, questions, opts) {
    if (!questions.length) return alert("出題できる問題がありません。");
    quiz = {
      examId: exam.id,
      ...opts,
      items: questions.map((q) => {
        // 選択肢は常にシャッフルする（データ上の正解位置が A/B に偏っているため）
        const order = shuffle(q.choices.map((_, i) => i));
        return { q, order, selected: [], submitted: false, flagged: false };
      }),
      index: 0,
      startedAt: Date.now(),
      // 本番と同じ「1 問あたりの時間」で制限時間を決める（130 分 / 65 問 = 2 分 / 問）
      limitSec: opts.timed ? Math.round((exam.minutes * 60 / exam.questionsCount) * questions.length) : null,
      finished: false,
    };
    go(`${exam.id}/quiz/play`);
  }

  // ---------- 模試の実行 ----------
  function renderPlay() {
    const exam = exams[quiz.examId];
    const item = quiz.items[quiz.index];
    const { q } = item;
    const multi = q.answer.length > 1;
    const showResult = quiz.feedback && item.submitted;
    const domain = exam.domains.find((d) => d.id === q.domain);

    app.innerHTML = `
      <div class="play-head">
        <span>${esc(quiz.label)}｜問題 ${quiz.index + 1} / ${quiz.items.length}</span>
        ${quiz.limitSec ? `<span id="timer" class="timer"></span>` : ""}
      </div>
      <div class="progress"><div style="width:${pct(quiz.index + 1, quiz.items.length)}%"></div></div>

      <div class="panel question">
        <div class="q-meta">
          <span class="tag">分野 ${q.domain}: ${esc(domain?.name)}</span>
          ${multi ? `<span class="tag warn">${q.answer.length} つ選択</span>` : ""}
        </div>
        <p class="q-text">${esc(q.question)}</p>
        <div class="choices">
          ${item.order.map((ci, pos) => {
            const sel = item.selected.includes(ci);
            let cls = sel ? "selected" : "";
            if (showResult) {
              if (q.answer.includes(ci)) cls += " correct";
              else if (sel) cls += " incorrect";
            }
            return `<button class="choice ${cls}" data-ci="${ci}" ${showResult ? "disabled" : ""}>
              <span class="choice-key">${String.fromCharCode(65 + pos)}</span>
              <span>${esc(q.choices[ci])}</span>
            </button>`;
          }).join("")}
        </div>

        ${showResult ? `
          <div class="explain ${sameSet(item.selected, q.answer) ? "ok" : "ng"}">
            <b>${sameSet(item.selected, q.answer) ? "⭕ 正解" : "❌ 不正解"}</b>
            ｜正解: ${item.order.map((ci, pos) => (q.answer.includes(ci) ? String.fromCharCode(65 + pos) : null)).filter(Boolean).join(", ")}
            <p>${esc(q.explanation)}</p>
            ${relatedLinks(exam, q)}
          </div>` : ""}
      </div>

      <div class="play-actions">
        <button class="btn" id="prev" ${quiz.index === 0 ? "disabled" : ""}>← 前へ</button>
        ${!quiz.feedback ? `<button class="btn ${item.flagged ? "flagged" : ""}" id="flag">🚩 ${item.flagged ? "見直しを解除" : "あとで見直す"}</button>` : ""}
        ${quiz.feedback && !item.submitted
          ? `<button class="btn primary" id="submit" ${item.selected.length ? "" : "disabled"}>回答する</button>`
          : quiz.index < quiz.items.length - 1
            ? `<button class="btn primary" id="next">次へ →</button>`
            : `<button class="btn primary" id="finish">採点する</button>`}
      </div>

      ${!quiz.feedback ? `
        <div class="panel q-map">
          ${quiz.items.map((it, i) => `<button class="q-dot ${i === quiz.index ? "current" : ""} ${it.selected.length ? "answered" : ""} ${it.flagged ? "flagged" : ""}" data-i="${i}">${i + 1}</button>`).join("")}
          <button class="btn small" id="finish-early">ここで採点する</button>
        </div>` : ""}`;

    // 選択肢をクリックしたとき
    app.querySelectorAll(".choice").forEach((b) => b.addEventListener("click", () => {
      const ci = Number(b.dataset.ci);
      if (multi) {
        item.selected = item.selected.includes(ci) ? item.selected.filter((x) => x !== ci) : [...item.selected, ci];
      } else {
        item.selected = [ci];
      }
      renderPlay();
    }));
    const on = (id, fn) => document.getElementById(id)?.addEventListener("click", fn);
    on("prev", () => { quiz.index--; renderPlay(); });
    on("next", () => { quiz.index++; renderPlay(); });
    on("flag", () => { item.flagged = !item.flagged; renderPlay(); });
    on("submit", () => {
      if (multi && item.selected.length !== q.answer.length) {
        if (!confirm(`この問題は ${q.answer.length} つ選ぶ問題です。このまま回答しますか？`)) return;
      }
      item.submitted = true;
      renderPlay();
    });
    on("finish", () => finishQuiz());
    on("finish-early", () => finishQuiz());
    app.querySelectorAll(".q-dot").forEach((b) => b.addEventListener("click", () => { quiz.index = Number(b.dataset.i); renderPlay(); }));

    // タイマー
    clearInterval(timerId);
    if (quiz.limitSec) {
      const tick = () => {
        const remain = quiz.limitSec - (Date.now() - quiz.startedAt) / 1000;
        const el = document.getElementById("timer");
        if (el) {
          el.textContent = `残り ${fmtTime(remain)}`;
          el.classList.toggle("danger", remain < 300);
        }
        if (remain <= 0) {
          clearInterval(timerId);
          alert("時間切れです。採点します。");
          finishQuiz(true);
        }
      };
      tick();
      timerId = setInterval(tick, 1000);
    }
  }

  function relatedLinks(exam, q) {
    const terms = (q.related || []).map((r) => exam.glossary.find((t) => t.id === r)).filter(Boolean);
    if (!terms.length) return "";
    return `<div class="chips">📖 ${terms.map((t) => `<a class="chip" href="#/${exam.id}/glossary/${t.id}" target="_blank">${esc(t.term)}</a>`).join("")}</div>`;
  }

  function finishQuiz(force = false) {
    if (!force && !quiz.feedback) {
      const unanswered = quiz.items.filter((it) => !it.selected.length).length;
      if (!confirm(unanswered ? `未回答の問題が ${unanswered} 問あります。採点しますか？` : "採点しますか？")) return;
    }
    clearInterval(timerId);
    quiz.finished = true;
    quiz.durationSec = Math.round((Date.now() - quiz.startedAt) / 1000);

    const byDomain = {};
    let correct = 0;
    quiz.items.forEach((it) => {
      it.correct = sameSet(it.selected, it.q.answer);
      if (it.correct) correct++;
      const d = (byDomain[it.q.domain] ||= { correct: 0, total: 0 });
      d.total++;
      if (it.correct) d.correct++;
    });
    quiz.correct = correct;
    quiz.byDomain = byDomain;

    store.update(quiz.examId, (s) => {
      s.history.push({
        date: new Date().toISOString(), label: quiz.label, total: quiz.items.length,
        correct, byDomain, durationSec: quiz.durationSec,
      });
      // 間違えた問題を記録し、正解した問題は復習リストから外す
      quiz.items.forEach((it) => {
        if (it.correct) delete s.wrong[it.q.id];
        else s.wrong[it.q.id] = true;
      });
    });
    go(`${quiz.examId}/quiz/result`);
  }

  // ---------- 結果 ----------
  function renderResult() {
    const exam = exams[quiz.examId];
    const rate = pct(quiz.correct, quiz.items.length);
    // 72% を合格ラインの目安にする（実際の試験はスケールスコアなので、あくまで目安）
    const pass = rate >= 72;
    app.innerHTML = `
      <h1>結果</h1>
      <div class="panel result-summary ${pass ? "ok" : "ng"}">
        <div class="score">${rate}<small>%</small></div>
        <div>
          <p><b>${quiz.correct} / ${quiz.items.length} 問 正解</b>（所要時間 ${fmtTime(quiz.durationSec)}）</p>
          <p>${pass ? "🎉 合格ラインの目安（72%）を超えています！" : "合格ラインの目安は 72% です。間違えた問題を復習しましょう。"}</p>
        </div>
      </div>

      <h2>分野別の正答率</h2>
      <div class="domains">
        ${exam.domains.filter((d) => quiz.byDomain[d.id]).map((d) => {
          const r = quiz.byDomain[d.id];
          const p = pct(r.correct, r.total);
          return `<div class="domain-row">
            <div class="domain-label">分野 ${d.id}: ${esc(d.name)}</div>
            <div class="bar ${p >= 72 ? "" : "low"}"><div style="width:${p}%"></div></div>
            <div class="domain-weight">${p}%（${r.correct}/${r.total}）</div>
          </div>`;
        }).join("")}
      </div>

      <div class="play-actions">
        <a class="btn primary" href="#/${exam.id}/quiz">もう一度解く</a>
        <a class="btn" href="#/${exam.id}/history">成績を見る</a>
      </div>

      <h2>解答と解説</h2>
      ${quiz.items.map((it, i) => {
        const key = (ci) => String.fromCharCode(65 + it.order.indexOf(ci));
        return `<details class="panel review ${it.correct ? "ok" : "ng"}" ${it.correct ? "" : "open"}>
          <summary>${it.correct ? "⭕" : "❌"} 問題 ${i + 1}: ${esc(it.q.question.slice(0, 60))}${it.q.question.length > 60 ? "…" : ""}</summary>
          <p class="q-text">${esc(it.q.question)}</p>
          <ol class="review-choices" type="A">
            ${it.order.map((ci) => `<li class="${it.q.answer.includes(ci) ? "correct" : it.selected.includes(ci) ? "incorrect" : ""}">${esc(it.q.choices[ci])}${it.selected.includes(ci) ? "（あなたの回答）" : ""}</li>`).join("")}
          </ol>
          <p><b>正解: ${it.q.answer.map(key).sort().join(", ")}</b></p>
          <p>${esc(it.q.explanation)}</p>
          ${relatedLinks(exam, it.q)}
        </details>`;
      }).join("")}`;
  }

  // ---------- 成績 ----------
  function renderHistory(exam) {
    const s = store.get(exam.id);
    const hist = [...s.history].reverse();

    // これまでの累計を分野ごとに集計する
    const agg = {};
    s.history.forEach((h) => Object.entries(h.byDomain).forEach(([d, r]) => {
      const a = (agg[d] ||= { correct: 0, total: 0 });
      a.correct += r.correct; a.total += r.total;
    }));

    app.innerHTML = `
      <h1>📊 成績</h1>
      ${!hist.length ? `<p class="muted">まだ記録がありません。<a href="#/${exam.id}/quiz">模試を解いてみましょう。</a></p>` : `
        <h2>分野別の累計正答率</h2>
        <div class="domains">
          ${exam.domains.map((d) => {
            const r = agg[d.id];
            if (!r) return `<div class="domain-row"><div class="domain-label">分野 ${d.id}: ${esc(d.name)}</div><div class="bar"><div style="width:0"></div></div><div class="domain-weight">未回答</div></div>`;
            const p = pct(r.correct, r.total);
            return `<div class="domain-row">
              <div class="domain-label">分野 ${d.id}: ${esc(d.name)}</div>
              <div class="bar ${p >= 72 ? "" : "low"}"><div style="width:${p}%"></div></div>
              <div class="domain-weight">${p}%（${r.correct}/${r.total}）</div>
            </div>`;
          }).join("")}
        </div>
        <p class="muted">復習待ちの問題: ${Object.keys(s.wrong).length} 問</p>

        <h2>受験履歴</h2>
        <table class="table">
          <thead><tr><th>日時</th><th>範囲</th><th>正答率</th><th>正解数</th><th>時間</th><th></th></tr></thead>
          <tbody>
            ${hist.map((h) => `<tr>
              <td>${new Date(h.date).toLocaleString("ja-JP", { dateStyle: "short", timeStyle: "short" })}</td>
              <td>${esc(h.label)}</td>
              <td class="${pct(h.correct, h.total) >= 72 ? "pass" : "fail"}">${pct(h.correct, h.total)}%</td>
              <td>${h.correct} / ${h.total}</td>
              <td>${fmtTime(h.durationSec)}</td>
              <td><button class="btn danger small del-row" data-date="${esc(h.date)}" title="この結果を削除">削除</button></td>
            </tr>`).join("")}
          </tbody>
        </table>
        <button class="btn danger small" id="reset">記録をすべて削除する</button>`}`;

    // 1 件ずつ削除する（記録日時を ID として使う）
    app.querySelectorAll(".del-row").forEach((b) => b.addEventListener("click", () => {
      const h = s.history.find((x) => x.date === b.dataset.date);
      if (!h) return;
      const when = new Date(h.date).toLocaleString("ja-JP", { dateStyle: "short", timeStyle: "short" });
      if (!confirm(`${when} の結果（${h.label}・${pct(h.correct, h.total)}%）を削除します。よろしいですか？`)) return;
      store.update(exam.id, (e) => { e.history = e.history.filter((x) => x.date !== h.date); });
      renderHistory(exam);
    }));

    document.getElementById("reset")?.addEventListener("click", () => {
      if (!confirm("この試験の成績と復習リストをすべて削除します。よろしいですか？")) return;
      store.update(exam.id, (e) => { e.history = []; e.wrong = {}; });
      renderHistory(exam);
    });
  }

  function renderNotFound() {
    app.innerHTML = `<h1>ページが見つかりません</h1><p><a href="#/">トップへ戻る</a></p>`;
  }

  route();
})();
