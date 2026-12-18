# Dive sign-ups: Microsoft 365 setup

The `/signups` page (`signups.html`) lets dive crews pick a role on an upcoming
dive. Behind it:

```
/signups page ──password + choice──▶ Power Automate flow ──▶ Excel workbook (SharePoint)
      ▲                                     │
      └──── "You're locked in" ◀────────────┴──▶ Outlook confirmation email
```

- **The Excel workbook** holds the dives, roles and sign-ups.
- **One Power Automate flow** answers the page. It checks the password, reads
  and writes the workbook, and sends your confirmation email.
- **The page** stores nothing. It has no dives, names or password in it. The
  password lives only inside the flow, never in this repo (the repo is public).

**Time:** about an afternoon, 3–5 hours the first time. Parts 1–3 can be done
on different days.

**Before you start:** have the starter workbook from this folder,
`signups-workbook.xlsx`.

---

## Part 1: Accounts and licence (15–60 min, plus waiting)

1. **Pick the account that will own the flow.** This is the separate account
   you're making. It needs:
   - a Microsoft 365 Business licence (for Outlook and SharePoint), and
   - **Power Automate Premium.** In the Microsoft 365 admin center, go to
     Billing → Purchase services, search for "Power Automate Premium", buy one
     licence, and assign it to this account under Users → Active users → the
     account → Licenses and apps.

   It can take up to an hour for Premium to show up in Power Automate.

2. **Optional: a shared mailbox for the emails.** Without one, the emails come
   from the flow account's own address. A shared mailbox, like
   `dives@shipwreckcity.org`, is free and needs no licence. Replies go there,
   and anyone on the team can be given access.
   - Admin center → Teams & groups → Shared mailboxes → **Add a shared
     mailbox**.
   - Open it → **Members**: add the flow account. Then under **Send as**, add
     the flow account too.

   The permissions can take up to an hour to work.

## Part 2: The workbook (20–30 min)

1. Open your SharePoint team site → **Documents**, and upload
   `signups-workbook.xlsx`. Give the flow account edit access to the site, if
   it doesn't already have it.
2. Open it in **Excel for the web**. It has three tables, one per tab. Don't
   rename the tables or their column headers; the flow uses those names.

   | Tab / table | One row per… | Columns |
   |---|---|---|
   | **Seats** | role on a dive | Date · Time · Location · Role · Seats |
   | **Signups** | sign-up (the flow fills it) | Submitted · Date · Time · Location · Role · Name · Email · Notes |
   | **Roles** | kind of role | Role · Description · Email paragraph |

3. Replace the example rows:
   - **Seats.** Each dive is a block of rows that share a Date, Time and
     Location, with one row per role. **Seats** is how many people the role
     takes: 4 for Scuba Diver, 1 or blank for Boat Captain. Type Time as text,
     like `9:00 AM`; the column is already formatted as text. Two dives on the
     same day need different Times.
   - **Roles.** **Description** shows on the page under the role.
     **Email paragraph** is added to the confirmation email for that role
     (certification, waiver link, boat details…). A role in Seats doesn't
     have to be listed here; it just won't have a description or a role
     paragraph.
   - **Signups.** Leave it empty.

## Part 3: The flow (1.5–3 hrs)

Sign in to <https://make.powerautomate.com> **as the flow account**. Build it
in the new designer.

### Tips before you start

- **Name each step exactly as shown.** The expressions below refer to steps by
  name, with spaces turned into underscores: a step named "Parse request" is
  `body('Parse_request')`. To rename a step, click its title.
- **Enter expressions with the expression editor.** To use one, click in the
  field, click the **fx** button, paste the expression, and click **Add**.
  Text without "fx" goes in as plain typing.
- **Choose the workbook the same way every time.** For each Excel step, pick
  Location = your SharePoint site, Document Library = Documents, File =
  `signups-workbook.xlsx`, and the Table named in that step.
- **Save often.**

### 3.1 Create the flow and trigger

1. **+ Create → Instant cloud flow → Skip.** Name it
   `Shipwreck City sign-ups`.
2. Add the trigger **"When an HTTP request is received"** (Request
   connector):
   - **Who can trigger the flow?**: `Anyone`
   - **Request Body JSON Schema**: leave empty
   - **Method** (under advanced parameters): `POST`
3. Trigger **Settings** (click the trigger → Settings tab): turn on
   **Concurrency control** and set **Degree of Parallelism** to `1`. Sign-ups
   then run one at a time, so two people can't take the last seat at once.

### 3.2 Read the request and check the password

4. **Parse JSON**, renamed **Parse request**:
   - **Content** (fx): `json(string(triggerBody()))`
   - **Schema**:
     ```json
     {"type":"object","properties":{"action":{},"password":{},"date":{},"time":{},"location":{},"role":{},"name":{},"email":{},"notes":{}}}
     ```
5. **Compose**, renamed **Password**. In **Inputs**, type the sign-up
   password as plain text, with no fx. This is the only place it lives; to
   change the password later, change it here.
6. **Condition**, renamed **Password correct**:
   - Left (fx): `body('Parse_request')?['password']`
   - `is equal to`
   - Right (fx): `outputs('Password')`

   In the **False** branch, add:
   - **Response** (see the box below), with Body (fx):
     `json('{"ok":false,"error":"wrong_password"}')`
   - **Terminate**, with Status `Succeeded`

   Leave the **True** branch empty. Every remaining step goes **below** the
   condition, not inside it.

> **Every Response step is set up the same way:**
> - **Status Code**: `200`
> - **Headers**: `Access-Control-Allow-Origin` = `*`, and `Content-Type` =
>   `application/json`
> - **Body**: the expression given for that step
>
> Don't skip the `Access-Control-Allow-Origin` header. Without it, the browser
> hides the reply from the page.

### 3.3 Read the workbook

7. Add three **Excel Online (Business) → List rows present in a table**
   steps, named:
   - **List seats**, Table `Seats`
   - **List signups**, Table `Signups`
   - **List roles**, Table `Roles`

   On each one, open the advanced parameters and set **DateTimeFormat** to
   `ISO 8601`. On **List signups**, also go to Settings and turn on
   **Pagination** with a Threshold of `5000`, so it keeps working past 256
   sign-ups.

### 3.4 If the page asked for the list

8. **Condition**, renamed **Is list request**:
   - Left (fx): `body('Parse_request')?['action']`
   - `is equal to`
   - Right: `list` (plain text)

   In the **True** branch, add:
   - **Data Operation → Select**, renamed **Select taken**. This sends the
     page who has each seat (names only, so emails and notes stay private).
     - From (fx): `body('List_signups')?['value']`
     - Map: four rows. The keys are typed as plain text and the values are
       entered with fx:

       | Key | Value (fx) |
       |---|---|
       | `date` | `item()?['Date']` |
       | `time` | `item()?['Time']` |
       | `role` | `item()?['Role']` |
       | `name` | `item()?['Name']` |

   - **Response**, Body (fx):
     ```
     addProperty(addProperty(addProperty(json('{"ok":true}'), 'seats', body('List_seats')?['value']), 'taken', body('Select_taken')), 'roles', body('List_roles')?['value'])
     ```
   - **Terminate**, with Status `Succeeded`

   Leave the **False** branch empty. Continue below the condition.

### 3.5 Otherwise it's a sign-up

9. **Filter array**, renamed **Matching role**. It finds the Seats row for
   the chosen role.
   - From (fx): `body('List_seats')?['value']`
   - Click **Edit in advanced mode**, and paste:
     ```
     @and(equals(take(string(item()?['Date']), 10), take(string(body('Parse_request')?['date']), 10)), equals(trim(string(item()?['Time'])), trim(string(body('Parse_request')?['time']))), equals(toLower(trim(string(item()?['Role']))), toLower(trim(string(body('Parse_request')?['role'])))))
     ```
10. **Condition**, renamed **Role exists**:
    - Left (fx): `length(body('Matching_role'))`
    - `is equal to`
    - Right (fx): `0`

    In the **True** branch, add a **Response** with Body (fx)
    `json('{"ok":false,"error":"no_slot"}')`, then **Terminate** with Status
    `Succeeded`.
11. **Filter array**, renamed **Taken seats**:
    - From (fx): `body('List_signups')?['value']`
    - Advanced mode:
      ```
      @and(equals(take(string(item()?['Date']), 10), take(string(body('Parse_request')?['date']), 10)), equals(trim(string(item()?['Time'])), trim(string(body('Parse_request')?['time']))), equals(toLower(trim(string(item()?['Role']))), toLower(trim(string(body('Parse_request')?['role'])))))
      ```
12. **Condition**, renamed **Role full**:
    - Left (fx): `length(body('Taken_seats'))`
    - `is greater than or equal to`
    - Right (fx):
      `if(empty(string(first(body('Matching_role'))?['Seats'])), 1, int(first(body('Matching_role'))?['Seats']))`

    In the **True** branch, add a **Response** with Body (fx)
    `json('{"ok":false,"error":"full"}')`, then **Terminate** with Status
    `Succeeded`.
13. **Excel Online (Business) → Add a row into a table**, renamed
    **Add signup**, with Table `Signups`. Fill each column with fx:

    | Column | Value (fx) |
    |---|---|
    | Submitted | `convertFromUtc(utcNow(), 'Pacific Standard Time', 'yyyy-MM-dd h:mm tt')` |
    | Date | `take(string(body('Parse_request')?['date']), 10)` |
    | Time | `trim(string(body('Parse_request')?['time']))` |
    | Location | `trim(string(body('Parse_request')?['location']))` |
    | Role | `trim(string(body('Parse_request')?['role']))` |
    | Name | `trim(string(body('Parse_request')?['name']))` |
    | Email | `trim(string(body('Parse_request')?['email']))` |
    | Notes | `trim(string(coalesce(body('Parse_request')?['notes'], '')))` |

14. **Response**, with Body (fx) `json('{"ok":true}')`. The page says
    "You're locked in" as soon as this runs, while the email goes out in the
    next steps.

### 3.6 The confirmation email

15. **Filter array**, renamed **Role info**:
    - From (fx): `body('List_roles')?['value']`
    - Advanced mode:
      ```
      @equals(toLower(trim(string(item()?['Role']))), toLower(trim(string(body('Parse_request')?['role']))))
      ```
16. **Office 365 Outlook → Send an email from a shared mailbox (V2)** if you
    made one in Part 1, with **Original Mailbox Address**
    `dives@shipwreckcity.org`. Otherwise use **Send an email (V2)**.
    - **To** (fx): `trim(string(body('Parse_request')?['email']))`
    - **Subject**: type it, and use fx for the parts in the table below. For
      example: `You're signed up: ` + *role* + ` on ` + *date*.
    - **Body**: write your email in the rich-text editor. Wherever you want
      the person's details, click **fx** and insert one of these:

      | Insert | Expression (fx) |
      |---|---|
      | Their name | `trim(string(body('Parse_request')?['name']))` |
      | The role | `trim(string(body('Parse_request')?['role']))` |
      | Dive date, e.g. "Saturday, March 13, 2027" | `formatDateTime(take(string(body('Parse_request')?['date']), 10), 'dddd, MMMM d, yyyy')` |
      | Time | `trim(string(body('Parse_request')?['time']))` |
      | Location | `trim(string(body('Parse_request')?['location']))` |
      | Their notes (may be blank) | `trim(string(coalesce(body('Parse_request')?['notes'], '')))` |
      | The role's paragraph from the Roles tab | `string(first(body('Role_info'))?['Email paragraph'])` |

    - **Links:** in the editor, select some text and use the link button. You
      can point to a waiver, a Microsoft Form or a file shared from
      SharePoint.
    - **Attachments** (optional): add a **OneDrive/SharePoint → Get file
      content** step before this one, then use its output under
      **Attachments**.
    - **Copy to the team** (optional): put your address, or the shared
      mailbox's, in **CC** or **BCC**.

17. **Save.** Then open the trigger and copy the **HTTP URL**. It only appears
    after the first save.

## Part 4: Connect the page and test (30–60 min)

1. **Send Claude the HTTP URL.** It goes into `js/signups-config.js` as
   `SIGNUPS_API_URL`, and then gets committed and pushed. The URL isn't a
   password: without the sign-up password, the flow answers nothing useful.
2. **Test together.** For each check, open the flow's **Run history** to see
   what happened.
   - [ ] **A wrong password** shows "That password isn't right".
   - [ ] **The right password** shows the dives from Seats, with descriptions
         from Roles.
   - [ ] **Signing up** gives the "locked in" message. A row appears in
         Signups, the email arrives, and the role's count goes down.
   - [ ] **A role with all its seats taken** shows "Full". A stale page
         submitting to it gets "just filled up".
   - [ ] **A dive dated in the past** disappears from the page.

### If something goes wrong

- **The flow fails at "Parse request".** The page sends its data as plain
  text, and the expression in step 4 expects that. If the run history shows
  the trigger body looks like `{"$content-type": …, "$content": …}` instead,
  change step 4's Content to `json(base64ToString(triggerBody()?['$content']))`.
- **The page says "Couldn't reach the sign-up list".** Check that every
  Response has the `Access-Control-Allow-Origin: *` header and that the flow
  is turned on.
- **An Excel step fails with "file locked" or a 429 error.** Someone has the
  workbook open in the desktop Excel app. Close it and use Excel for the web.
  Power Automate retries automatically for a few minutes.
- **Dates look like `46459` or don't match.** **DateTimeFormat** must be
  `ISO 8601` on all three List rows steps.

## Day to day

| To… | Do this |
|---|---|
| Add a dive | Add rows to **Seats**, one per role. |
| Change a role's capacity | Edit its **Seats** number. |
| See who's coming | Open **Signups**. Sort or filter it any way you like. |
| Remove someone | Delete their row in **Signups**. The seat reopens. |
| Change the email | Edit step 16 in the flow. For role-specific text, edit **Email paragraph** in **Roles**. |
| Change the password | Edit the **Password** step in the flow, then save. |
| Share the page | Send `https://shipwreckcity.org/signups` and the password. Nothing on the public site links to it. |

## For developers: the page ⇄ flow contract

Requests are `POST`ed with `Content-Type: text/plain`. The body is JSON, and
sending it as text keeps it a CORS "simple request", so there's no preflight
to answer:

```
{ "action": "list",   "password": "…" }
{ "action": "signup", "password": "…", "date": "<Seats Date as received>", "time": "…",
  "location": "…", "role": "…", "name": "…", "email": "…", "notes": "…" (optional, may be empty) }
```

Replies are always HTTP 200 JSON:

- **Success:**
  - list: `{ "ok": true, "seats": [<Seats rows>], "taken": [{ "date", "time", "role", "name" }], "roles": [<Roles rows>] }`
  - sign-up: `{ "ok": true }`
- **Errors:** `{ "ok": false, "error": "wrong_password" | "no_slot" | "full" | "bad_request" }`

`seats` and `roles` are Excel rows as the connector returns them, with keys
that match the column headers. `taken` carries names only, never emails or notes, in table order (the order people signed up). A
seat matches a sign-up on Date (the first 10 characters, `yyyy-MM-dd`), Time,
and Role (case-insensitive).
