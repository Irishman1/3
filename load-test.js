async function startTest() {
  const results = document.getElementById('results');
  const button = document.querySelector('button[onclick="startTest()"]');
  
  button.disabled = true;
  button.textContent = 'Тестирование...';
  results.innerHTML = '<p>⏳ Выполняется тест, подождите...</p>';

  const url = window.location.href;
  const requests = 20;
  const times = [];
  const statuses = [];

  for (let i = 0; i < requests; i++) {
    const start = performance.now();
    try {
      const res = await fetch(url, { cache: 'no-store' });
      times.push(performance.now() - start);
      statuses.push(res.status);
    } catch (e) {
      times.push(null);
      statuses.push('error');
    }

    // прогресс
    results.innerHTML = `<p>⏳ Запрос ${i + 1} из ${requests}...</p>`;
  }

  const validTimes = times.filter(t => t !== null);
  const errors = times.length - validTimes.length;
  const avg = (validTimes.reduce((a, b) => a + b, 0) / validTimes.length).toFixed(0);
  const min = Math.min(...validTimes).toFixed(0);
  const max = Math.max(...validTimes).toFixed(0);

  let verdict = '';
  if (avg < 500) verdict = '✅ Сайт працює швидко';
  else if (avg < 1500) verdict = '⚠️ Середній час відповіді, є куди покращувати';
  else verdict = '❌ Сайт працює повільно, потрібна оптимізація';

  results.innerHTML = `
    <hr>
    <p>📊 <b>Результати тесту</b></p>
    <p>✅ Успішних запитів: ${validTimes.length}</p>
    <p>❌ Помилок: ${errors}</p>
    <p>⚡ Середній час: <b>${avg} мс</b></p>
    <p>🟢 Мінімум: ${min} мс</p>
    <p>🔴 Максимум: ${max} мс</p>
    <hr>
    <p>${verdict}</p>
  `;

  button.disabled = false;
  button.textContent = 'Запустити тест знову';
}
