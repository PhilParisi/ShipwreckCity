// The web address of the Power Automate flow behind /signups (the "When an
// HTTP request is received" trigger's URL). Set it once the flow exists; see
// tools/ms365-signups/SETUP.md. Leave it empty until then: the page runs in
// demo mode (a "Demo only" banner, example dives, any password works, nothing
// saved or emailed). Setting the URL turns demo mode off.
//
// The URL isn't a password: the flow answers nothing without the sign-up
// password, which lives only inside the flow (never in this public repo).
const SIGNUPS_API_URL = '';
