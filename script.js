(() => {
  const body = document.body;
  const heroBanner = document.getElementById("heroBanner");
  const replayBtn = document.getElementById("replayBtn");
  const tabButtons = Array.from(document.querySelectorAll(".tab-btn"));
  const tabPanels = Array.from(document.querySelectorAll(".tab-panel"));

  const INTRO_DELAY_MS = 1150;
  let introTimer = null;

  function revealSite() {
    if (!body.classList.contains("is-intro")) return;
    clearTimeout(introTimer);
    body.classList.remove("is-intro");
    body.classList.add("is-ready");
  }

  function startIntro() {
    clearTimeout(introTimer);
    window.scrollTo({ top: 0, behavior: "instant" });
    body.classList.remove("is-ready");
    body.classList.add("is-intro");
    introTimer = window.setTimeout(revealSite, INTRO_DELAY_MS);
  }

  function activateTab(tabName, updateHash = true) {
    const targetExists = tabButtons.some((btn) => btn.dataset.tab === tabName);
    if (!targetExists) return;

    tabButtons.forEach((btn) => {
      const isActive = btn.dataset.tab === tabName;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });

    tabPanels.forEach((panel) => {
      const isActive = panel.id === `panel-${tabName}`;
      panel.classList.toggle("is-active", isActive);
      panel.hidden = !isActive;
    });

    if (updateHash && window.location.hash !== `#${tabName}`) {
      history.replaceState(null, "", `#${tabName}`);
    }
  }

  // Переключение вкладок по клику
  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activateTab(btn.dataset.tab);
    });
  });

  // Клик по стартовой картинке сразу поднимает её в положение баннера
  heroBanner.addEventListener("click", (event) => {
    if (event.target === replayBtn) return;
    if (body.classList.contains("is-intro")) {
      revealSite();
    }
  });

  // Повтор вступительной анимации по кнопке ↻
  replayBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    startIntro();
  });

  // Нажатие клавиши на экране приветствия тоже запускает подъём баннера
  window.addEventListener("keydown", () => {
    if (body.classList.contains("is-intro")) {
      revealSite();
    }
  });

  // Поддержка прямых ссылок на вкладки (#home, #news, #patients)
  window.addEventListener("hashchange", () => {
    const hashTab = window.location.hash.replace("#", "");
    if (hashTab) activateTab(hashTab, false);
  });

  const initialHash = window.location.hash.replace("#", "");
  if (initialHash) {
    activateTab(initialHash, false);
  }

  // Автоматический подъём картинки после короткой паузы при загрузке
  introTimer = window.setTimeout(revealSite, INTRO_DELAY_MS);
})();
