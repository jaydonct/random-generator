category || 'Lainnya';
  if (catA !== catB) return catA.localeCompare(catB);
  return a.name.localeCompare(b.name);
  });
  
  // Render all tools
  const container = document.getElementById('tools-container');
  window.RG_TOOLS.forEach(tool => {
  container.appendChild(renderToolCard(tool));
  });
  
  // Update UI
  updateCategoryFilter();
  updateTotalTools();
  setupTheme();
  setupFavorites();
  setupCopyButtons();
  setupGenerateButtons();
  
  // Setup event listeners
  document.getElementById('search-input').addEventListener('input', filterTools);
  document.getElementById('category-filter').addEventListener('change', filterTools);
  
  // Initial filter
  filterTools();
}

// Run when DOM is ready
domReady(init);
