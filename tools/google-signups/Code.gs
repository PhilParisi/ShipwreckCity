/**
 * Shipwreck City — dive sign-ups backend (Google Apps Script)
 *
 * Runs attached to a private Google Sheet and answers the /signups page
 * (signups.html). Separate from the hub's script in tools/google-backend/.
 * Setup steps: SETUP.md in this folder.
 *
 * No secrets are in this file. This repo is public, so the sign-up password
 * lives in Apps Script's private Script Properties, as PASSWORD.
 *
 * What the page can get from this script:
 *   - nothing at all without the password
 *   - with it: the dives, who has each seat (names only, never any
 *     other details), and the ability to add a sign-up
 */

var SEATS_SHEET   = 'Seats';
var SIGNUPS_SHEET = 'Signups';
var ROLES_SHEET   = 'Roles';
var EMAIL_SHEET   = 'Email';

var SEATS_HEADERS   = ['Date', 'Time', 'Location', 'Role', 'Seats', 'Title'];
var SIGNUPS_HEADERS = ['Submitted', 'Date', 'Time', 'Location', 'Role', 'Name', 'Phone', 'Email', 'Diver Cert #', 'DAN Insurance #', 'Action Camera', 'High-Res Camera', 'Notes', 'Confirmation email'];
var ROLES_HEADERS   = ['Role', 'Description', 'Email paragraph'];
var EMAIL_HEADERS   = ['Setting', 'Value'];

var MAX_NAME_LENGTH  = 80;
var MAX_EMAIL_LENGTH = 120;
var MAX_ID_LENGTH    = 60;    // certification and insurance numbers
var MAX_NOTES_LENGTH = 500;

// Slow down guessing: after this many wrong attempts in the window,
// everything is refused until the window passes.
var MAX_FAILED_ATTEMPTS   = 20;
var FAILED_WINDOW_SECONDS = 600;

/** Run once from the editor: creates the tabs, with example rows to replace. */
function setup() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  ss.setSpreadsheetTimeZone('America/Los_Angeles');

  var seats = ensureSheet_(ss, SEATS_SHEET, SEATS_HEADERS, [
    ['2027-03-13', '9:00 AM', 'South Lake Union', 'Boat Captain', 1, 'Example dive'],
    ['2027-03-13', '9:00 AM', 'South Lake Union', 'Boat', 1, ''],
    ['2027-03-13', '9:00 AM', 'South Lake Union', 'Scuba Diver', 4, ''],
    ['2027-03-13', '9:00 AM', 'South Lake Union', 'ROV Pilot', 1, '']
  ], ['yyyy-mm-dd', '@', null, null, null, null]);
  ensureSheet_(ss, SIGNUPS_SHEET, SIGNUPS_HEADERS, [], []);
  ensureSheet_(ss, ROLES_SHEET, ROLES_HEADERS, [
    ['Boat Captain', 'Skippers the boat for the day.', 'As boat captain, please reply with your boating experience and any certifications.'],
    ['Boat', 'You provide the vessel for the day.', "Thanks for providing a boat! Please reply with the boat's name, length, and where it's moored."],
    ['Scuba Diver', 'Certified divers only.', 'Please reply with your certification level and agency, and complete our dive waiver: [link]'],
    ['ROV Pilot', 'Flies the ROV and records footage.', "Please let us know if you've flown an ROV before."]
  ], []);
  var email = ensureSheet_(ss, EMAIL_SHEET, EMAIL_HEADERS, [
    ['Subject', "You're signed up: {role} on {date}"],
    ['Message', 'Hi {name},\n\nThanks for signing up with Shipwreck City!\n\nRole: {role}\nDate: {date}\nTime: {time}\nLocation: {location}\n\n{role info}\n\nNeed to cancel or change something? Just reply to this email.\n\nShipwreck City'],
    ['Sender name', 'Shipwreck City'],
    ['Replies go to', 'phil@shipwreckcity.org']
  ], []);
  email.setColumnWidth(2, 600);
  email.getRange('A:B').setVerticalAlignment('top').setWrap(true);

  // The empty tab a new Sheet starts with.
  var blank = ss.getSheetByName('Sheet1');
  if (blank && blank.getLastRow() === 0) ss.deleteSheet(blank);
  ss.setActiveSheet(seats);
}

/** Creates a tab if it's missing or empty. Never touches one with content. */
function ensureSheet_(ss, name, headers, rows, columnFormats) {
  var sheet = ss.getSheetByName(name) || ss.insertSheet(name);
  if (sheet.getLastRow() > 0) return sheet;
  columnFormats.forEach(function (format, i) {
    if (format) sheet.getRange(1, i + 1, sheet.getMaxRows(), 1).setNumberFormat(format);
  });
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight('bold');
  sheet.setFrozenRows(1);
  if (rows.length) sheet.getRange(2, 1, rows.length, headers.length).setValues(rows);
  return sheet;
}

/**
 * All requests arrive here as POST with a JSON body:
 *   { action: 'list',   password }
 *   { action: 'signup', password, date, time, location, role, name, phone, email, certification, danInsurance, notes }
 *   (certification and danInsurance are only asked of scuba divers, and may be empty)
 * Replies are JSON: { ok: true, ... } or { ok: false, error: '<code>' }.
 *   list:    { ok, seats: [{ Date, Time, Location, Role, Seats, Title }],
 *              taken: [{ date, time, role, name }], roles: [{ Role, Description }] }
 *   signup:  { ok, emailed }
 */
function doPost(e) {
  try {
    var req = JSON.parse(e.postData.contents);
    if (req.action !== 'list' && req.action !== 'signup') return reply_({ ok: false, error: 'bad_request' });

    var authError = checkPassword_(req.password);
    if (authError) return reply_({ ok: false, error: authError });

    return reply_(req.action === 'list' ? list_() : signUp_(req));
  } catch (err) {
    console.error(err);
    return reply_({ ok: false, error: 'server_error' });
  }
}

function reply_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

/** Returns an error code, or null if the password is right. */
function checkPassword_(given) {
  var expected = PropertiesService.getScriptProperties().getProperty('PASSWORD');
  if (!expected) return 'not_configured';

  var cache  = CacheService.getScriptCache();
  var failed = parseInt(cache.get('failed') || '0', 10);
  if (failed >= MAX_FAILED_ATTEMPTS) return 'locked';

  if (String(given || '') === expected) return null;

  cache.put('failed', String(failed + 1), FAILED_WINDOW_SECONDS);
  Utilities.sleep(1000);
  return 'wrong_password';
}

// ── Reading the Sheet ────────────────────────────────────────────────────

/** A tab's rows as objects keyed by column header, as shown in the Sheet.
 *  Real dates become "2027-03-13" however the cell is formatted. */
function readRows_(name) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var tz = ss.getSpreadsheetTimeZone();
  var range   = ss.getSheetByName(name).getDataRange();
  var values  = range.getValues();
  var display = range.getDisplayValues();
  var headers = display[0].map(function (h) { return h.trim(); });

  return display.slice(1).map(function (cells, i) {
    var row = {};
    headers.forEach(function (header, c) {
      var value = values[i + 1][c];
      row[header] = header === 'Date' && value instanceof Date
        ? Utilities.formatDate(value, tz, 'yyyy-MM-dd')
        : String(cells[c]).trim();
    });
    return row;
  });
}

function readSeats_() {
  return readRows_(SEATS_SHEET).filter(function (r) { return r.Date && r.Role; });
}

function readSignups_() {
  return readRows_(SIGNUPS_SHEET).filter(function (r) { return r.Date && r.Role; });
}

function list_() {
  return {
    ok: true,
    seats: readSeats_().map(function (r) {
      return { Date: r.Date, Time: r.Time, Location: r.Location, Role: r.Role, Seats: r.Seats, Title: r.Title || '' };
    }),
    taken: readSignups_().map(function (r) {
      return { date: r.Date, time: r.Time, role: r.Role, name: r.Name };
    }),
    roles: readRows_(ROLES_SHEET).map(function (r) {
      return { Role: r.Role, Description: r.Description };
    })
  };
}

// ── Signing up ───────────────────────────────────────────────────────────

/** One line of typed text: no line breaks, no runs of spaces. */
function oneLine_(text) {
  return String(text || '').replace(/\s+/g, ' ').trim();
}

/** Stops typed text like "=SUM(...)" from being run as a Sheet formula. */
function plainText_(text) {
  return /^[=+\-@\t\r]/.test(text) ? "'" + text : text;
}

/** A certification or insurance number, kept from running as a formula. */
function cleanId_(text) {
  return oneLine_(text).replace(/^[=+\-@\s]+/, '').slice(0, MAX_ID_LENGTH);
}

function slotKey_(date, time, role) {
  return [oneLine_(date), oneLine_(time), oneLine_(role).toLowerCase()].join('|');
}

/** A tidy phone number, or '' if it isn't one. signups.html checks the same thing. */
function cleanPhone_(text) {
  var t = oneLine_(text), digits = t.replace(/\D/g, '');
  if (!/^\+?[\d\s().\-]+$/.test(t)) return '';
  var us = digits.match(/^1?([2-9]\d{2})([2-9]\d{2})(\d{4})$/);
  if (us) return '(' + us[1] + ') ' + us[2] + '-' + us[3];
  return /^\+[2-9]/.test(t) && digits.length >= 8 && digits.length <= 15 ? t : '';
}

/** Where each Signups column is (1 = first), adding any that are missing at the
 *  end. So the columns can be in any order, and older Sheets get Phone added. */
function signupColumns_(sheet) {
  var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0]
    .map(function (h) { return String(h).trim(); });
  var columns = {};
  SIGNUPS_HEADERS.forEach(function (header) {
    var i = headers.indexOf(header);
    if (i === -1) {
      i = headers.push(header) - 1;
      if (i + 1 > sheet.getMaxColumns()) sheet.insertColumnAfter(sheet.getMaxColumns());
      sheet.getRange(1, i + 1).setValue(header).setFontWeight('bold');
    }
    columns[header] = i + 1;
  });
  return columns;
}

function signUp_(req) {
  var name  = oneLine_(req.name);
  var phone = cleanPhone_(req.phone);
  var email = String(req.email || '').trim();
  var notes = String(req.notes || '').trim().slice(0, MAX_NOTES_LENGTH);
  if (!name || name.length > MAX_NAME_LENGTH) return { ok: false, error: 'bad_name' };
  if (!phone) return { ok: false, error: 'bad_phone' };
  if (email.length > MAX_EMAIL_LENGTH || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)) {
    return { ok: false, error: 'bad_email' };
  }

  // One sign-up at a time, so two people can't take the same last seat.
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var key  = slotKey_(req.date, req.time, req.role);
    var same = function (r) { return slotKey_(r.Date, r.Time, r.Role) === key; };
    var seats = readSeats_();
    var seat  = seats.filter(same)[0];
    if (!seat) return { ok: false, error: 'no_slot' };
    // A dive's title can be on any of its rows: the first one filled in wins.
    var diveKey = slotKey_(seat.Date, seat.Time, '');
    var titled  = seats.filter(function (r) { return slotKey_(r.Date, r.Time, '') === diveKey && r.Title; })[0];
    seat.Title  = titled ? titled.Title : '';
    var capacity = Math.max(1, parseInt(seat.Seats, 10) || 1);     // blank = 1 seat
    if (readSignups_().filter(same).length >= capacity) return { ok: false, error: 'full' };

    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SIGNUPS_SHEET);
    var row   = sheet.getLastRow() + 1;
    if (row > sheet.getMaxRows()) sheet.insertRowAfter(sheet.getMaxRows());
    var columns = signupColumns_(sheet);
    var put = function (header, value, format) {
      var cell = sheet.getRange(row, columns[header]);
      if (format) cell.setNumberFormat(format);
      cell.setValue(value);
    };
    put('Submitted', new Date(), 'yyyy-mm-dd h:mm am/pm');
    put('Date', seat.Date, '@');                                   // date and time kept as typed
    put('Time', seat.Time, '@');
    put('Location', plainText_(seat.Location));
    put('Role',     plainText_(seat.Role));
    put('Name',     plainText_(name));
    put('Phone',    plainText_(phone));
    put('Email',    plainText_(email));
    put('Diver Cert #',    cleanId_(req.certification), '@');       // kept as typed, leading zeros too
    put('DAN Insurance #', cleanId_(req.danInsurance),  '@');
    put('Action Camera',   req.actionCamera  === true ? 'Yes' : '');
    put('High-Res Camera', req.highResCamera === true ? 'Yes' : '');
    put('Notes',    plainText_(notes));
    SpreadsheetApp.flush();

    // The seat is saved by now, so a failed email never loses a sign-up.
    var emailed = true, status = 'Sent';
    try {
      sendConfirmation_(seat, name, phone, email, notes);
    } catch (err) {
      console.error(err);
      emailed = false;
      status  = 'NOT SENT: ' + err.message;
    }
    put('Confirmation email', status);
    return { ok: true, emailed: emailed };
  } finally {
    lock.releaseLock();
  }
}

/** Sends the email written in the Email tab, with its {placeholders} filled in. */
function sendConfirmation_(seat, name, phone, email, notes) {
  var settings = {};
  readRows_(EMAIL_SHEET).forEach(function (r) { settings[r.Setting.toLowerCase()] = r.Value; });

  var role = readRows_(ROLES_SHEET).filter(function (r) {
    return r.Role.toLowerCase() === seat.Role.toLowerCase();
  })[0];
  var day = seat.Date.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  var details = {
    'name':      name,
    'role':      seat.Role,
    'date':      day ? Utilities.formatDate(new Date(Date.UTC(+day[1], day[2] - 1, +day[3], 12)), 'UTC', 'EEEE, MMMM d, yyyy') : seat.Date,
    'time':      seat.Time,
    'location':  seat.Location,
    'title':     seat.Title || '',
    'phone':     phone,
    'notes':     notes,
    'role info': role ? role['Email paragraph'] : ''
  };
  var fill = function (text) {
    return String(text || '').replace(/\{([^{}]+)\}/g, function (whole, word) {
      var k = word.trim().toLowerCase();
      return details.hasOwnProperty(k) ? details[k] : whole;
    });
  };

  var options = { name: settings['sender name'] || 'Shipwreck City' };
  if (settings['replies go to']) options.replyTo = settings['replies go to'];
  // GmailApp, not MailApp: it sends from the account's own mailbox, so emails
  // show in its Sent folder and bounce notices come back for Bounces.gs to find.
  GmailApp.sendEmail(
    email,
    oneLine_(fill(settings['subject'])) || 'Your Shipwreck City dive sign-up',
    fill(settings['message']).replace(/\n{3,}/g, '\n\n'),
    options
  );
}
