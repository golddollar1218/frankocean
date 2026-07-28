const CA = "";

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const el = document.createElement("textarea");
    el.value = text;
    el.setAttribute("readonly", "");
    el.style.position = "absolute";
    el.style.left = "-9999px";
    document.body.appendChild(el);
    el.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(el);
    return ok;
  }
}

function wireCopyButtons() {
  document.querySelectorAll("[data-ca]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = (btn.getAttribute("data-ca") || CA).trim();
      if (!value) return;
      const ok = await copyText(value);
      const original = btn.textContent;
      btn.textContent = ok ? "Copied" : "Failed";
      btn.disabled = true;
      setTimeout(() => {
        btn.textContent = original;
        btn.disabled = false;
      }, 1400);
    });
  });
}

function revealOnScroll() {
  const nodes = document.querySelectorAll(
    ".about-timeline, .mascot-frame, .buy-heading, .buy-steps, .rep, .ca-box, .chart-shell, .token-meta, .x-card, .tiktok-shell, .watch-copy"
  );
  if (!("IntersectionObserver" in window)) return;

  nodes.forEach((n) => {
    n.style.opacity = "0";
    n.style.transform = "translateY(20px)";
    n.style.transition =
      "opacity 0.65s cubic-bezier(0.2,0.9,0.2,1), transform 0.65s cubic-bezier(0.2,0.9,0.2,1)";
  });

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
        io.unobserve(entry.target);
      });
    },
    { threshold: 0.12 }
  );

  nodes.forEach((n) => io.observe(n));
}

document.addEventListener("DOMContentLoaded", () => {
  wireCopyButtons();
  revealOnScroll();
});
