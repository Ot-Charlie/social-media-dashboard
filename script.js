document.addEventListener('DOMContentLoaded', function() {
  const toggle = document.getElementById('toggle-dark-mode');
  const body = document.body; // Target the <body> element

  // Function to set the mode
  function setMode(isDark) {
    if (isDark) {
      body.classList.add('dark-mode');
    } else {
      body.classList.remove('dark-mode');
    }
  }

  // 1. Initial Load: Check if a preference is saved (Optional, but recommended)
  const savedMode = localStorage.getItem('theme');
  if (savedMode === 'dark') {
    toggle.checked = true; // Set the toggle button state
    setMode(true);        // Apply the dark mode class
  }

  // 2. Event Listener: Toggle the class when the button changes
  toggle.addEventListener('change', function() {
    const isChecked = this.checked;
    setMode(isChecked);
    
    // Save the preference to local storage
    localStorage.setItem('theme', isChecked ? 'dark' : 'light');
  });
});