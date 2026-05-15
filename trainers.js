
(function () {
  "use strict";
  const trainers = [
    {
      id: 1,
      name: "Rajiv Sharma",
      specialty: "Strength & Powerlifting",
      tags: ["strength", "powerlifting"],
      emoji: "💪",
      bio: "National-level powerlifter and NSCA-certified coach with 11 years helping athletes break personal records safely.",
      experience: "11 years",
      cert: "NSCA-CSCS Certified",
      clients: "340+",
      availability: "available", 
      schedule: [
        { day: "Mon", time: "6–10 AM", available: true },
        { day: "Tue", time: "—",      available: false },
        { day: "Wed", time: "6–10 AM", available: true },
        { day: "Thu", time: "—",      available: false },
        { day: "Fri", time: "5–9 AM", available: true },
        { day: "Sat", time: "7AM–1PM", available: true },
        { day: "Sun", time: "—",      available: false },
      ],
    },
    {
      id: 2,
      name: "Priya Mehta",
      specialty: "Boxing & HIIT",
      tags: ["boxing", "hiit", "cardio"],
      emoji: "🥊",
      bio: "Former state-level boxer and high-intensity conditioning specialist. Known for her punishing yet motivating class style.",
      experience: "8 years",
      cert: "ACE & Boxing India Certified",
      clients: "250+",
      availability: "available",
      schedule: [
        { day: "Mon", time: "—",        available: false },
        { day: "Tue", time: "7–11 AM",  available: true  },
        { day: "Wed", time: "—",        available: false },
        { day: "Thu", time: "7–11 AM",  available: true  },
        { day: "Fri", time: "—",        available: false },
        { day: "Sat", time: "8AM–12PM", available: true  },
        { day: "Sun", time: "—",        available: false },
      ],
    },
    {
      id: 3,
      name: "Ananya Singh",
      specialty: "Yoga & Mobility",
      tags: ["yoga", "mobility", "recovery"],
      emoji: "🧘",
      bio: "500-hour RYT yoga teacher blending traditional Hatha with modern sports mobility science for athletes and beginners.",
      experience: "9 years",
      cert: "RYT-500 Certified",
      clients: "420+",
      availability: "available",
      schedule: [
        { day: "Mon", time: "6–8 AM",  available: true  },
        { day: "Tue", time: "6–8 AM",  available: true  },
        { day: "Wed", time: "6–8 AM",  available: true  },
        { day: "Thu", time: "6–8 AM",  available: true  },
        { day: "Fri", time: "6–8 AM",  available: true  },
        { day: "Sat", time: "—",       available: false },
        { day: "Sun", time: "8–10 AM", available: true  },
      ],
    },
    {
      id: 4,
      name: "Vikram Nair",
      specialty: "Functional Fitness & Cardio",
      tags: ["functional", "cardio", "running"],
      emoji: "🏃",
      bio: "Marathon runner and functional movement specialist. Expert at building performance through movement quality.",
      experience: "7 years",
      cert: "ACSM Certified",
      clients: "190+",
      availability: "busy",
      schedule: [
        { day: "Mon", time: "5–9 AM",  available: true  },
        { day: "Tue", time: "—",       available: false },
        { day: "Wed", time: "5–9 AM",  available: true  },
        { day: "Thu", time: "—",       available: false },
        { day: "Fri", time: "5–9 AM",  available: true  },
        { day: "Sat", time: "—",       available: false },
        { day: "Sun", time: "6–10 AM", available: true  },
      ],
    },
    {
      id: 5,
      name: "Simran Kaur",
      specialty: "Nutrition & Dietetics",
      tags: ["nutrition", "diet", "recomp"],
      emoji: "🥗",
      bio: "Registered dietitian specialising in sports nutrition and body recomposition. Author of the IronForge 12-week meal plan.",
      experience: "6 years",
      cert: "RD & Sports Nutrition Cert",
      clients: "310+",
      availability: "available",
      schedule: [
        { day: "Mon", time: "10AM–4PM", available: true  },
        { day: "Tue", time: "10AM–4PM", available: true  },
        { day: "Wed", time: "10AM–4PM", available: true  },
        { day: "Thu", time: "—",        available: false },
        { day: "Fri", time: "10AM–2PM", available: true  },
        { day: "Sat", time: "—",        available: false },
        { day: "Sun", time: "—",        available: false },
      ],
    },
    {
      id: 6,
      name: "Arjun Bose",
      specialty: "Calisthenics & Gymnastics",
      tags: ["calisthenics", "bodyweight", "gymnastics"],
      emoji: "🤸",
      bio: "Calisthenics athlete and former national gymnast. Specialises in bodyweight strength and advanced movement skills.",
      experience: "10 years",
      cert: "NASM Certified",
      clients: "280+",
      availability: "off",
      schedule: [
        { day: "Mon", time: "—",       available: false },
        { day: "Tue", time: "5–9 AM",  available: true  },
        { day: "Wed", time: "—",       available: false },
        { day: "Thu", time: "5–9 AM",  available: true  },
        { day: "Fri", time: "—",       available: false },
        { day: "Sat", time: "9AM–1PM", available: true  },
        { day: "Sun", time: "—",       available: false },
      ],
    },
  ];

  const availabilityLabel = {
    available: { text: "Available",    color: "#33cc66" },
    busy:      { text: "Fully Booked", color: "#ffaa00" },
    off:       { text: "Off Today",    color: "#666666" },
  };

  
  let activeFilter = "all";
  let expandedId   = null;
  function buildFilterBar() {
    const grid = document.querySelector(".trainers-grid");
    if (!grid) return;

    const filterBar = document.createElement("div");
    filterBar.className = "trainer-filter-bar";
    filterBar.innerHTML = `
      <div class="tf-filters">
        <button class="tf-btn active" data-filter="all">All Trainers</button>
        <button class="tf-btn" data-filter="strength">Strength</button>
        <button class="tf-btn" data-filter="cardio">Cardio / HIIT</button>
        <button class="tf-btn" data-filter="yoga">Yoga / Mobility</button>
        <button class="tf-btn" data-filter="nutrition">Nutrition</button>
        <button class="tf-btn" data-filter="available">Available Today</button>
      </div>
      <span class="tf-count">${trainers.length} TRAINERS</span>
    `;
    grid.parentElement.insertBefore(filterBar, grid);

    filterBar.querySelectorAll(".tf-btn").forEach(btn => {
      btn.addEventListener("click", () => {
       let buttons = filterBar.querySelectorAll(".tf-btn");

      buttons.forEach(function(button) {
      button.classList.remove("active");
    });
    btn.classList.add("active");
        activeFilter = btn.dataset.filter;
        renderTrainers();
        // update count
        const visible = getFiltered().length;
        filterBar.querySelector(".tf-count").textContent = `${visible} TRAINER${visible !== 1 ? "S" : ""}`;
      });
    });
  }


  function getFiltered() {
  if (activeFilter === "all") {
    return trainers;
  }
  if (activeFilter === "available") {
    return trainers.filter(function(trainer) {
      return trainer.availability === "available";
    });
  }
  var filterTags = {
    strength: ["strength", "powerlifting"],

    cardio: ["cardio", "hiit", "boxing", "functional", "running"],

    yoga: ["yoga", "mobility", "recovery"],

    nutrition: ["nutrition", "diet", "recomp"]
  };

  var selectedTags = filterTags[activeFilter];

  return trainers.filter(function(trainer) {
    return trainer.tags.some(function(tag) {
      return selectedTags.includes(tag);
    });

  });

}
function buildScheduleHTML(schedule) {
  var html = "";
  schedule.forEach(function(day) {
    var className = "";
    if (day.available) {
      className = "sched-on";
    } else {
      className = "sched-off";
    }
    html += `
      <div class="sched-cell ${className}">
        <span class="sched-day">${day.day}</span>
        <span class="sched-time">${day.time}</span>
      </div>
    `;

  });

  return html;

}

  function buildCardHTML(t) {
    const av = availabilityLabel[t.availability];
    const isExpanded = expandedId === t.id;
    return `
      <article class="trainer-card tc-dynamic" data-id="${t.id}">
        <div class="trainer-photo">${t.emoji}</div>
        <div class="trainer-info">
          <div class="tc-top">
            <div>
              <h3 class="trainer-name">${t.name}</h3>
              <span class="trainer-spec">${t.specialty}</span>
            </div>
            <span class="tc-availability" style="color:${av.color}; border-color:${av.color}">
              <span class="tc-dot" style="background:${av.color}"></span>${av.text}
            </span>
          </div>
          <p>${t.bio}</p>
          <ul>
            <li><span class="icon">🏆</span> ${t.experience} experience</li>
            <li><span class="icon">📜</span> ${t.cert}</li>
            <li><span class="icon">👥</span> ${t.clients} clients coached</li>
          </ul>

          <div class="tc-schedule-section ${isExpanded ? "tc-open" : ""}">
            <h4 class="tc-schedule-title">Weekly Schedule</h4>
            <div class="tc-week-grid">${buildScheduleHTML(t.schedule)}</div>
          </div>

          <button class="tc-toggle-btn" data-id="${t.id}">
            ${isExpanded ? "▲ Hide Schedule" : "▼ View Schedule"}
          </button>
        </div>
      </article>
    `;
  }

  function renderTrainers() {
    const grid = document.querySelector(".trainers-grid");
    if (!grid) return;
    const filtered = getFiltered();

    if (filtered.length === 0) {
      grid.innerHTML = `<p class="tc-empty">No trainers match this filter. Try another category.</p>`;
      return;
    }

    grid.innerHTML = filtered.map(buildCardHTML).join("");

    // Animate in
    grid.querySelectorAll(".tc-dynamic").forEach((card, i) => {
      card.style.opacity = "0";
      card.style.transform = "translateY(18px)";
      setTimeout(() => {
        card.style.transition = "opacity 0.3s ease, transform 0.3s ease";
        card.style.opacity = "1";
        card.style.transform = "none";
      }, i * 70);
    });

    grid.querySelectorAll(".tc-toggle-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = parseInt(btn.dataset.id, 10);
        expandedId = expandedId === id ? null : id;
        renderTrainers();
      });
    });
  }

  function startAvailabilitySimulator() {
    const statuses = ["available", "busy", "off"];
    setInterval(() => {
      const idx = Math.floor(Math.random() * trainers.length);
      const current = trainers[idx].availability;
      const options = statuses.filter(s => s !== current);
      trainers[idx].availability = options[Math.floor(Math.random() * options.length)];
      renderTrainers();
      showAvailabilityToast(trainers[idx]);
    }, 30000);
  }

  function showAvailabilityToast(trainer) {
    const existing = document.getElementById("av-toast");
    if (existing) existing.remove();
    const av = availabilityLabel[trainer.availability];
    const toast = document.createElement("div");
    toast.id = "av-toast";
    toast.textContent = `${trainer.emoji} ${trainer.name} is now ${av.text}`;
    toast.style.cssText = `
      position:fixed; bottom:28px; right:28px; z-index:9999;
      background:#222; border:1px solid ${av.color}; color:${av.color};
      padding:12px 20px; border-radius:6px; font-size:13px; font-weight:700;
      animation: fadeInErr 0.3s ease;
    `;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 4000);
  }

  function injectStyles() {
    const style = document.createElement("style");
    style.textContent = `
      /* Filter bar */
      .trainer-filter-bar {
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
        gap: 12px;
        margin-bottom: 28px;
      }
      .tf-filters { display: flex; gap: 6px; flex-wrap: wrap; }
      .tf-btn {
        font-size: 12px; font-weight: 700; letter-spacing: 1px;
        text-transform: uppercase; padding: 7px 14px;
        background: #222; border: 1px solid #333; border-radius: 4px;
        color: #888; cursor: pointer;
      }
      .tf-btn.active, .tf-btn:hover { color: #ff5500; border-color: #ff5500; background: #2a1500; }
      .tf-count { font-size: 13px; color: #555; font-weight: 600; letter-spacing: 1px; }

      /* Card top row */
      .tc-top {
        display: flex; justify-content: space-between;
        align-items: flex-start; flex-wrap: wrap; gap: 8px; margin-bottom: 6px;
      }
      .tc-availability {
        display: inline-flex; align-items: center; gap: 5px;
        font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px;
        padding: 3px 10px; border-radius: 20px; border: 1px solid; white-space: nowrap;
      }
      .tc-dot { width: 6px; height: 6px; border-radius: 50%; flex-shrink: 0; }

      /* Schedule section */
      .tc-schedule-section { max-height: 0; overflow: hidden; transition: max-height 0.35s ease; }
      .tc-schedule-section.tc-open { max-height: 200px; }
      .tc-schedule-title {
        font-size: 11px; font-weight: 700; letter-spacing: 2px;
        text-transform: uppercase; color: #666; margin: 14px 0 8px;
      }
      .tc-week-grid {
        display: grid; grid-template-columns: repeat(7, 1fr); gap: 4px;
      }
      .sched-cell {
        display: flex; flex-direction: column; align-items: center;
        padding: 6px 4px; border-radius: 5px; font-size: 10px;
        border: 1px solid transparent;
      }
      .sched-on  { background: #2a1500; border-color: #ff5500; }
      .sched-off { background: #1e1e1e; }
      .sched-day  { font-weight: 700; text-transform: uppercase; color: #888; margin-bottom: 3px; }
      .sched-on .sched-day { color: #ff5500; }
      .sched-time { font-size: 9px; text-align: center; line-height: 1.3; color: #aaa; }
      .sched-off .sched-time { color: #444; }

      /* Toggle button */
      .tc-toggle-btn {
        margin-top: 12px; background: none; border: 1px solid #444;
        color: #888; font-size: 11px; font-weight: 700; letter-spacing: 1px;
        text-transform: uppercase; padding: 6px 14px; border-radius: 4px; cursor: pointer;
      }
      .tc-toggle-btn:hover { border-color: #ff5500; color: #ff5500; }

      /* Empty state */
      .tc-empty { color: #666; font-size: 14px; padding: 40px 0; }

      @keyframes fadeInErr { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:none; } }
    `;
    document.head.appendChild(style);
  }

  function init() {
    injectStyles();
    buildFilterBar();
    renderTrainers();
    startAvailabilitySimulator();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

})();
