// ============================================================
// MURDER ON A VACATION RESORT — Case Page JS
// ============================================================

document.addEventListener("DOMContentLoaded", () => {

  // ── TABS ──────────────────────────────────────────────
  const tabBtns = document.querySelectorAll(".tab-btn");
  const tabContents = document.querySelectorAll(".tab-content");

  tabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.tab;

      tabBtns.forEach(b => b.classList.remove("active"));
      tabContents.forEach(c => c.classList.remove("active"));

      btn.classList.add("active");
      const targetEl = document.getElementById("tab-" + target);
      if (targetEl) targetEl.classList.add("active");
    });
  });

  // ── FLAG SUBMISSION ────────────────────────────────────
  const flagInput = document.getElementById("flag-input");
  const submitBtn = document.getElementById("submit-btn");
  const feedback  = document.getElementById("submit-feedback");

  function submitFlag() {
    const flag = flagInput.value.trim();
    if (!flag) {
      showFeedback("⚠ Please enter your flag, Detective.", false);
      return;
    }

    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span>CHECKING...</span>';

    fetch("/api/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ flag })
    })
    .then(r => r.json())
    .then(data => {
      if (data.success) {
        showFeedback("✅ " + data.message, true);
        launchConfetti();
        flagInput.value = "";
      } else {
        showFeedback("❌ " + data.message, false);
      }
    })
    .catch(() => {
      showFeedback("⚠ Connection error. Try again.", false);
    })
    .finally(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<span>SUBMIT</span><span class="btn-arrow">→</span>';
    });
  }

  function showFeedback(msg, success) {
    feedback.textContent = msg;
    feedback.className = "submit-feedback " + (success ? "success" : "error");
    setTimeout(() => {
      if (!success) feedback.className = "submit-feedback";
    }, 4000);
  }

  submitBtn.addEventListener("click", submitFlag);

  flagInput.addEventListener("keydown", e => {
    if (e.key === "Enter") submitFlag();
  });

  // ── NOTES PANEL ────────────────────────────────────────
  const notesToggle = document.getElementById("notes-toggle");
  const notesPanel  = document.getElementById("notes-panel");
  const notesClose  = document.getElementById("notes-close");
  const notesArea   = document.getElementById("notes-area");
  const notesClear  = document.getElementById("notes-clear");

  // Restore saved notes
  const savedNotes = localStorage.getItem("murder-mystery-notes");
  if (savedNotes) notesArea.value = savedNotes;

  notesToggle.addEventListener("click", () => {
    notesPanel.classList.toggle("open");
  });

  notesClose.addEventListener("click", () => {
    notesPanel.classList.remove("open");
  });

  notesArea.addEventListener("input", () => {
    localStorage.setItem("murder-mystery-notes", notesArea.value);
  });

  notesClear.addEventListener("click", () => {
    if (confirm("Clear all detective notes?")) {
      notesArea.value = "";
      localStorage.removeItem("murder-mystery-notes");
    }
  });

  // ── CONFETTI ON SOLVE ──────────────────────────────────
  function launchConfetti() {
    const colors = ["#c9a84c", "#c0392b", "#e8dcc8", "#ffffff", "#8b1a12"];
    for (let i = 0; i < 80; i++) {
      const el = document.createElement("div");
      el.style.cssText = `
        position: fixed;
        top: -10px;
        left: ${Math.random() * 100}vw;
        width: ${Math.random() * 8 + 4}px;
        height: ${Math.random() * 8 + 4}px;
        background: ${colors[Math.floor(Math.random() * colors.length)]};
        border-radius: ${Math.random() > 0.5 ? "50%" : "2px"};
        z-index: 9999;
        pointer-events: none;
        animation: confettiFall ${Math.random() * 2 + 2}s ease-in forwards;
        animation-delay: ${Math.random() * 0.8}s;
        transform: rotate(${Math.random() * 360}deg);
      `;
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 4000);
    }

    // Inject keyframe once
    if (!document.getElementById("confetti-style")) {
      const style = document.createElement("style");
      style.id = "confetti-style";
      style.textContent = `
        @keyframes confettiFall {
          to {
            top: 110vh;
            transform: rotate(${Math.random() * 720}deg) translateX(${(Math.random() - 0.5) * 200}px);
            opacity: 0;
          }
        }
      `;
      document.head.appendChild(style);
    }
  }

  // ── KEYBOARD SHORTCUT: N for notes ────────────────────
  document.addEventListener("keydown", e => {
    if (e.key === "n" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
      notesPanel.classList.toggle("open");
    }
    if (e.key === "Escape") {
      notesPanel.classList.remove("open");
    }
  });

});