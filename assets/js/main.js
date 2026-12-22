const input = document.querySelector('#search');
input.addEventListener('input', () => {
  const query = input.value.trim().toLowerCase();
  let count = 0;
  document.querySelectorAll('#catalog section').forEach(section => {
    let visible = 0;
    section.querySelectorAll('li').forEach(item => {
      item.hidden = !item.dataset.search.toLowerCase().includes(query);
      if (!item.hidden) visible++;
    });
    section.hidden = visible === 0;
    count += visible;
  });
  document.querySelector('#empty').hidden = count !== 0;
});