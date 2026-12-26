// Envía los formularios de propuesta por correo mediante FormSubmit (https://formsubmit.co).
// El primer envío genera un correo de activación que debe confirmarse una sola vez.
(() => {
  const MAIL = 'info@continentalconsulting.org';
  const WHATSAPP = '595981123207';
  const TEXT = {
    es: { sending: 'Enviando…', ok: 'Gracias. Recibimos su solicitud y le responderemos por correo electrónico.', fail: 'No pudimos enviar la solicitud. Sus datos siguen en el formulario. Puede enviarla por:', mail: 'correo electrónico' },
    en: { sending: 'Sending…', ok: 'Thank you. We have received your request and will reply by email.', fail: 'We could not send your request. Your details are still in the form. You can send it by:', mail: 'email' },
    pt: { sending: 'Enviando…', ok: 'Obrigado. Recebemos sua solicitação e responderemos por e-mail.', fail: 'Não foi possível enviar a solicitação. Seus dados continuam no formulário. Você pode enviá-la por:', mail: 'e-mail' }
  };
  const lang = document.documentElement.lang.slice(0, 2);
  const t = TEXT[lang] || TEXT.es;

  document.querySelectorAll('form[data-proposal]').forEach(form => {
    const status = document.createElement('p');
    status.className = 'full';
    status.setAttribute('role', 'status');
    status.style.marginTop = '12px';
    form.append(status);

    // Campo trampa para robots: las personas no lo ven.
    const trap = document.createElement('input');
    trap.name = '_honey';
    trap.tabIndex = -1;
    trap.autocomplete = 'off';
    trap.style.display = 'none';
    form.append(trap);

    form.addEventListener('submit', async event => {
      event.preventDefault();
      const button = form.querySelector('[type=submit]');
      const label = button.innerHTML;
      const data = {};
      new FormData(form).forEach((value, key) => { if (String(value).trim()) data[key] = String(value).trim(); });
      if (data._honey) return;
      const subject = `Solicitud de propuesta: ${form.dataset.proposal} - ${data.empresa || data.nombre}`;
      const visible = { ...data, idioma: lang, pagina: location.href.split('#')[0] };

      button.disabled = true;
      button.textContent = t.sending;
      status.textContent = '';
      const abort = new AbortController();
      const timer = setTimeout(() => abort.abort(), 20000);
      try {
        const response = await fetch(`https://formsubmit.co/ajax/${MAIL}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ ...visible, _subject: subject, _replyto: data.email, _template: 'table' }),
          signal: abort.signal
        });
        const result = await response.json();
        if (!response.ok || String(result.success) !== 'true') throw new Error(result.message);
        form.reset();
        status.textContent = t.ok;
      } catch (error) {
        const body = Object.entries(visible).map(([key, value]) => `${key}: ${value}`).join('\n');
        const link = (href, text) => {
          const a = document.createElement('a');
          a.href = href; a.textContent = text; a.style.fontWeight = '700'; a.style.color = 'inherit';
          return a;
        };
        status.replaceChildren(t.fail + ' ',
          link(`mailto:${MAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`, t.mail), ' · ',
          link(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(subject + '\n' + body)}`, 'WhatsApp'));
      } finally {
        clearTimeout(timer);
        button.disabled = false;
        button.innerHTML = label;
      }
    });
  });
})();
