// Waitlist form → Supabase (public publishable key; the table only accepts inserts).
(function () {
  var SUPABASE_URL = 'https://yrroevrlyptlrewpoamx.supabase.co';
  var SUPABASE_KEY = 'sb_publishable_utPzWMdorX6NGqN_llKFXw_whgl4dYF';

  var AREAS = ['Agege', 'Ajah', 'Alaba International', 'Allen Avenue', 'Apapa', 'Computer Village',
    'Egbeda', 'Festac', 'Gbagada', 'Ikeja', 'Ikorodu', 'Ikotun', 'Ikoyi', 'Ketu', 'Ladipo',
    'Lagos Island', 'Lekki Phase 1', 'Magodo', 'Maryland', 'Mushin', 'Ogba', 'Ojo', 'Oshodi',
    'Surulere', 'Victoria Island', 'Yaba', 'Somewhere else in Lagos'];

  var form = document.getElementById('waitlist-form');
  if (!form) return;
  var status = document.getElementById('form-status');
  var areaSelect = document.getElementById('area');
  var sellerOnly = form.querySelector('.seller-only');
  var button = form.querySelector('button[type="submit"]');

  AREAS.forEach(function (a) {
    var o = document.createElement('option');
    o.textContent = a;
    o.value = a;
    areaSelect.appendChild(o);
  });

  form.addEventListener('change', function (e) {
    if (e.target.name === 'role') sellerOnly.hidden = e.target.value !== 'seller';
  });

  function normalizePhone(input) {
    var d = String(input).replace(/\D/g, '');
    if (d.indexOf('234') === 0) d = d.slice(3);
    else if (d.charAt(0) === '0') d = d.slice(1);
    return /^[789]\d{9}$/.test(d) ? '+234' + d : null;
  }

  function show(msg, ok) {
    status.textContent = msg;
    status.className = 'form-status ' + (ok ? 'ok' : 'err');
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var data = new FormData(form);
    var role = data.get('role');
    var name = String(data.get('full_name') || '').trim();
    var phone = normalizePhone(data.get('phone') || '');

    if (name.length < 2) { show('Enter your name.', false); form.full_name.focus(); return; }
    if (!phone) { show('Enter a Nigerian mobile number, for example 0803 123 4567.', false); form.phone.focus(); return; }
    if (role === 'seller' && !data.get('category')) { show('Choose what you sell.', false); form.category.focus(); return; }

    button.disabled = true;
    show('Adding you…', true);

    fetch(SUPABASE_URL + '/rest/v1/waitlist', {
      method: 'POST',
      headers: {
        'apikey': SUPABASE_KEY,
        'Content-Type': 'application/json',
        'Prefer': 'return=minimal'
      },
      body: JSON.stringify({
        full_name: name,
        phone: phone,
        role: role,
        area: data.get('area') || null,
        category: role === 'seller' ? data.get('category') : null
      })
    }).then(function (res) {
      if (res.ok) {
        form.reset();
        sellerOnly.hidden = true;
        show('You’re on the list. We’ll text you when your invite is ready.', true);
      } else if (res.status === 409) {
        show('This number is already on the list. We’ll text you when your invite is ready.', true);
      } else {
        show('We couldn’t add you just now. Please try again in a minute.', false);
      }
    }).catch(function () {
      show('No connection. Check your internet and try again.', false);
    }).then(function () {
      button.disabled = false;
    });
  });
})();
