(function () {
  function heroAnimation() {
    var h1 = document.querySelector(".hero h1");
    var p = document.querySelector(".hero p");
    var btns = document.querySelector(".hero-buttons");

    var elements = [h1, p, btns];

    for (var i = 0; i < elements.length; i++) {
      elements[i].style.transform = "translateY(800px)";
    }

    setTimeout(function () {
      for (var i = 0; i < elements.length; i++) {
        elements[i].style.transform = "translateY(0px)";
        elements[i].style.transition = "transform 0.8s ease " + (i * 0.2) + "s";
      }
    }, 100);
  }


  function scrollReveal() {
    var items = document.querySelectorAll(".service-card, .about-features li");

    for (var i = 0; i < items.length; i++) {
      items[i].style.transform = "translateY(50px)";
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) { 
        if (entry.isIntersecting) {
          entry.target.style.transform = "translateY(0px)";
           for (var i = 0; i < items.length; i++) {
      items[i].style.transition ="transform 0.4s ease " + (i * 0.08) + "s";
    }
        }
      });
    });

    for (var i = 0; i < items.length; i++) {
      observer.observe(items[i]);
    }
  }


  function buildStats() {
    var about = document.querySelector(".about-text");
    var div = document.createElement("div");
    div.className = "about-stats";

    div.innerHTML =
      '<div class="stat-box">' +
      '<span class="stat-num" data-target="15000">0</span>' +
      '<span class="stat-label">Sq Ft Facility</span>' +
      '</div>' +

      '<div class="stat-box">' +
      '<span class="stat-num" data-target="6">0</span>' +
      '<span class="stat-label">Expert Trainers</span>' +
      '</div>' +

      '<div class="stat-box">' +
      '<span class="stat-num" data-target="1700">0</span>' +
      '<span class="stat-label">Members Coached</span>' +
      '</div>';

    about.appendChild(div);

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var nums = entry.target.querySelectorAll(".stat-num");
          nums.forEach(function (el) {
            var target = parseInt(el.getAttribute("data-target"));
            counter(el, target);
          });
        }
      });
    });

    observer.observe(div);
  }

  function counter(el, target) {
    var value = 0;
    var step = Math.ceil(target / 100);

    var interval = setInterval(function () {
      value += step;
      if (value > target) value = target;

      el.innerText = value + "+";

      if (value >= target) {
        clearInterval(interval);
      }
    }, 16);
  }

  function styles() {
    var style = document.createElement("style");

    style.innerHTML =
      ".about-stats{display:flex;gap:20px;margin-top:20px;}" +
      ".stat-box{background:#222;padding:15px;border-radius:8px;text-align:center;}" +
      ".stat-num{color:#ff5500;font-size:30px;}" +
      ".stat-label{font-size:10px;color:#aaa;}";

    document.head.appendChild(style);
  }

  function init() {
    styles();
    heroAnimation();
    scrollReveal();
    buildStats();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

})();