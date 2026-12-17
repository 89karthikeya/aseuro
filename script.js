document.addEventListener("DOMContentLoaded", () => {
  // Mobile nav toggle
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Live IST clock for InfoWidget
  const clockEl = document.getElementById("istClock");
  function updateClock() {
    if (!clockEl) return;
    clockEl.textContent = new Date().toLocaleTimeString("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  }
  updateClock();
  setInterval(updateClock, 30000);

  // Apple segmented control filter for skills
  const segButtons = document.querySelectorAll(".seg-btn");
  const skillBlocks = document.querySelectorAll(".skill-block");

  segButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.filter;

      segButtons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      skillBlocks.forEach((block) => {
        const matches = target === "all" || block.dataset.category === target;
        block.classList.toggle("hidden", !matches);
      });
    });
  });

  // Copy email button
  const copyBtn = document.getElementById("copyEmailBtn");
  if (copyBtn) {
    const originalText = copyBtn.textContent.trim();
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.dataset.email || "luckyoct16@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = "Copied: " + email;
        setTimeout(() => {
          copyBtn.textContent = originalText;
        }, 2000);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }
});
