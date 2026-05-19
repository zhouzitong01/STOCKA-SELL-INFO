const tabs = document.querySelectorAll(".tab");
    const scenes = document.querySelectorAll(".scene");

    tabs.forEach(tab => {
      tab.addEventListener("click", () => {
        tabs.forEach(item => item.classList.remove("active"));
        scenes.forEach(scene => scene.classList.remove("active"));
        tab.classList.add("active");
        document.getElementById(tab.dataset.tab).classList.add("active");
      });
    });

    // Mobile friendly: collapse FAQ-like visual effects are not used, but keep gentle feedback
    const cards = document.querySelectorAll(".soft-sm, .soft");
    cards.forEach(card => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty("--mx", x + "px");
        card.style.setProperty("--my", y + "px");
      });
    });