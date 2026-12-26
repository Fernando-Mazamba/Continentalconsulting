// Lista de todos los países para el teléfono: el código se añade solo al número.
// Los nombres salen del navegador, en el idioma de la página.
(() => {
  const CODES = 'AF93 AX358 AL355 DZ213 AS1684 AD376 AO244 AI1264 AG1268 AR54 AM374 AW297 AU61 AT43 AZ994 BS1242 BH973 BD880 BB1246 BY375 BE32 BZ501 BJ229 BM1441 BT975 BO591 BQ599 BA387 BW267 BR55 IO246 VG1284 BN673 BG359 BF226 BI257 KH855 CM237 CA1 CV238 KY1345 CF236 TD235 CL56 CN86 CX61 CC61 CO57 KM269 CG242 CD243 CK682 CR506 CI225 HR385 CU53 CW599 CY357 CZ420 DK45 DJ253 DM1767 DO1 EC593 EG20 SV503 GQ240 ER291 EE372 SZ268 ET251 FK500 FO298 FJ679 FI358 FR33 GF594 PF689 GA241 GM220 GE995 DE49 GH233 GI350 GR30 GL299 GD1473 GP590 GU1671 GT502 GG44 GN224 GW245 GY592 HT509 HN504 HK852 HU36 IS354 IN91 ID62 IR98 IQ964 IE353 IM44 IL972 IT39 JM1 JP81 JE44 JO962 KZ7 KE254 KI686 XK383 KW965 KG996 LA856 LV371 LB961 LS266 LR231 LY218 LI423 LT370 LU352 MO853 MG261 MW265 MY60 MV960 ML223 MT356 MH692 MQ596 MR222 MU230 YT262 MX52 FM691 MD373 MC377 MN976 ME382 MS1664 MA212 MZ258 MM95 NA264 NR674 NP977 NL31 NC687 NZ64 NI505 NE227 NG234 NU683 NF672 KP850 MK389 MP1670 NO47 OM968 PK92 PW680 PS970 PA507 PG675 PY595 PE51 PH63 PL48 PT351 PR1 QA974 RE262 RO40 RU7 RW250 WS685 SM378 ST239 SA966 SN221 RS381 SC248 SL232 SG65 SX1721 SK421 SI386 SB677 SO252 ZA27 KR82 SS211 ES34 LK94 BL590 SH290 KN1869 LC1758 MF590 PM508 VC1784 SD249 SR597 SJ47 SE46 CH41 SY963 TW886 TJ992 TZ255 TH66 TL670 TG228 TK690 TO676 TT1868 TN216 TR90 TM993 TC1649 TV688 UG256 UA380 AE971 GB44 US1 UY598 VI1340 UZ998 VU678 VA39 VE58 VN84 WF681 EH212 YE967 ZM260 ZW263'
    .split(' ').map(item => ({ id: item.slice(0, 2), dial: item.slice(2) }));
  // En estos países el número lleva el 0 inicial también desde el extranjero.
  const KEEP_ZERO = ['IT', 'SM', 'VA', 'CI', 'CG'];
  const TEXT = {
    es: { country: 'País', choose: 'Seleccione su país', number: 'Escriba solo el número, sin el código de país', email: 'Escriba un correo completo, por ejemplo nombre@empresa.com' },
    en: { country: 'Country', choose: 'Select your country', number: 'Enter only the number, without the country code', email: 'Enter a complete email, for example name@company.com' },
    pt: { country: 'País', choose: 'Selecione seu país', number: 'Digite apenas o número, sem o código do país', email: 'Digite um e-mail completo, por exemplo nome@empresa.com' }
  };
  const lang = document.documentElement.lang.slice(0, 2);
  const t = TEXT[lang] || TEXT.es;
  const names = new Intl.DisplayNames([lang in TEXT ? lang : 'es'], { type: 'region' });
  // La base guarda siempre el nombre en español, sea cual sea el idioma de la página.
  const saved = new Intl.DisplayNames(['es'], { type: 'region' });
  const countries = CODES.map(c => ({ ...c, name: names.of(c.id), saved: saved.of(c.id) })).sort((a, b) => a.name.localeCompare(b.name, lang));

  // País del visitante según la zona horaria de su equipo. Si no se puede saber, lo elige él.
  const guess = () => {
    try {
      const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
      const found = countries.filter(({ id }) => {
        const locale = new Intl.Locale('und-' + id);
        return (locale.getTimeZones?.() || locale.timeZones || []).includes(zone);
      });
      return found.length === 1 ? found[0].id : '';
    } catch { return ''; }
  };
  const home = guess();

  const fill = (select, label, value) => {
    select.add(new Option(t.choose, '', !home, !home));
    select.options[0].disabled = true;
    countries.forEach(c => select.add(new Option(label(c), value(c), c.id === home, c.id === home)));
    select.required = true;
  };

  document.querySelectorAll('#whatsapp, #telefono').forEach(input => {
    const form = input.form;
    const select = document.createElement('select');
    select.className = input.className;
    select.setAttribute('aria-label', t.country);
    select.autocomplete = 'tel-country-code';
    fill(select, c => `${c.name} (+${c.dial})`, c => c.id);
    const row = document.createElement('div');
    row.className = 'phone-row';
    input.replaceWith(row);
    row.append(select, input);
    input.autocomplete = 'tel-national';
    input.inputMode = 'tel';
    input.pattern = '\\+?[0-9\\s.\\(\\)\\-]{5,20}';
    input.title = t.number;

    // Campo de país de residencia (Red ISO): también es una lista y elige el código del teléfono.
    const residence = form.querySelector('#pais_residencia');
    let touched = false;
    select.addEventListener('change', () => { touched = true; });
    form.addEventListener('reset', () => { touched = false; });
    if (residence) {
      const list = document.createElement('select');
      list.id = residence.id;
      list.name = residence.name;
      list.className = residence.className;
      list.autocomplete = 'country-name';
      fill(list, c => c.name, c => c.saved);
      residence.replaceWith(list);
      list.addEventListener('change', () => {
        if (!touched) select.value = countries.find(c => c.saved === list.value).id;
      });
    }

    form.addEventListener('formdata', event => {
      const country = countries.find(c => c.id === select.value);
      const typed = input.value.trim();
      if (!country || !typed) return;
      const digits = typed.replace(/\D/g, '');
      const full = /^(\+|00)/.test(typed)
        ? '+' + digits.replace(/^00/, '')
        : `+${country.dial} ${KEEP_ZERO.includes(country.id) ? digits : digits.replace(/^0+/, '')}`;
      event.formData.set(input.name, full);
      if (!residence) event.formData.set('pais', country.saved);
    });
  });

  // El navegador acepta "nombre@empresa"; la base no, y el aviso no se enviaba.
  document.querySelectorAll('form input[type=email]').forEach(input => {
    input.pattern = '[^\\s@,;<>]+@[^\\s@,;<>]+\\.[^\\s@,;<>]+';
    input.title = t.email;
  });
})();
