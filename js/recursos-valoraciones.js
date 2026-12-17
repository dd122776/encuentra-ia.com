/* Valoraciones anónimas para guías y colecciones de EncuentraIA. */
(async function () {
  const cards = [...document.querySelectorAll('[data-resource-rating]')];
  if (!cards.length) return;
  const config = window.ENCUENTRAIA_SUPABASE || {
    url: 'https://fvgnzkepanznfhszdasp.supabase.co',
    anonKey: 'sb_publishable_sucPGYcPWclfSKdZurwbFg_1FFTJoOZ'
  };
  const visitorId = (() => {
    const existing = localStorage.getItem('encuentraia-visitor-id');
    if (existing) return existing;
    const created = crypto.randomUUID();
    localStorage.setItem('encuentraia-visitor-id', created);
    return created;
  })();
  if (!config.url || !config.anonKey) return;
  const { createClient } = await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm');
  const client = createClient(config.url, config.anonKey);

  async function refresh(card, slug) {
    const { data, error } = await client.rpc('get_community_stats', { p_tool_slug: slug });
    if (error || !data?.[0]) return;
    const stats = data[0];
    const helpful = Number(stats.helpful_count || 0);
    const raters = Number(stats.unique_raters_count || 0);
    card.querySelector('.resource-rating__stats').textContent = `${helpful} ${helpful === 1 ? 'persona dice' : 'personas dicen'} que le ha servido · ${raters} ${raters === 1 ? 'valoración' : 'valoraciones'}`;
  }

  cards.forEach((card) => {
    const slug = card.dataset.resourceRating;
    const label = card.dataset.resourceTitle || 'este recurso';
    card.insertAdjacentHTML('beforeend', `<div class="resource-rating"><p>¿Te ha sido útil ${label}?</p><div class="resource-rating__actions"><button type="button" data-helpful="true">👍 Sí, me ha servido</button><button type="button" data-helpful="false">👎 Aún no</button></div><div class="resource-rating__stars" aria-label="Valora este recurso de 1 a 5 estrellas">${[1,2,3,4,5].map((n) => `<button type="button" data-score="${n}" aria-label="${n} estrellas">★</button>`).join('')}</div><p class="resource-rating__stats" aria-live="polite"></p></div>`);
    const message = document.createElement('p');
    message.className = 'resource-rating__message';
    card.querySelector('.resource-rating').append(message);
    refresh(card, slug);

    card.addEventListener('click', async (event) => {
      const button = event.target.closest('[data-helpful],[data-score]');
      if (!button) return;
      const payload = { tool_slug: slug, visitor_id: visitorId };
      if (button.dataset.helpful) payload.helpful = button.dataset.helpful === 'true';
      if (button.dataset.score) {
        payload.guide_rating = Number(button.dataset.score);
        card.querySelectorAll('[data-score]').forEach((star) => star.classList.toggle('is-selected', Number(star.dataset.score) <= payload.guide_rating));
      }
      const { error } = await client.from('community_ratings').upsert(payload, { onConflict: 'tool_slug,visitor_id' });
      message.textContent = error ? 'No se ha podido guardar ahora. Inténtalo de nuevo.' : 'Gracias por tu valoración.';
      if (!error) refresh(card, slug);
    });
  });
})();
