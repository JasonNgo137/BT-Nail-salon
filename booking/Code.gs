// Emails appointment requests from the website to the salon's own Gmail.
// Runs for free in Google Apps Script. Setup steps are in booking/README.md.
// No password or email address is stored here: it sends to whoever owns the script.

var MAX_PER_HOUR = 30; // stops a prankster from flooding the inbox

function doPost(e) {
  try {
    var p = (e && e.parameter) || {};
    if (p.website) return reply(true); // hidden field that only spam bots fill in

    var name = clean(p.name, 80);
    var phone = clean(p.phone, 40);
    var email = clean(p.email, 120);
    var service = clean(p.service, 80);
    var day = clean(p.day, 40);
    var time = clean(p.time, 40);
    var message = String(p.message || '').trim().slice(0, 1000);
    if (!name || !phone || !day || !time) return reply(false);
    if (email && !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)) return reply(false);
    if (tooMany()) return reply(false);

    var mail = {
      to: Session.getEffectiveUser().getEmail(),
      name: 'Salon website',
      subject: 'Appointment request: ' + name + ', ' + day + ', ' + time,
      body: [
        'NAME: ' + name,
        'DAY: ' + day,
        'TIME: ' + time,
        'SERVICE: ' + (service || 'Not chosen'),
        'PHONE: ' + phone,
        'EMAIL: ' + (email || 'None given'),
        '',
        'MESSAGE:',
        message || 'None',
        '',
        '-----',
        email ? 'Press Reply to answer the customer.' : 'No email given, so call the customer to confirm.'
      ].join('\n')
    };
    if (email) mail.replyTo = email;
    MailApp.sendEmail(mail);
    return reply(true);
  } catch (err) {
    console.error(err);
    return reply(false);
  }
}

function clean(value, max) {
  return String(value || '').replace(/\s+/g, ' ').trim().slice(0, max);
}

function tooMany() {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var cache = CacheService.getScriptCache();
    var key = 'hour-' + Math.floor(Date.now() / 3600000);
    var count = Number(cache.get(key) || 0) + 1;
    cache.put(key, String(count), 3700);
    return count > MAX_PER_HOUR;
  } finally {
    lock.releaseLock();
  }
}

function reply(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok: ok })).setMimeType(ContentService.MimeType.JSON);
}

// Press Run on this one once: it asks for permission and sends a test email.
function sendTest() {
  var result = doPost({ parameter: { name: 'Test Customer', phone: '770-287-7777', day: 'Friday', time: '3 pm', service: 'Manicure', message: 'This is only a test.' } });
  console.log(result.getContent());
}
