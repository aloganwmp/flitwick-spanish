(() => {
  const attach = () => {
    document.querySelectorAll('#forms > div').forEach(card => {
      const form = card.querySelector('strong');
      if (!form) return;
      form.style.color = 'transparent';
      form.style.userSelect = 'none';
      form.dataset.answer = form.textContent;
      form.textContent = 'Click to reveal';
      form.style.color = '#7850b5';
      form.style.fontSize = '.78rem';
      card.style.cursor = 'pointer';
      card.onclick = () => {
        form.textContent = form.dataset.answer;
        form.style.color = '';
        form.style.fontSize = '';
        card.style.cursor = 'default';
        card.onclick = null;
      };
    });
  };
  attach();
})();
