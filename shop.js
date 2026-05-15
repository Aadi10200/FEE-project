(function () {

  var cart = {};
  var userStr = localStorage.getItem("user");
  if (userStr) {
    try {
      var userObj = JSON.parse(userStr);
      if (userObj.cart) {
        cart = userObj.cart;
      }
    } catch (e) { }
  }


  var products = [
    { name: "Iron Pro Barbell", price: 8999, category: "equipment" },
    { name: "Adjustable Dumbbells", price: 12500, category: "equipment" },
    { name: "Resistance Bands Set", price: 1299, category: "equipment" },
    { name: "IronForge Tank Top", price: 999, category: "apparel" },
    { name: "Pro Training Shorts", price: 1499, category: "apparel" },
    { name: "Compression Tights", price: 1799, category: "apparel" },
    { name: "Whey Protein 2 kg", price: 3499, category: "nutrition" },
    { name: "Creatine Monohydrate", price: 1199, category: "nutrition" },
    { name: "Pre-Workout Formula", price: 1599, category: "nutrition" },
    { name: "Foam Roller", price: 899, category: "recovery" },
    { name: "Massage Gun", price: 4999, category: "recovery" },
    { name: "Ice Pack Set", price: 599, category: "recovery" }
  ];


  function initFilters() {
    var buttons = document.querySelectorAll(".filter-btn");
    var cards = document.querySelectorAll("article.product-card");

    for (var i = 0; i < cards.length; i++) {
      if (products[i]) {
        cards[i].dataset.category = products[i].category;
      }
    }

    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function (e) {
        e.preventDefault();

        for (var j = 0; j < buttons.length; j++) {
          buttons[j].classList.remove("active");
        }

        this.classList.add("active");

        var text = this.textContent.trim().toLowerCase().replace(/\s+/g, "");
        var count = 0;

        for (var k = 0; k < cards.length; k++) {
          if (text === "allitems") {
            cards[k].style.display = "";
            count++;
          } else {
            if (cards[k].dataset.category === text) {
              cards[k].style.display = "";
              count++;
            } else {
              cards[k].style.display = "none";
            }
          }
        }

        var countEl = document.querySelector(".product-count");
        if (countEl) {
          if (count === 1) {
            countEl.textContent = count + " PRODUCT";
          } else {
            countEl.textContent = count + " PRODUCTS";
          }
        }
      });
    }
  }


  function initCartButtons() {
    var buttons = document.querySelectorAll(".add-cart-btn");

    for (let i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function () {

        var product = products[i];


        if (cart[product.name]) {
          cart[product.name].qty = cart[product.name].qty + 1;
        } else {
          cart[product.name] = { price: product.price, qty: 1 };
        }

        var btn = this;
        btn.textContent = "✓ Added!";
        btn.style.background = "#33cc66";

        setTimeout(function () {
          btn.textContent = "🛒 Add to Cart";
          btn.style.background = "";
        }, 1200);

        updateCartWidget();
        showToast(product.name + " added to cart", "info");
      });
    }
  }


  function buildCartWidget() {
    var widget = document.createElement("div");
    widget.id = "cart-widget";

    widget.innerHTML =
      '<button id="cart-toggle">🛒 <span id="cart-label">Cart</span>' +
      '<span id="cart-badge" class="cart-badge hidden">0</span></button>' +

      '<div id="cart-panel" class="cart-panel hidden">' +

      '<div class="cart-panel-header">' +
      '<strong>🛒 Your Cart</strong>' +
      '<button id="cart-close">✕</button>' +
      '</div>' +

      '<div id="cart-items"></div>' +

      '<div class="cart-footer">' +
      '<div class="cart-total">Total: <span id="cart-total">₹0</span></div>' +
      '<button class="cart-checkout-btn" id="cart-checkout">Checkout →</button>' +
      '</div>' +

      '</div>';

    document.body.appendChild(widget);

    document.getElementById("cart-toggle").onclick = function () {
      document.getElementById("cart-panel").classList.toggle("hidden");
    };

    document.getElementById("cart-close").onclick = function () {
      document.getElementById("cart-panel").classList.add("hidden");
    };

    document.getElementById("cart-checkout").onclick = function () {
      if (Object.keys(cart).length === 0) {
        showToast("Your cart is empty!", "warn");
        return;
      }

      showToast("Order placed! We'll contact you shortly.", "success");

      for (var key in cart) {
        delete cart[key];
      }

      updateCartWidget();
      document.getElementById("cart-panel").classList.toggle("hidden");
    };
  }

  function updateCartWidget() {

    var itemsEl = document.getElementById("cart-items");
    var badge = document.getElementById("cart-badge");
    var label = document.getElementById("cart-label");
    var totalEl = document.getElementById("cart-total");

    var totalQty = 0;
    var totalPrice = 0;

    for (var name in cart) {
      totalQty += cart[name].qty;
      totalPrice += cart[name].price * cart[name].qty;
    }

    if (totalQty > 0) {
      badge.textContent = totalQty;
      badge.classList.toggle("hidden");
      label.textContent = "Cart (" + totalQty + ")";
    } else {
      badge.classList.add("hidden");
      label.textContent = "Cart";
    }

    if (totalQty === 0) {
      itemsEl.innerHTML = '<p class="cart-empty">Your cart is empty.</p>';
    } else {

      var html = "";

      for (var name in cart) {
        var item = cart[name];

        html +=
          '<div class="cart-item">' +
          '<div class="ci-name">' + name + '</div>' +

          '<div class="ci-controls">' +
          '<button class="ci-btn" data-action="dec" data-name="' + name + '">-</button>' +
          '<span class="ci-qty">' + item.qty + '</span>' +
          '<button class="ci-btn" data-action="inc" data-name="' + name + '">+</button>' +
          '</div>' +

          '<div class="ci-price">₹' + (item.price * item.qty) + '</div>' +

          '<button class="ci-remove" data-name="' + name + '">-</button>' +
          '</div>';
      }

      itemsEl.innerHTML = html;

      var btns = itemsEl.querySelectorAll(".ci-btn");
      for (var i = 0; i < btns.length; i++) {
        btns[i].onclick = function () {
          var name = this.dataset.name;

          if (this.dataset.action === "inc") {
            cart[name].qty = cart[name].qty + 1;
          } else {
            if (cart[name].qty > 1) {
              cart[name].qty = cart[name].qty - 1;
            } else {
              delete cart[name];
            }
          }

          updateCartWidget();
        };
      }

      var removeBtns = itemsEl.querySelectorAll(".ci-remove");
      for (var i = 0; i < removeBtns.length; i++) {
        removeBtns[i].onclick = function () {
          delete cart[this.dataset.name];
          updateCartWidget();
          showToast("Item removed from cart", "warn");
        };
      }
    }

    totalEl.textContent = "₹" + totalPrice;
  }

  function showToast(msg, type) {

    var colors = {
      info: "#ff5500",
      success: "#33cc66",
      warn: "#ffaa00"
    };

    var old = document.getElementById("shop-toast");
    if (old) old.remove();

    var div = document.createElement("div");
    div.id = "shop-toast";
    div.textContent = msg;

    div.style.cssText =
      "position:fixed; bottom:80px; right:28px; z-index:9999;" +
      "background:#222; border:1px solid " + colors[type] + ";" +
      "color:" + colors[type] + ";" +
      "padding:12px 20px; border-radius:6px; font-size:13px; font-weight:700;" +
      "animation: shopFadeIn 0.3s ease; max-width: 280px;";

    document.body.appendChild(div);

    setTimeout(function () {
      div.remove();
    }, 3000);
  }

  function injectStyles() {
    var style = document.createElement("style");

    style.textContent = `
      @keyframes shopFadeIn { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:none} }

      #cart-widget {
        position: fixed; bottom: 24px; right: 24px; z-index: 1000;
      }
      #cart-toggle {
        background: #ff5500; color: #fff; border: none;
        padding: 12px 20px; border-radius: 6px; font-size: 14px;
        font-weight: 700; cursor: pointer; display: flex; align-items: center; gap: 8px;
        box-shadow: 0 4px 20px rgba(255,85,0,0.4);
      }
      #cart-toggle:hover { background: #cc4400; }
      .cart-badge {
        background: #fff; color: #ff5500; border-radius: 50%;
        width: 20px; height: 20px; display: flex; align-items: center;
        justify-content: center; font-size: 11px; font-weight: 700;
      }
      .cart-badge.hidden { display: none; }

      .cart-panel {
        position: absolute; bottom: 56px; right: 0;
        width: 340px; background: #1e1e1e; border: 1px solid #ff5500;
        border-radius: 10px; overflow: hidden;
        box-shadow: 0 8px 30px rgba(0,0,0,0.5);
      }
      .cart-panel.hidden { display: none; }
      .cart-panel-header {
        display: flex; justify-content: space-between; align-items: center;
        padding: 14px 16px; background: #111; border-bottom: 1px solid #333;
        font-size: 14px; font-weight: 700;
      }
      #cart-close { background:none; border:none; color:#888; cursor:pointer; font-size:16px; }
      #cart-close:hover { color: #fff; }

      #cart-items { padding: 12px 16px; max-height: 260px; overflow-y: auto; }
      .cart-empty { color: #666; font-size: 13px; text-align: center; padding: 20px 0; }

      .cart-item {
        display: flex; align-items: center; gap: 8px;
        padding: 10px 0; border-bottom: 1px solid #2e2e2e; font-size: 13px;
      }
      .ci-name { flex: 1; font-weight: 600; color: #f0f0f0; font-size: 12px; }
      .ci-controls { display: flex; align-items: center; gap: 5px; }
      .ci-btn {
        width: 22px; height: 22px; background: #333; border: none;
        color: #fff; border-radius: 4px; cursor: pointer; font-size: 14px;
        display: flex; align-items: center; justify-content: center;
      }
      .ci-btn:hover { background: #ff5500; }
      .ci-qty { font-weight: 700; color: #ff5500; min-width: 18px; text-align: center; }
      .ci-price { font-weight: 700; color: #f0f0f0; min-width: 70px; text-align: right; }
      .ci-remove { background:none;color:#ff5500; border:none; cursor:pointer; font-size:14px; opacity:0.5; }
      .ci-remove:hover { opacity: 1; }

      .cart-footer {
        padding: 14px 16px; background: #111; border-top: 1px solid #333;
        display: flex; justify-content: space-between; align-items: center;
      }
      .cart-total { font-weight: 700; color: #f0f0f0; font-size: 15px; }
      #cart-total { color: #ff5500; }
      .cart-checkout-btn {
        background: #ff5500; color: #fff; border: none;
        padding: 9px 16px; border-radius: 5px; font-size: 13px;
        font-weight: 700; cursor: pointer;
      }
      .cart-checkout-btn:hover { background: #cc4400; }
    `;

    document.head.appendChild(style);
  }

  function init() {
    injectStyles();
    initFilters();
    buildCartWidget();
    updateCartWidget();
    initCartButtons();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

})();