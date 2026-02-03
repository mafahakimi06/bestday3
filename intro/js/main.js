/*
 Sequence items:
  - { type: "ok", id: "modalOk", message: "Some text" }
  - { type: "password", id: "modal1", password: "letmein1" }
*/
const SEQUENCE = [
  { type: "ok", id: "modalOk", message: "Hi Yayammm. ARE YOU READY TO START THE UNBOXING??" },
 
    { type: "ok", id: "modalOk", message: "Hi Yayammm. ARE YOU READY TO START THE UNBOXING??" },
  { type: "ok", id: "modalOk", message: "Open the Big box firstt yayamm" }, // extra OK step
 
  { type: "password", id: "modal1", password: "LILY" },


  { type: "ok", id: "modalOk", message: "Do you love it?? I hope you do my lovee. It' your Favourites Flower right?? Kepp it Safely Oceyy" }, // another OK
  { type: "ok", id: "modalOk", message: "Alright move on to next. Open the Paper Bag..." },
{ type: "ok", id: "modalOk", message: "Yes i know. For me, I think it's the worst cloth ever. as i said i wanna buy you an abaya right but i didn't expect that it would be this bad. and plus it's to labuhh kann. im sorry yayamm. if you don't like it, do whatever u want. cause it bad right" },
 { type: "ok", id: "modalOk", message: "Alright.... Nevermind Move on to nextt" },

{ type: "password", id: "modal2", password: "YES" },


  { type: "ok", id: "modalOk", message: "Alrightt... Open it slowlyy" },
 //{ type: "password", id: "modal3", password: "yes i love u Adib Farhan" },
    { type: "ok", id: "modalOk", message: "YESSS... It's a MATCHAA set for u yayammm. Since u love matcha i bought it for you so that u can customise your own matcha" },
    { type: "ok", id: "modalOk", message: "At first i plan nk bawak u pergi satu tempat and try to brew the matcha together and enjoy it. but nevermindd" },
    { type: "ok", id: "modalOk", message: "I lupa nk beli vanilla syrup yang monta tuu. nanti i topup balik oceyy. you try the caramel syrup tu duluu oceyyy" },
    { type: "ok", id: "modalOk", message: "i nk beli neko neko matcha powder but that time tak jumpaa.. nanti kita tukar matcha powderr oceyyy" },
    
     { type: "ok", id: "modalOk", message: "Are you Happy Yayammm??"},


      { type: "ok", id: "modalOk", message: "Actuallly there is one more left yayamm. it's somewhere hidden in the bouquet" },
 { type: "ok", id: "modalOk", message: "Found it??"},

   { type: "password", id: "modal4", password: "RING" },



        { type: "ok", id: "modalOk", message: "YUPP it's a ringg for you yayamm " },
        //{ type: //"password", id: "modal5", password: "YES"},
        { type: "ok", id: "modalOk", message: "Remembered that i told u chat aina bout something?? The thing is i talk about your ring size. Yes it's not a pandora yet. Would you take this as a promise ring??"},
        { type: "ok", id: "modalOk", message: "It's still a branded ring but an underdog brand "},
{ type: "ok", id: "modalOk", message: "I rasa mcm besar laa cincin tuu sbb i pakai pun besarr. Jari tengah i muat-muatt"},
{ type: "ok", id: "modalOk", message: "I harap muat laa kat jari u. sbb i tanya kak ainaa masatuu"},
{ type: "ok", id: "modalOk", message: "There is something more but not for noww"},
{ type: "ok", id: "modalOk", message: "I'll let you know when it's the time oceyy "},

{ type: "ok", id: "modalOk", message: "Are you enjoying it yayamm??"},






];

let currentIndex = -1;
let activeCleanup = null;

document.addEventListener("DOMContentLoaded", () => {
  const startBtn = document.getElementById("start");
  if (startBtn) startBtn.addEventListener("click", () => startSequence(0));
  // auto-start for preview:
  startSequence(0);
});

function startSequence(start = 0) {
  currentIndex = Math.max(0, start - 1);
  showNext();
}

function showNext() {
  // cleanup previous modal
  if (typeof activeCleanup === "function") {
    try { activeCleanup(); } catch (e) { /* ignore */ }
    activeCleanup = null;
  }

  currentIndex += 1;
  if (currentIndex >= SEQUENCE.length) {
    setTimeout(() => alert("Sequence completed."), 10);
    return;
  }

  const cfg = SEQUENCE[currentIndex];
  if (!cfg || !cfg.id) {
    showNext();
    return;
  }

  if (cfg.type === "ok") {
    showOkStep(cfg, showNext);
  } else if (cfg.type === "password") {
    showPasswordStep(cfg, showNext);
  } else {
    // unknown -> skip
    showNext();
  }
}

/* helpers to show/hide and ensure only one modal visible */
function showModal(modal) {
  hideAllModals();
  if (!modal) return;
  modal.classList.add("visible");
  modal.setAttribute("aria-hidden", "false");
}
function hideModal(modal) {
  if (!modal) return;
  modal.classList.remove("visible", "shake");
  modal.setAttribute("aria-hidden", "true");
}
function hideAllModals() {
  document.querySelectorAll(".modal.visible").forEach(m => {
    m.classList.remove("visible", "shake");
    m.setAttribute("aria-hidden", "true");
  });
}

/* OK-only modal */
function showOkStep(cfg, next) {
  const modal = document.getElementById(cfg.id);
  if (!modal) { next(); return; }
  const title = modal.querySelector("#okTitle") || modal.querySelector("h2");
  const okBtn = modal.querySelector("#okOnlyBtn");
  if (title) title.textContent = cfg.message || "OK";

  showModal(modal);

  // block Escape while visible
  function blockEsc(e) { if (e.key === "Escape") e.preventDefault(); }
  document.addEventListener("keydown", blockEsc, { capture: true });

  function overlayHandler(ev) { if (ev.target === modal) ev.stopPropagation(); }
  modal.addEventListener("click", overlayHandler);

  function onOk() {
    cleanup();
    next();
  }
  function cleanup() {
    hideModal(modal);
    document.removeEventListener("keydown", blockEsc, { capture: true });
    modal.removeEventListener("click", overlayHandler);
    if (okBtn) okBtn.removeEventListener("click", onOk);
    activeCleanup = null;
  }

  if (okBtn) okBtn.addEventListener("click", onOk);
  activeCleanup = cleanup;
}

/* Password modal (loops until correct password) */
function showPasswordStep(cfg, next) {
  const modal = document.getElementById(cfg.id);
  if (!modal) { next(); return; }
  const form = modal.querySelector(".pwdForm");
  const input = form ? form.querySelector(".pwd") : null;
  const msg = form ? form.querySelector(".msg") : null;
  const yesBtn = form ? form.querySelector(".yesBtn") : null;
  const noBtn = form ? form.querySelector(".noBtn") : null;

  // safety: if required elements missing, skip step
  if (!form || !input || !msg) {
    console.warn("Missing elements for", cfg.id);
    next();
    return;
  }

  showModal(modal);
  input.value = "";
  msg.textContent = "";
  input.focus();

  function blockEsc(e) { if (e.key === "Escape") e.preventDefault(); }
  document.addEventListener("keydown", blockEsc, { capture: true });

  function overlayHandler(ev) {
    if (ev.target === modal) {
      ev.stopPropagation();
      input.focus();
    }
  }
  modal.addEventListener("click", overlayHandler);

  function cleanupAndContinue() {
    hideModal(modal);
    document.removeEventListener("keydown", blockEsc, { capture: true });
    modal.removeEventListener("click", overlayHandler);
    if (yesBtn) yesBtn.removeEventListener("click", onYes);
    if (noBtn) noBtn.removeEventListener("click", onNo);
    form.onsubmit = null;
    activeCleanup = null;
    next();
  }

  form.onsubmit = (ev) => {
    ev.preventDefault();
    const val = input.value || "";
    if (val === cfg.password) {
      cleanupAndContinue();
    } else {
      msg.textContent = "Wrong password. Try again.";
      animateShake(modal);
      input.value = "";
      input.focus();
    }
  };

  function onYes() {
    msg.textContent = "You chose: Yes. Password required to exit.";
    animateShake(modal);
    input.focus();
  }
  function onNo() {
    msg.textContent = "You chose: No. Password required to exit.";
    animateShake(modal);
    input.focus();
  }

  if (yesBtn) yesBtn.addEventListener("click", onYes);
  if (noBtn) noBtn.addEventListener("click", onNo);

  activeCleanup = () => {
    // if sequence moves forward externally, call this to remove listeners
    try {
      form.onsubmit = null;
      if (yesBtn) yesBtn.removeEventListener("click", onYes);
      if (noBtn) noBtn.removeEventListener("click", onNo);
      document.removeEventListener("keydown", blockEsc, { capture: true });
      modal.removeEventListener("click", overlayHandler);
    } catch (e) { /* ignore */ }
    hideModal(modal);
  };
}

function animateShake(el) {
  if (!el) return;
  el.classList.remove("shake");
  void el.offsetWidth;
  el.classList.add("shake");
}