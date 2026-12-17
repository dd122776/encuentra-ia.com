/* Comunidad EncuentraIA: valoraciones sin correo; comentarios con enlace mágico. */
(async function () {
  const community = document.querySelector('[data-community-tool]');
  if (!community) return;

  const toolSlug = community.dataset.communityTool;
  const floating = document.querySelector('[data-community-float]');
  const status = community.querySelector('.tool-community__status');
  const authForm = community.querySelector('.tool-auth-form');
  const commentForm = community.querySelector('.tool-comment-form');
  const commentStatus = community.querySelector('.tool-comment-status');
  const commentLogin = community.querySelector('.tool-comment-login');
  const commentsSection = community.querySelector('.tool-community__comments');
  const ratingsPanel = community.querySelector('.tool-community__ratings');
  const ratings = { guide: null, tool: null, helpful: null };
  const localKey = `encuentraia-community-${toolSlug}`;
  const config = window.ENCUENTRAIA_SUPABASE || {
    url: 'https://fvgnzkepanznfhszdasp.supabase.co',
    anonKey: 'sb_publishable_sucPGYcPWclfSKdZurwbFg_1FFTJoOZ'
  };
  let client = null;
  let replyTo = null;

  const communityStats = document.createElement('p');
  communityStats.className = 'tool-community__stats';
  communityStats.hidden = true;
  ratingsPanel.append(communityStats);

  const commentIntro = commentsSection.querySelector(':scope > div > p');
  if (commentIntro) commentIntro.textContent = 'Accede con tu correo para comentar y responder. Tus aportaciones aparecerán al enviarlas.';
  if (commentLogin) commentLogin.textContent = 'Acceder para comentar';
  const authSubmit = authForm.querySelector('button[type="submit"]');
  if (authSubmit) authSubmit.textContent = 'Enviar enlace de acceso';

  const visitorId = (() => {
    const existing = localStorage.getItem('encuentraia-visitor-id');
    if (existing) return existing;
    const created = crypto.randomUUID();
    localStorage.setItem('encuentraia-visitor-id', created);
    return created;
  })();

  const commentList = document.createElement('section');
  commentList.className = 'tool-comment-list';
  commentList.hidden = true;
  const commentTitle = document.createElement('h3');
  commentTitle.className = 'tool-comment-list__title';
  commentTitle.textContent = 'Comentarios de la comunidad';
  const commentItems = document.createElement('div');
  commentItems.className = 'tool-comment-list__items';
  commentList.append(commentTitle, commentItems);
  commentsSection.append(commentList);

  const cancelReply = document.createElement('button');
  cancelReply.type = 'button';
  cancelReply.className = 'tool-comment-cancel';
  cancelReply.textContent = 'Cancelar respuesta';
  cancelReply.hidden = true;
  commentForm.append(cancelReply);

  function updateStars(kind, value) {
    community.querySelectorAll(`[data-rating-kind="${kind}"] [data-rating]`).forEach((button) => {
      button.classList.toggle('is-selected', Number(button.dataset.rating) <= value);
      button.setAttribute('aria-pressed', String(Number(button.dataset.rating) === value));
    });
  }

  function saveLocal() { localStorage.setItem(localKey, JSON.stringify(ratings)); }

  function people(count) { return count === 1 ? 'persona' : 'personas'; }

  async function loadStats() {
    const { data, error } = await client.rpc('get_community_stats', { p_tool_slug: toolSlug });
    if (error || !data || !data[0]) return;
    const stats = data[0];
    const helpful = Number(stats.helpful_count || 0);
    const raters = Number(stats.unique_raters_count || 0);
    communityStats.textContent = `${helpful} ${people(helpful)} han indicado que esta ficha les ha servido · ${raters} ${people(raters)} la han valorado.`;
    communityStats.hidden = false;
  }

  async function saveRating() {
    saveLocal();
    if (!client) { status.textContent = 'Gracias. Tu valoración se ha guardado en este dispositivo.'; return; }
    const payload = { tool_slug: toolSlug, visitor_id: visitorId };
    if (ratings.guide) payload.guide_rating = ratings.guide;
    if (ratings.tool) payload.tool_rating = ratings.tool;
    if (ratings.helpful !== null) payload.helpful = ratings.helpful;
    const { error } = await client.from('community_ratings').upsert(payload, { onConflict: 'tool_slug,visitor_id' });
    status.textContent = error ? 'Tu valoración se ha guardado en este dispositivo. Intentaremos sincronizarla más tarde.' : 'Gracias: tu valoración ayuda a mejorar esta ficha.';
    if (!error) await loadStats();
  }

  function openComments() {
    document.getElementById('comentarios').scrollIntoView({ behavior: 'smooth', block: 'center' });
    if (client) { authForm.hidden = false; setTimeout(() => authForm.elements.email.focus(), 350); }
    else commentStatus.textContent = 'El registro para comentar se está activando. Vuelve a intentarlo en unos minutos.';
  }

  function rate(kind) {
    document.querySelector(`[data-rating-kind="${kind}"]`).scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => community.querySelector(`[data-rating-kind="${kind}"] [data-rating="5"]`).focus(), 350);
  }

  function makeComment(comment, isReply) {
    const article = document.createElement('article');
    article.className = isReply ? 'tool-comment tool-comment--reply' : 'tool-comment';
    const meta = document.createElement('p');
    meta.className = 'tool-comment__meta';
    const date = new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(comment.created_at));
    meta.textContent = `${comment.display_name || 'Miembro'} · ${date}`;
    const body = document.createElement('p');
    body.className = 'tool-comment__body';
    body.textContent = comment.body;
    const reply = document.createElement('button');
    reply.type = 'button';
    reply.className = 'tool-comment__reply';
    reply.dataset.replyTo = comment.id;
    reply.dataset.replyName = comment.display_name || 'Miembro';
    reply.textContent = 'Responder';
    article.append(meta, body, reply);
    return article;
  }

  function renderComments(rows) {
    commentItems.replaceChildren();
    commentList.hidden = false;
    if (!rows.length) {
      const empty = document.createElement('p');
      empty.className = 'tool-comment-list__empty';
      empty.textContent = 'Aún no hay comentarios aprobados. Sé la primera persona en compartir tu experiencia.';
      commentItems.append(empty);
      return;
    }
    const replies = new Map();
    const roots = [];
    rows.forEach((row) => {
      if (row.parent_id) {
        if (!replies.has(row.parent_id)) replies.set(row.parent_id, []);
        replies.get(row.parent_id).push(row);
      } else roots.push(row);
    });
    roots.reverse().forEach((row) => {
      const thread = document.createElement('div');
      thread.className = 'tool-comment-thread';
      thread.append(makeComment(row, false));
      const children = replies.get(row.id) || [];
      if (children.length) {
        const replyList = document.createElement('div');
        replyList.className = 'tool-comment-replies';
        children.forEach((child) => replyList.append(makeComment(child, true)));
        thread.append(replyList);
      }
      commentItems.append(thread);
    });
  }

  async function loadComments() {
    const { data, error } = await client.from('community_comments')
      .select('id, parent_id, display_name, body, created_at')
      .eq('tool_slug', toolSlug).eq('status', 'published').order('created_at', { ascending: true }).limit(100);
    if (!error) renderComments(data || []);
  }

  const previous = JSON.parse(localStorage.getItem(localKey) || 'null');
  if (previous) {
    Object.assign(ratings, previous);
    if (ratings.guide) updateStars('guide', ratings.guide);
    if (ratings.tool) updateStars('tool', ratings.tool);
  }

  community.addEventListener('click', (event) => {
    const star = event.target.closest('[data-rating]');
    if (!star) return;
    const kind = star.closest('[data-rating-kind]').dataset.ratingKind;
    ratings[kind] = Number(star.dataset.rating);
    updateStars(kind, ratings[kind]);
    saveRating();
  });

  document.querySelectorAll('[data-community-action]').forEach((button) => button.addEventListener('click', () => {
    const action = button.dataset.communityAction;
    if (action === 'helpful') { ratings.helpful = true; saveRating(); if (floating) floating.classList.add('is-dismissed'); }
    if (action === 'guide') rate('guide');
    if (action === 'question') openComments();
  }));

  if (!config?.url || !config?.anonKey) return;
  const { createClient } = await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm');
  client = createClient(config.url, config.anonKey);
  const { data: { session } } = await client.auth.getSession();
  await loadStats();
  await loadComments();
  if (session) {
    commentLogin.hidden = true;
    commentForm.hidden = false;
    commentStatus.textContent = 'Sesión verificada. Tu comentario se publicará al enviarlo.';
  }

  authForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const email = authForm.elements.email.value.trim();
    const redirectTo = `${location.origin}${location.pathname}#comentarios`;
    const { error } = await client.auth.signInWithOtp({ email, options: { emailRedirectTo: redirectTo } });
    commentStatus.textContent = error ? 'No hemos podido enviar el enlace. Revisa el correo e inténtalo de nuevo.' : 'Revisa tu correo: te hemos enviado un enlace seguro para comentar.';
  });

  commentItems.addEventListener('click', (event) => {
    const button = event.target.closest('[data-reply-to]');
    if (!button) return;
    replyTo = button.dataset.replyTo;
    cancelReply.hidden = false;
    commentStatus.textContent = `Respondiendo a ${button.dataset.replyName}. Tu respuesta se publicará al enviarla.`;
    commentForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => commentForm.elements.comment.focus(), 350);
  });

  cancelReply.addEventListener('click', () => {
    replyTo = null;
    cancelReply.hidden = true;
    commentStatus.textContent = 'Escribirás un comentario nuevo. Se publicará al enviarlo.';
  });

  commentForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const { data: { user } } = await client.auth.getUser();
    if (!user) { openComments(); return; }
    const displayName = commentForm.elements.displayName.value.trim();
    const body = commentForm.elements.comment.value.trim();
    const profile = await client.from('community_profiles').upsert({ id: user.id, display_name: displayName });
    const payload = { tool_slug: toolSlug, author_id: user.id, display_name: displayName, body };
    if (replyTo) payload.parent_id = replyTo;
    const comment = profile.error ? profile : await client.from('community_comments').insert(payload);
    if (comment.error) { commentStatus.textContent = 'No hemos podido enviar tu comentario. Inténtalo de nuevo.'; return; }
    commentForm.reset();
    replyTo = null;
    cancelReply.hidden = true;
    commentStatus.textContent = 'Gracias. Tu comentario ya está publicado.';
    await loadComments();
  });
})();
