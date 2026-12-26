// Guarda las solicitudes de propuesta en la base privada (Google Apps Script), que avisa por correo.
(() => {
  const API_URL = 'https://script.google.com/macros/s/AKfycbyrNgAO9QrDBxLBsEu4hWh8u7biA3S1Bhu43Q6UZWRLH-w2efsaApee3Aa4kp3TbP2cWA/exec';
  const MAIL = 'info@continentalconsulting.org';
  const WHATSAPP = '595981123207';
  const TEXT = {
    es: { sending: 'Enviando…', ok: 'Gracias. Recibimos su solicitud y le responderemos por correo electrónico o WhatsApp.', fail: 'No pudimos enviar la solicitud. Sus datos siguen en el formulario. Puede enviarla por:', mail: 'correo electrónico' },
    en: { sending: 'Sending…', ok: 'Thank you. We have received your request and will reply by email or WhatsApp.', fail: 'We could not send your request. Your details are still in the form. You can send it by:', mail: 'email' },
    pt: { sending: 'Enviando…', ok: 'Obrigado. Recebemos sua solicitação e responderemos por e-mail ou WhatsApp.', fail: 'Não foi possível enviar a solicitação. Seus dados continuam no formulário. Você pode enviá-la por:', mail: 'e-mail' }
  };
  const COURSE = { es: 'Me interesa el curso: ', en: 'I am interested in the course: ', pt: 'Tenho interesse no curso: ' };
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
      const timer = setTimeout(() => abort.abort(), 30000);
      try {
        // Sin cabecera JSON: Apps Script no responde a la consulta previa (preflight) del navegador.
        const response = await fetch(API_URL, {
          method: 'POST',
          body: JSON.stringify({ ...visible, servicio: form.dataset.proposal }),
          signal: abort.signal
        });
        const result = await response.json();
        if (!response.ok || !result.ok) throw new Error();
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

  // El botón de cada curso deja ese curso escrito en el formulario.
  document.querySelectorAll('[data-curso]').forEach(link => link.addEventListener('click', () => {
    const name = link.dataset.curso;
    const select = document.getElementById('curso');
    const message = document.getElementById('mensaje');
    if (select && [...select.options].some(option => option.value === name)) select.value = name;
    else if (message && (!message.value || message.value === message.dataset.auto)) message.value = message.dataset.auto = COURSE[lang in COURSE ? lang : 'es'] + name;
  }));
})();
