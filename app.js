// ==================== Main App Logic ====================
document.addEventListener('DOMContentLoaded', function() {
  // Setup event listeners for welcome screen
  const roadmapCards = document.querySelectorAll('.roadmap-card');
  roadmapCards.forEach(card => {
    card.addEventListener('click', function(e) {
      e.preventDefault();
      const href = this.getAttribute('href');
      if (href) {
        window.location.href = href;
      }
    });
  });
});
