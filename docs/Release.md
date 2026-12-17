# Product backlog and submission checklist

| Priority | Suggested task | Acceptance check | State |
|---|---|---|---|
| High | Build private note editor | Saved edits survive sign-out and login | Local pass |
| High | Manage accounts | Users shows only my profile and deletion requires confirmation | Local pass |
| High | Verify ownership | Second user cannot list, read, change or delete my notes | Local pass |
| Medium | Review mobile layout | Check navigation and forms on a phone | Screenshot captured, device review pending |
| High | Publish both services | Two test accounts work over HTTPS with Atlas | Pending |
| High | Record Cypress AI workflow | Recording, generated code and passing run are attached | Pending |
| High | Demonstrate continuous delivery | Main branch change appears on the live site | Pending |

## Second release

- [x] Implement guest and signed-in pages, logo, navigation and CRUD.
- [x] Save local screenshots and verify account isolation.
- [ ] Review the course rubric, update the actual backlog board and submit required links or archive. Keep Part 1 intact.

## Final release

- [x] Save EDD v3, unit output, Cypress spec and local screenshots.
- [ ] Use the course-approved AI Cypress recorder with a disposable account. Start a screen recording showing the integration, record sign-in and note creation, editing and deletion, then stop and export the generated spec separately. Replay it and capture the generated code and passing runner. Hide credentials and tokens. The existing spec was written directly and has no AI recording.
- [ ] After authorization, publish the reviewed Part 2 changes to main via pull request. Follow README deployment steps and enable automatic deployment from main. Add verified URLs and cloud screenshots to EDD v3.
- [ ] Capture the deployed Home page with URL. Create a new branch demo/home-copy from updated main. In client/src/App.jsx change “Welcome to MyNotes” to “Welcome aboard MyNotes” and update the matching unit and Cypress expectations. Run tests and build. With permission push the branch, capture the pull request, merge to main and capture the successful deployment log and updated Home at the same URL. Save before and after screenshots and commit ID.
- [ ] Review evidence for secrets, export the EDD in the required submission format, attach the repository and live links and submit through the course portal.
