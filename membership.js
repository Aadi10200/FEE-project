var prices = {
  basic: { monthly: 999, annual: Math.round(999 * 10) },
  pro: { monthly: 1999, annual: Math.round(1999 * 10) },
  premium: { monthly: 3499, annual: Math.round(3499 * 10) }
};

function startApp() {
  addStyles();
  createToggle();
  setupPlans();
  setupScroll();
}

function setupPlans() {
  var cards = document.querySelectorAll(".plan-card");

  cards.forEach(function (card) {

    card.addEventListener("click", function () {
      cards.forEach(function (c) {
        c.classList.remove("plan-selected");
      });

      card.classList.add("plan-selected");

      var name = card.querySelector(".plan-name").textContent;
      var price = card.querySelector(".plan-amount").textContent;

      showToast("✅ " + name + " ₹" + price);
    });
  });
}

function createToggle() {
  var header = document.querySelector(".page-header");

  var toggle = document.createElement("div");
  toggle.className = "billing-toggle";

  toggle.innerHTML = `
    <span class="bt-label">Monthly</span>
    <label class="bt-switch">
      <input type="checkbox" id="billing-switch">
      <span class="bt-slider"></span>
    </label>
    <span class="bt-label">Annual</span>
  `;

  header.appendChild(toggle);

  document
    .getElementById("billing-switch")
    .addEventListener("change", function () {
      updatePrices(this.checked);
    });
}

function updatePrices(isAnnual) {
  var cards = document.querySelectorAll(".plan-card");
  var keys = ["basic", "pro", "premium"];

  cards.forEach(function (card, i) {
    var key = keys[i];
    var amount = card.querySelector(".plan-amount");
    var period = card.querySelector(".plan-period");
    if (isAnnual) {
      amount.textContent = prices[key].annual;
      period.textContent = "/year";
    } else {
      amount.textContent = prices[key].monthly;
      period.textContent = "/month";
    }
  });

  updateTable(isAnnual);
}

function updateTable(isAnnual) {
  var cells = document.querySelectorAll("tfoot td");
  if (isAnnual) {
    cells[1].textContent = "₹" + prices.basic.annual;
    cells[2].textContent = "₹" + prices.pro.annual;
    cells[3].textContent = "₹" + prices.premium.annual;
  } else {
    cells[1].textContent = "₹999";
    cells[2].textContent = "₹1999";
    cells[3].textContent = "₹3499";
  }
}

function setupScroll() {
  var elements = document.querySelectorAll(
    ".plan-card, .compare-table tbody tr"
  );

  elements.forEach(function (el, i) {
    el.style.transform = "translateY(50px)";
    el.style.transition ="transform 0.4s ease " + i * 0.08 + "s";
  });

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.style.transform = "translateY(0)";
      }
    });
  });

  elements.forEach(function (el) {
    observer.observe(el);
  });
}

function showToast(msg) {
  var old = document.getElementById("toast");
  if (old){old.remove()};

  var t = document.createElement("div");
  t.id = "toast";
  t.textContent = msg;

  t.style.cssText = `
    position:fixed;
    bottom:20px;
    right:20px;
    background:green;
    color:red;
    padding:12px 18px;
    border-radius:6px;
    font-weight:bold;
  `;

  document.body.appendChild(t);

  setTimeout(function () {
    t.remove();
  }, 3000);
}

function addStyles() {
  var style = document.createElement("style");

  style.innerHTML = `
   
    .plan-selected {
      border: 2px solid #0de856;
      box-shadow: 0 0 10px #0ce956;
      transform: scale(1.05);
      transition: 0.2s;
    }

    /* TOGGLE */
    .billing-toggle {
      display:flex;
      gap:10px;
      align-items:center;
      justify-content:center;
      margin-top:15px;
    }

    .bt-switch {
      position: relative;
      width: 46px;
      height: 24px;
    }

    .bt-switch input {
      opacity: 0;
      width: 0;
      height: 0;
    }

    .bt-slider {
      position:absolute;
      inset:0;
      background:#340;
      border-radius:24px;
      cursor:pointer;
      transition:0.3s;
    }

    .bt-slider::before {
      content:"";
      position:absolute;
      width:18px;
      height:18px;
      left:3px;
      top:3px;
      background:white;
      border-radius:50%;
      transition:0.3s;
    }

    .bt-switch input:checked + .bt-slider {
      background:#ff5500;
    }

    .bt-switch input:checked + .bt-slider::before {
      transform:translateX(22px);
    }

    .bt-save {
      color:#ff5500;
      font-size:11px;
      font-weight:bold;
    }
  `;

  document.head.appendChild(style);
}


if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", startApp);
} else {
  startApp();
}

