/**
 * Optional add-on to Code.gs: flags confirmation emails that bounced.
 * Needs permission to read the Gmail account that owns the script. To turn it
 * on, run setupBounceCheck once; see SETUP.md.
 */

/** Run once from the editor: checks for bounces every 10 minutes from now on. */
function setupBounceCheck() {
  stopBounceCheck();
  ScriptApp.newTrigger('checkBounces').timeBased().everyMinutes(10).create();
  checkBounces();
}

/** Run from the editor to turn the check off. */
function stopBounceCheck() {
  ScriptApp.getProjectTriggers().forEach(function (trigger) {
    if (trigger.getHandlerFunction() === 'checkBounces') ScriptApp.deleteTrigger(trigger);
  });
}

/** Who a bounce notice is about: its header says, or else its wording does
 *  ("Your message wasn't delivered to x@example.com because..."). */
function failedAddresses_(message) {
  var header = message.getHeader('X-Failed-Recipients');
  if (header) return header.split(',');
  var match = message.getPlainBody().match(/delivered to[\s*<]+([^\s*<>]+@[^\s*<>]+)/i);
  return match ? [match[1]] : [];
}

function checkBounces() {
  var bounces = [];                                                // { email, time }
  GmailApp.search('in:anywhere from:mailer-daemon newer_than:3d', 0, 50).forEach(function (thread) {
    thread.getMessages().forEach(function (message) {
      if (!/mailer-daemon/i.test(message.getFrom())) return;
      if (/delay|incomplete/i.test(message.getSubject())) return;  // Google is still trying
      failedAddresses_(message).forEach(function (address) {
        if (address.trim()) bounces.push({ email: address.trim().toLowerCase(), time: message.getDate().getTime() });
      });
    });
  });
  if (!bounces.length) return;

  var flagged = [];
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var sheet   = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SIGNUPS_SHEET);
    var columns = signupColumns_(sheet);
    var values  = sheet.getDataRange().getValues();
    var rows    = readRows_(SIGNUPS_SHEET);
    rows.forEach(function (r, i) {
      if (r['Confirmation email'] !== 'Sent') return;
      var submitted = values[i + 1][columns['Submitted'] - 1];
      // Only a bounce that came after this sign-up is about this sign-up.
      var bounced = bounces.some(function (b) {
        return b.email === r.Email.toLowerCase() && submitted instanceof Date && b.time >= submitted.getTime();
      });
      if (!bounced) return;
      sheet.getRange(i + 2, columns['Confirmation email']).setValue('BOUNCED: email not delivered');
      flagged.push(r);
    });
  } finally {
    lock.releaseLock();
  }
  if (!flagged.length) return;

  var replies = readRows_(EMAIL_SHEET).filter(function (r) { return r.Setting.toLowerCase() === 'replies go to'; })[0];
  if (!replies || !replies.Value) return;
  MailApp.sendEmail({
    to:      replies.Value,
    subject: 'Dive sign-up: confirmation email bounced',
    body:    "These people's confirmation emails couldn't be delivered. Their seats are still held.\n\n" +
             flagged.map(function (r) {
               return [r.Name, r.Role + ', ' + r.Date, 'Phone: ' + (r.Phone || 'none'), 'Email: ' + r.Email].join('\n');
             }).join('\n\n')
  });
}
