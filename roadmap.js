// ==================== Roadmap Data Management ====================
const ROADMAP_KEY = 'pocmaster_roadmap_kubernetes';

class RoadmapManager {
  constructor() {
    this.data = this.loadData();
  }

  loadData() {
    const stored = localStorage.getItem(ROADMAP_KEY);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        console.error('Error parsing stored data:', e);
      }
    }
    // Sections 1 à 8 (GitOps inclus) marquées comme terminées par défaut
    const defaultSections = {};
    for (let i = 0; i <= 7; i++) {
      defaultSections[i] = { completed: true };
    }
    return { sections: defaultSections };
  }

  saveData() {
    localStorage.setItem(ROADMAP_KEY, JSON.stringify(this.data));
    this.exportJSON();
  }

  markSectionDone(sectionId) {
    if (!this.data.sections[sectionId]) {
      this.data.sections[sectionId] = {};
    }
    this.data.sections[sectionId].completed = !this.data.sections[sectionId].completed;
    this.data.lastModified = new Date().toISOString();
    this.saveData();
  }

  isSectionCompleted(sectionId) {
    return this.data.sections[sectionId] && this.data.sections[sectionId].completed;
  }

  exportJSON() {
    const jsonStr = JSON.stringify(this.data, null, 2);
    console.log('Roadmap Data:', jsonStr);
    // Optionally save to file
    this.downloadJSON(jsonStr);
  }

  downloadJSON(jsonStr) {
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/json;charset=utf-8,' + encodeURIComponent(jsonStr));
    element.setAttribute('download', `pocmaster-roadmap-${new Date().toISOString().split('T')[0]}.json`);
    element.style.display = 'none';
    document.body.appendChild(element);
    // Uncomment to auto-download:
    // element.click();
    document.body.removeChild(element);
  }
}

// ==================== Roadmap Collapsible Logic ====================
const roadmapManager = new RoadmapManager();

document.addEventListener('DOMContentLoaded', function() {
  const sectionHeaders = document.querySelectorAll('.section-header');
  const subsectionHeaders = document.querySelectorAll('.subsection-header');
  const markDoneButtons = document.querySelectorAll('.btn-mark-done');

  // Load saved state
  sectionHeaders.forEach(header => {
    const sectionIndex = header.getAttribute('data-section');
    if (roadmapManager.isSectionCompleted(sectionIndex)) {
      header.classList.add('completed');
      const btn = header.querySelector('.btn-mark-done');
      if (btn) {
        btn.classList.add('marked');
      }
    }
  });

  // Section Toggle Logic (Free accordion - multiple can be open)
  sectionHeaders.forEach(header => {
    header.addEventListener('click', function(e) {
      if (e.target.closest('.btn-mark-done')) {
        return;
      }
      const sectionIndex = this.getAttribute('data-section');
      const content = document.querySelector(`.section-content[data-section="${sectionIndex}"]`);
      
      if (content) {
        content.classList.toggle('collapsed');
        this.classList.toggle('collapsed');
      }
    });
  });

  // Mark Done Button Logic
  markDoneButtons.forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.stopPropagation();
      const sectionIndex = this.getAttribute('data-section');
      const header = document.querySelector(`.section-header[data-section="${sectionIndex}"]`);
      
      roadmapManager.markSectionDone(sectionIndex);
      
      this.classList.toggle('marked');
      header.classList.toggle('completed');
    });
  });

  // Subsection Toggle Logic (Details expand/collapse)
  subsectionHeaders.forEach(header => {
    header.addEventListener('click', function() {
      const itemIndex = this.getAttribute('data-item');
      const details = document.querySelector(`.item-details[data-item="${itemIndex}"]`);
      
      if (details) {
        details.classList.toggle('collapsed');
      }
    });
  });

  // Initialize: All sections open by default, all details closed
  sectionHeaders.forEach(header => {
    const sectionIndex = header.getAttribute('data-section');
    const content = document.querySelector(`.section-content[data-section="${sectionIndex}"]`);
    if (content) {
      content.classList.remove('collapsed');
      header.classList.remove('collapsed');
    }
  });

  subsectionHeaders.forEach(header => {
    const itemIndex = header.getAttribute('data-item');
    const details = document.querySelector(`.item-details[data-item="${itemIndex}"]`);
    if (details) {
      details.classList.add('collapsed');
    }
  });

  // Export data on page unload
  window.addEventListener('beforeunload', function() {
    roadmapManager.exportJSON();
  });
});
