/* Copied from assets/js/main.js to match Vercel repo structure */
function waLink(message) {
  var phone = "6285755392526";
  var base = "https://wa.me/" + phone;
  if (message && message.length > 0) {
    return base + "?text=" + encodeURIComponent(message);
  }
  return base;
}

function initWhatsAppLinks() {
  var links = document.querySelectorAll("[data-wa-message]");
  links.forEach(function (el) {
    var msg = el.getAttribute("data-wa-message") || "";
    el.setAttribute("href", waLink(msg));
  });
}

function initContactForm() {
  var form = document.querySelector("#contact-form");
  if (!form) return;
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = form.querySelector("[name='name']").value.trim();
    var phone = form.querySelector("[name='phone']").value.trim();
    var service = form.querySelector("[name='service']").value.trim();
    var message = form.querySelector("[name='message']").value.trim();
    var text = "Halo Zeta Tours, saya " + name + ". Nomor: " + phone + ". Layanan: " + service + ". Pesan: " + message;
    window.location.href = waLink(text);
  });
}

function createCursor() {
  var c = document.createElement("div");
  c.className = "cursor";
  document.body.appendChild(c);
  var x = 0, y = 0;
  function move(e) {
    x = e.clientX; y = e.clientY;
    c.style.transform = "translate(" + x + "px," + y + "px)";
  }
  window.addEventListener("mousemove", move, { passive: true });
  document.addEventListener("mouseenter", function(){ c.style.opacity = "1"; }, { passive: true });
  document.addEventListener("mouseleave", function(){ c.style.opacity = "0"; }, { passive: true });
  document.querySelectorAll(".btn, .card, .pricing-card").forEach(function(el){
    el.addEventListener("mouseenter", function(){ c.classList.add("big"); }, { passive: true });
    el.addEventListener("mouseleave", function(){ c.classList.remove("big"); }, { passive: true });
  });
}

function addRipple() {
  document.addEventListener("click", function(e){
    var t = e.target.closest(".btn");
    if (!t) return;
    var r = document.createElement("span");
    r.className = "ripple";
    var rect = t.getBoundingClientRect();
    r.style.left = (e.clientX - rect.left) + "px";
    r.style.top = (e.clientY - rect.top) + "px";
    t.appendChild(r);
    setTimeout(function(){ r.remove(); }, 700);
  });
}

function revealOnScroll() {
  var observer = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(function(el){ observer.observe(el); });
}

function navOnScroll() {
  var nav = document.querySelector(".navbar");
  if (!nav) return;
  function update() {
    if (window.scrollY > 20) nav.classList.add("scrolled");
    else nav.classList.remove("scrolled");
  }
  window.addEventListener("scroll", update, { passive: true });
  update();
}

function animateWords() {
  var els = document.querySelectorAll("[data-animate='words']");
  els.forEach(function(el){
    var text = el.textContent;
    el.textContent = "";
    var words = text.split(" ");
    words.forEach(function(w, i){
      var s = document.createElement("span");
      s.textContent = w + (i < words.length - 1 ? " " : "");
      s.style.display = "inline-block";
      s.style.opacity = "0";
      s.style.transform = "translateY(8px)";
      s.style.transition = "opacity 500ms ease " + (i * 80) + "ms, transform 500ms ease " + (i * 80) + "ms";
      el.appendChild(s);
      requestAnimationFrame(function(){
        requestAnimationFrame(function(){
          s.style.opacity = "1";
          s.style.transform = "translateY(0)";
        });
      });
    });
  });
}

function heroParallax() {
  var plane = document.querySelector(".plane");
  if (!plane) return;
  function onScroll() {
    var y = window.scrollY || 0;
    var t = Math.min(20, y * 0.05);
    plane.style.transform = "translateX(0) translateY(" + (-t) + "px)";
  }
  window.addEventListener("scroll", onScroll, { passive: true });
}

function initPageTransition() {
  var container = document.querySelector("#page");
  if (!container) return;
  document.addEventListener("click", function(e){
    var a = e.target.closest("a");
    if (!a) return;
    var href = a.getAttribute("href") || "";
    if (!href || href.startsWith("http") || href.startsWith("#")) return;
    if (a.hasAttribute("data-wa-message")) return;
    e.preventDefault();
    document.body.classList.add("page-leave");
    fetch(href, { credentials: "same-origin" })
      .then(function(res){ return res.text(); })
      .then(function(html){
        var doc = new DOMParser().parseFromString(html, "text/html");
        var next = doc.querySelector("#page");
        if (!next) { window.location.href = href; return; }
        container.innerHTML = next.innerHTML;
        var meta = doc.querySelector("meta[name='description']");
        var currentMeta = document.querySelector("meta[name='description']");
        if (meta && currentMeta) currentMeta.setAttribute("content", meta.getAttribute("content") || "");
        document.title = doc.title || document.title;
        window.scrollTo(0,0);
        document.body.classList.remove("page-leave");
        initWhatsAppLinks();
        revealOnScroll();
        initContactForm();
      })
      .catch(function(){ window.location.href = href; });
  });
}

function init() {
  initWhatsAppLinks();
  initContactForm();
  createCursor();
  addRipple();
  revealOnScroll();
  navOnScroll();
  animateWords();
  heroParallax();
  initPageTransition();
}

document.addEventListener("DOMContentLoaded", init);
