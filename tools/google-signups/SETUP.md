# Dive sign-ups setup (Google)

The password-protected `/signups` page reads and writes one private Google
Sheet through a Google Apps Script (`Code.gs` in this folder). The script also
sends the confirmation email. It's free, and separate from the hub's Sheet and
script (`tools/google-backend/`).

**Never put the sign-up password in this repo.** It's public. The password goes
only in Script Properties (step 4).

## First-time setup (about 20-30 minutes)

1. **Make the Sheet.** Sign in to the Google account that should send the
   confirmation emails: people will see its address. Go to
   [sheets.new](https://sheets.new) and name it `Shipwreck City Dive Sign-Ups`.

2. **Add the script.** In the Sheet, open **Extensions → Apps Script**. Delete
   what's in the editor, paste in all of `Code.gs`, and save (Ctrl+S).

3. **Create the tabs.** In the toolbar's function dropdown pick `setup`, then
   click **Run**. Google asks for permission the first time: choose your
   account, and if it says "Google hasn't verified this app", click
   **Advanced → Go to … (unsafe)**, then allow. (It's your own script. It asks for Gmail access so it
   can send the confirmations from your mailbox.) The Sheet
   now has Seats, Signups, Roles and Email tabs with example rows.

4. **Set the password.** In Apps Script: **Project Settings** (gear icon) →
   **Script Properties → Add script property**. Property: `PASSWORD`. Value: the
   sign-up password. Save.

5. **Publish it.** **Deploy → New deployment → gear icon → Web app.**
   - Execute as: **Me**
   - Who has access: **Anyone**

   "Anyone" lets the page reach the script, which still answers nothing without
   the password. Click **Deploy** and copy the **Web app URL** (ends in `/exec`).

6. **Connect the page.** In `js/signups-config.js`, set
   `const SIGNUPS_API_URL = '...';` to that URL. This turns demo mode off. The
   URL isn't secret.

7. **Test.**
   - [ ] A wrong password is refused; the right one shows the example dive.
   - [ ] Signing up with your own email adds a row to Signups and the email arrives
         (check spam too).
   - [ ] Your name appears in the slot, and the calendar count goes up.
   - [ ] Deleting your row from Signups reopens the seat.

8. **Go live.** Replace the example rows in Seats, Roles and Email with real
   ones, then commit and push.

## Day to day

| To | Do this |
|---|---|
| Add a dive | Add one row per role in **Seats**. `Seats` is how many people the role takes (blank = 1). Put the dive's **Title** (e.g. `Targets LU074, LU098`) on any one of its rows; it's optional. |
| Cancel a dive | Delete its rows in **Seats**. Email the people listed in Signups yourself. |
| Remove someone | Right-click their row in **Signups** → Delete row. The seat reopens. |
| Move a dive | Change the date or time in **Seats** *and* in its **Signups** rows. They're matched on Date, Time and Role. |
| Change the email | Edit the **Email** tab. Press Ctrl+Enter for a new line in a cell. |
| Change one role's text | Edit **Roles**: Description shows on the page, Email paragraph goes in that role's email. |
| Change the password | Edit `PASSWORD` in Script Properties. It applies straight away. |

Email placeholders: `{name}` `{role}` `{date}` `{time}` `{location}` `{title}` `{phone}`
`{notes}` `{role info}` (the role's Email paragraph). To include forms, paste links.

Don't rename the tabs or column headers; the script uses those names. Past dives
leave the page by themselves but stay in the Sheet.

## Optional: flag emails that bounce

Google says an email was sent even when the address doesn't exist; the bounce
notice arrives in the sending Gmail's inbox a little later. `Bounces.gs` looks
for those notices every 10 minutes. It changes **Confirmation email** to
"BOUNCED" in Signups and emails the **Replies go to** address with the person's
name and phone number. The seat stays held.

It reads that Gmail account to find them. It only searches for bounce notices.
Skip it if you'd rather the script never read the mailbox.

1. In Apps Script, click **+ → Script** next to Files, name it `Bounces`, and
   paste in all of `Bounces.gs`. Save.
2. Pick `setupBounceCheck` in the function dropdown, click **Run**, and approve.

There's nothing to redeploy. To turn it off, run `stopBounceCheck`.

## Updating the script later

Paste in the new `Code.gs` and save, then **Deploy → Manage deployments →
pencil icon → Version: New version → Deploy**. That keeps the same URL. (A *new
deployment* would get a different URL.)

## Troubleshooting

- **"Sign-ups aren't set up yet"** with the URL in place: the `PASSWORD` script
  property is missing or misspelled.
- **"Couldn't reach the sign-up list":** check that the URL ends in `/exec` and
  access is set to **Anyone**.
- **"Too many wrong passwords":** 20 wrong tries pause the page for everyone for
  about 10 minutes.
- **No email:** see the **Confirmation email** column in Signups. A regular Gmail
  account can send to about 100 people a day.
- **Anything else:** Apps Script → **Executions** shows each request and any error.
