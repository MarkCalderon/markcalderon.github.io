/**
 * Contact form for markcalderon.github.io. Lives in Google Apps Script; this copy is the source.
 *
 * Setup: paste into a new project at script.google.com, then Deploy > New deployment > Web app,
 * "Execute as: Me", "Who has access: Anyone". Put the /exec URL in CONTACT_ENDPOINT
 * (src/components/ContactForm/sendMessage.ts).
 *
 * After editing: Deploy > Manage deployments > Edit > New version. That keeps the same URL.
 */
var RECIPIENT = 'markcev0@gmail.com';
var LIMITS = { name: 100, email: 254, message: 5000, topic: 100 };

function doPost(e) {
  try {
    var fields = (e && e.parameter) || {};

    // Hidden field that people never see. Report success so bots do not retry.
    if (fields.website) return reply(true);

    var name = oneLine(fields.name, LIMITS.name);
    var email = oneLine(fields.email, LIMITS.email);
    var topic = oneLine(fields.topic, LIMITS.topic);
    var message = String(fields.message || '').trim().slice(0, LIMITS.message);

    if (!name || !message || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)) return reply(false);

    MailApp.sendEmail({
      to: RECIPIENT,
      replyTo: email,
      name: 'Portfolio contact form',
      subject: (topic ? 'A project like ' + topic : 'Project inquiry') + ', from ' + name,
      body: 'Name: ' + name + '\nEmail: ' + email + '\n\n' + message,
    });
    return reply(true);
  } catch (error) {
    console.error(error);
    return reply(false);
  }
}

function oneLine(value, limit) {
  return String(value || '').replace(/\s+/g, ' ').trim().slice(0, limit);
}

function reply(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok: ok })).setMimeType(ContentService.MimeType.JSON);
}
