# Google backend setup

One private Google Sheet, with one Google Apps Script attached, serves two pages:

- **Dive sign-up** (`dive-signup.html`): dive slots and who's signed up
- **Hub** (`hub.html`): the team's editable Tasks, Bulletin Board and Future
  Dive Site Ideas

The pages store nothing themselves. Everything lives in the Sheet, and the
script (`Code.gs`) answers the pages.

**Never put a password or key in this repo.** It's public. They go only in
Script Properties (step 4).

## First-time setup (about 15–20 minutes)

1. **Open the Sheet.** Use the Google Sheet you set up for this. Check its
   time zone under File → Settings (it should be Pacific).

2. **Add the script.** In the Sheet, open Extensions → Apps Script. Delete what's
   in the editor, paste in all of `Code.gs`, and save.

3. **Create the tabs.** In the editor's function dropdown, pick `setup` and click
   Run. Google asks for permission the first time; approve it. The Sheet now has
   `Slots`, `Signups`, `Tasks` and `Changes` tabs. Running it again is safe; it
   never touches tabs that already have content.

4. **Add the secrets.** In Apps Script: Project Settings (gear icon) → Script
   Properties → Add script property. Add two:
   - `PASSWORD`: the dive sign-up password
   - `HUB_KEY`: the contents of `private/team-hub-api-key.txt` on Phil's
     computer (open it in a text editor and copy the single line). This is
     **not** the hub password. It's a separate random key, sealed inside the
     hub, that lets the hub save task edits.

5. **Publish it.** Deploy → New deployment → gear icon → Web app.
   - Execute as: **Me**
   - Who has access: **Anyone**

   "Anyone" means the pages can reach the script. The script still returns
   nothing without the password or key. Click Deploy and copy the Web app URL
   (ends in `/exec`).

6. **Connect the pages.** In `js/team-api-config.js`, set
   `const TEAM_API_URL = '...';` to that URL, commit, and push. Both pages read
   it from there. The URL isn't secret; it's useless without the password or key.

7. **Re-add the starting tasks.** Once connected, the hub's Tasks come only
   from the Sheet, which starts empty. Add any tasks from the old saved copy
   with "+ Add" on the hub (for example Evan's DARE-LES item).

## Dive sign-up

**Add a slot:** add a row to the `Slots` tab.

| Date | Time | Location | Spots | Notes | Slot ID (auto) |
|---|---|---|---|---|---|
| 3/13/2027 | 9:00 AM | South Lake Union | 4 | Meet at the dock | *(leave blank)* |

- Date and Spots are required. A row missing either doesn't appear.
- Leave Slot ID blank; it fills in automatically. Don't edit it afterward, since
  it links the slot to its sign-ups.
- Past dates disappear from the page but stay in the Sheet.

**See who signed up:** the `Signups` tab has everyone's name and email.

**Remove someone:** delete their row in `Signups`. The spot reopens.

**Share with divers:** send the link `https://shipwreckcity.org/dive-signup` and
the password. Nothing on the public site links to it.

## Hub tasks

Team members edit tasks on the hub itself: "+ Add" under Priority or Simmering,
and "Edit" on any task. Each person picks their name under "Editing as" once
per device (optional; otherwise edits are logged as "Team member"). Every change is recorded in the `Changes` tab with who and when. Nothing is refused except a task with no text, and the last save wins.

You can also edit the `Tasks` tab directly:

| Column | What goes in it |
|---|---|
| ID | Leave blank for new rows; it fills in. Don't change it afterward. |
| Person | Full name as on the hub, e.g. `Evan Weber`. A shared task lists everyone, separated by commas, e.g. `Phil, Brenna` (first names are fine); it shows on each of their cards |
| List | `Priority` or `Simmering` |
| Task | The text |
| Status | `not started`, `in progress` or `done` (blank counts as not started) |
| Due | `2027-02-10` (optional) |
| Notes | Bullet points, one per line (Ctrl+Enter for a new line in a cell) |
| Timeline | `TRUE` to show it on the timeline (needs a Due date) |
| Updated At / By | Filled in by the hub |

To undo a mistake, use File → Version history in the Sheet.

## Hub boards

Two free-form boards on the hub, each with its own tab, created the first time
the hub asks for it (no need to rerun `setup`):

- **Bulletin Board** → `Ideas` tab: general ideas, with optional details.
- **Future Dive Site Ideas** → `Dive Site Ideas` tab: a site idea, who
  submitted it, and a feasibility rating. In the Feasibility column, `easy`
  is green, `some work` is yellow, `challenging` is red, and blank means not
  rated yet.

Anyone on the hub can add, edit or delete entries; there's no one assigned and
no due date. Each row records who added it and when, and changes are logged in
`Changes` too.

## Changing things later

**Change the dive password:** edit `PASSWORD` in Script Properties. It takes
effect immediately, with no redeploy.

**Change the hub's team key:** delete `private/team-hub-api-key.txt`, rebuild
the hub (`node tools/team-hub/build-team-hub.js`), put the new key in `HUB_KEY`,
and push `hub.html`.

**Change Code.gs:** paste the new version, then Deploy → Manage deployments →
edit (pencil) → Version: New version → Deploy. Saving alone doesn't update the
live script. This keeps the same URL.
