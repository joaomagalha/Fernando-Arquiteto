const auditImage = document.getElementById('audit-parallax-img');
  const auditSection = document.querySelector('.audit-section');

  function updateAuditParallax() {
    if (!auditImage || !auditSection) return;

    const rect = auditSection.getBoundingClientRect();
    const viewportHeight = window.innerHeight;

    const progress = (viewportHeight - rect.top) / (viewportHeight + rect.height);
    const clamped = Math.max(0, Math.min(1, progress));

    const translateY = (clamped - 0.5) * 120;

    auditImage.style.transform = `translate3d(0, ${translateY}px, 0) scale(1.12)`;
  }

  window.addEventListener('scroll', updateAuditParallax, { passive: true });
  window.addEventListener('resize', updateAuditParallax);
  updateAuditParallax();