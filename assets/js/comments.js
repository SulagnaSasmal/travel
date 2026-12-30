// Sends a comment to api/comment.js in the portfolio repository, which emails it to Sulagna for approval.
(function () {
  'use strict';
  var form = document.getElementById('comment-form');
  if (!form) return;
  var status = document.getElementById('comment-status');
  var button = form.querySelector('[type="submit"]');
  form.hidden = false;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (button.disabled) return;
    var fields = { page: form.dataset.page };
    new FormData(form).forEach(function (value, key) { fields[key] = value; });
    if (!fields.name.trim() || !fields.comment.trim()) {
      status.textContent = 'Please add your name and a comment.';
      return;
    }
    var timeout = new AbortController();
    var timer = setTimeout(function () { timeout.abort(); }, 15000);
    button.disabled = true;
    status.textContent = 'Sending…';
    fetch('https://sulagnasasmal-site.vercel.app/api/comment', {
      signal: timeout.signal,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(fields)
    }).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      form.reset();
      status.textContent = 'Thank you. I’ll read your comment and add it here soon.';
      if (window.gtag) window.gtag('event', 'comment_sent');
    }).catch(function (err) {
      status.textContent = err.message === '429'
        ? 'You’ve sent a few comments already. Please try again in ten minutes.'
        : 'That didn’t send. Your comment is still here, so please try again in a minute.';
    }).finally(function () { clearTimeout(timer); button.disabled = false; });
  });
}());
