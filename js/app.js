// Random Generator All-in-One - App Core
// Kontrak global untuk semua tool
window.RG_TOOLS = window.RG_TOOLS || [];

// Helper global untuk tool
window.RG = {
  // Random integer [min, max] (inclusive)
  randInt: function(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
  },

  // Pick random element from array
  pick: function(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
  },

  // Shuffle array (Fisher-Yates)
  shuffle: function(arr) {
  const result = [...arr];
  for (let i = result.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
  },

  // Cryptographically secure random integer [0, maxExclusive)
  cryptoInt: function(maxExclusive) {
  const buf = new Uint32Array(1);
  window.crypto.getRandomValues(buf);
  return buf[0] % maxExclusive;
  },

  // Sample n unique elements from array
  sample: function(arr, n) {
  const shuffled = this.shuffle([...arr]);
  return shuffled.slice(0, Math.min(n, shuffled.length));
  },

  // Generate UUID v4
  uuidv4: function() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
  const r = (Math.random() * 16) | 0;
  const v = c === 'x' ? r : (r & 0x3) | 0x8;
  return v.toString(16);
  });
  },

  // Crypto-secure UUID v4
  cryptoUuidv4: async function() {
  const bytes = new Uint8Array(16);
  window.crypto.getRandomValues(bytes);
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  return Array.from(bytes).map(b => b.toString(16).padStart(2, '0')).join('');
  }
};

// DOM ready
function domReady(callback) {
  if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', callback);
  } else {
  callback();
  }
}

// Format number with locale
function formatNumber(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

// Escape HTML
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Render tool card
function renderToolCard(tool) {
  const card = document.createElement('div');
  card.className = 'tool-card';
  card.dataset.category = tool.category || 'Lainnya';
  card.dataset.search = (tool.name + ' ' + tool.desc + ' ' + (tool.category || '')).toLowerCase();
  
  const inputsHtml = tool.inputs ? tool.inputs.map(input => {
  const inputId = `input-${tool.id}-${input.key}`;
  let inputElement;
  
  switch (input.type) {
  case 'textarea':
  inputElement = `<textarea id="${inputId}" placeholder="${input.label}" ${input.default !== undefined ? `value="${escapeHtml(input.default)}"` : ''}></textarea>`;
  break;
  case 'select':
  const optionsHtml = (input.options || []).map(opt => {
  const value = (opt !== null && typeof opt === 'object') ? opt.value : opt;
  const label = (opt !== null && typeof opt === 'object') ? (opt.label !== undefined ? opt.label : opt.value) : opt;
  return `<option value="${escapeHtml(String(value))}" ${String(value) === String(input.default) ? 'selected' : ''}>${escapeHtml(String(label))}</option>`;
  }).join('');
  inputElement = `<select id="${inputId}">${optionsHtml}</select>`;
  break;
  case 'number':
  inputElement = `<input type="number" id="${inputId}" placeholder="${input.label}" ${input.default !== undefined ? `value="${input.default}"` : ''}>`;
  break;
  default: // text
  inputElement = `<input type="text" id="${inputId}" placeholder="${input.label}" ${input.default !== undefined ? `value="${escapeHtml(input.default)}"` : ''}>`;
  }
  
  return `
  <div class="input-group">
  <label for="${inputId}">${input.label}</label>
  ${inputElement}
  </div>
  `;
  }).join('') : '';
  
  const resultId = `result-${tool.id}`;
  
  card.innerHTML = `
  <div class="category">${tool.category || 'Lainnya'}</div>
  <h3>${tool.name}</h3>
  <p class="desc">${tool.desc}</p>
  ${inputsHtml ? `<div class="inputs">${inputsHtml}</div>` : ''}
  <div class="actions">
  <button class="primary generate-btn" data-tool-id="${tool.id}">Generate</button>
  <button class="secondary copy-btn" data-result-id="${resultId}" disabled>Copy</button>
  <button class="secondary fav-btn" data-tool-id="${tool.id}">⭐ Favorit</button>
  </div>
  <div id="${resultId}" class="result"></div>
  `;
  
  return card;
}

// Generate result
async function generateResult(tool) {
  const inputs = {};
  
  if (tool.inputs) {
  for (const input of tool.inputs) {
  const inputId = `input-${tool.id}-${input.key}`;
  const element = document.getElementById(inputId);
  if (element) {
  if (input.type === 'number') {
  inputs[input.key] = parseFloat(element.value) || 0;
  } else if (input.type === 'select') {
  inputs[input.key] = element.value;
  } else {
  inputs[input.key] = element.value;
  }
  }
  }
  }
  
  try {
  const result = await tool.generate(inputs);
  return result;
  } catch (error) {
  console.error('Error generating result:', error);
  return `Error: ${error.message}`;
  }
}

// Update category filter
function updateCategoryFilter() {
  const categories = new Set;
  window.RG_TOOLS.forEach(tool => {
  categories.add(tool.category || 'Lainnya');
  });
  
  const filter = document.getElementById('category-filter');
  const currentValue = filter.value;
  
  filter.innerHTML = '<option value="">Semua Kategori</option>';
  
  Array.from(categories).sort().forEach(cat => {
  const option = document.createElement('option');
  option.value = cat;
  option.textContent = cat;
  if (cat === currentValue) option.selected = true;
  filter.appendChild(option);
  });
}

// Filter tools
function filterTools() {
  const searchTerm = document.getElementById('search-input').value.toLowerCase();
  const category = document.getElementById('category-filter').value;
  
  document.querySelectorAll('.tool-card').forEach(card => {
  const searchMatch = !searchTerm || card.dataset.search.includes(searchTerm);
  const categoryMatch = !category || card.dataset.category === category;
  card.style.display = searchMatch && categoryMatch ? '' : 'none';
  });
}

// Update total tools count
function updateTotalTools() {
  const count = window.RG_TOOLS.length;
  document.getElementById('total-tools').textContent = `${formatNumber(count)} tool tersedia`;
}

// Theme toggle
function setupTheme() {
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const savedTheme = localStorage.getItem('rg-theme');
  const theme = savedTheme || (prefersDark ? 'dark' : 'light');
  document.documentElement.setAttribute('data-theme', theme);
  
  document.getElementById('theme-btn').addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('rg-theme', next);
  });
}

// Favorites
function setupFavorites() {
  const favs = JSON.parse(localStorage.getItem('rg-favorites') || '[]');
  
  document.querySelectorAll('.fav-btn').forEach(btn => {
  const toolId = btn.dataset.toolId;
  btn.addEventListener('click', () => {
  const index = favs.indexOf(toolId);
  if (index > -1) {
  favs.splice(index, 1);
  btn.textContent = '⭐ Favorit';
  } else {
  favs.push(toolId);
  btn.textContent = '⭐ Favorit (✓)';
  }
  localStorage.setItem('rg-favorites', JSON.stringify(favs));
  });
  
  if (favs.includes(toolId)) {
  btn.textContent = '⭐ Favorit (✓)';
  }
  });
}

// Copy to clipboard
function setupCopyButtons() {
  document.querySelectorAll('.copy-btn').forEach(btn => {
  btn.addEventListener('click', () => {
  const resultId = btn.dataset.resultId;
  const resultElement = document.getElementById(resultId);
  if (resultElement && resultElement.textContent) {
  navigator.clipboard.writeText(resultElement.textContent)
  .then(() => {
  const originalText = btn.textContent;
  btn.textContent = '✓ Copied!';
  setTimeout(() => {
  btn.textContent = originalText;
  }, 2000);
  })
  .catch(err => {
  console.error('Copy failed:', err);
  btn.textContent = '✗ Gagal';
  setTimeout(() => {
  btn.textContent = 'Copy';
  }, 2000);
  });
  }
  });
  });
}

// Generate buttons
function setupGenerateButtons() {
  document.querySelectorAll('.generate-btn').forEach(btn => {
  btn.addEventListener('click', async () => {
  const toolId = btn.dataset.toolId;
  const tool = window.RG_TOOLS.find(t => t.id === toolId);
  const resultId = `result-${toolId}`;
  const resultElement = document.getElementById(resultId);
  const copyBtn = document.querySelector(`.copy-btn[data-result-id="${resultId}"]`);
  
  if (!tool || !resultElement) return;
  
  btn.disabled = true;
  btn.textContent = 'Generating...';
  copyBtn.disabled = true;
  
  try {
  const result = await generateResult(tool);
  resultElement.textContent = result;
  copyBtn.disabled = resultElement.textContent.trim() === '';
  } catch (error) {
  resultElement.textContent = `Error: ${error.message}`;
  } finally {
  btn.disabled = false;
  btn.textContent = 'Generate';
  }
  });
  });
}

// Main init
function init() {
  // Sort tools by category then name
  window.RG_TOOLS.sort((a, b) => {
  const catA = a.category || 'Lainnya';
  const catB = b.category || 'Lainnya';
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
