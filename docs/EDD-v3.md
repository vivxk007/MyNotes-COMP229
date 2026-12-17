# MyNotes • External Design Document v3

<img src="../client/public/mynotes-logo.png" width="170" alt="MyNotes logo">

Vivek Vadassery · 301372847  
Centennial College · COMP229 Web Application Development  
Individual project with professor approval

## Contents

1. [Overview](#overview)
2. [Structure](#structure)
3. [Authentication and data](#authentication-and-data)
4. [Navigation and wireframes](#navigation-and-wireframes)
5. [Screenshots](#screenshots)
6. [Testing and deployment](#testing-and-deployment)

## Overview

MyNotes stores short personal notes and checklists. A visitor can register or sign in. After signing in, the user sees their newest notes first and can create, read, edit or delete them. The user can also change their name, email and password. Deleting an account removes its notes. Both delete actions ask for confirmation.

## Structure

The Vite client starts in main.jsx. App.jsx handles navigation with React Router. Account.jsx displays account forms and the Users view. Notes.jsx contains the list and editor. Both use api.js to send JSON through fetch. Plain CSS uses a navy navigation bar, blue accents and white cards inspired by an electronic flight bag. Cards wrap into a single column on narrow screens.

Express runs on Node with CommonJS. server.js loads configuration and connects to MongoDB through Mongoose. Routes call the authentication middleware and controllers. Models define the two collections.

## Authentication and data

Registration and login return a public profile and a one-hour signed JWT. The browser keeps the token in sessionStorage and sends it as a Bearer token. Sign Out clears the tab's token. The server verifies the signature, expiry and account on protected requests. A rejected session sends the user back to Sign In. Passwords are hashed with bcryptjs and excluded from profile responses.

| Collection | Fields and rules |
|---|---|
| Users | _id, name, unique lowercase email, password hash, createdAt, updatedAt |
| Notes | _id, title, content, indexed owner referencing Users, createdAt, updatedAt |

One user can own many notes. The server gets the owner from the authenticated account. A lookup for another owner's note returns 404.

## Navigation and wireframes

The active link is underlined. My Notes stays active while editing or creating. Users shows only the current account.

```text
Guest   [Logo MyNotes]          [Home] [Sign Up] [Sign In]
Member  [Logo MyNotes] [Home] [My Notes] [Users] [My Profile] [Sign Out]

Home /                          Sign Up /signup
+--------------------------+    +--------------------------+
| Logo | Welcome + summary |    | Name     [_____________] |
|      | Sign Up | Sign In |    | Email    [_____________] |
| Member sees notes below  |    | Password [_____________] |
+--------------------------+    | [Sign Up]                |
                                +--------------------------+
Sign In /signin                 My Notes /notes
+--------------------------+    +--------------------------+
| Email    [_____________] |    | My Notes  [+ Create Note]|
| Password [_____________] |    | Date | Title             |
| [Sign In]                |    | Content                  |
+--------------------------+    | [Edit] [Delete]          |
                                +--------------------------+
Create /notes/new               Edit /notes/:id/edit
+--------------------------+    +--------------------------+
| Title   [______________] |    | Title   [Current title ] |
| Content [              ] |    | Content [Current text  ] |
| [Save Note] [Cancel]     |    | [Save Note] [Cancel]     |
+--------------------------+    +--------------------------+
Users /users                    My Profile /profile
+--------------------------+    +--------------------------+
| Current account          |    | Name and email fields    |
| Name and email           |    | Optional new password    |
| [Manage my profile]      |    | [Save Changes]           |
+--------------------------+    | [Delete Account]         |
                                +--------------------------+
Unknown URL  [Page not found] [Home]
```

## Screenshots

Local Cypress captures using a disposable account. The profile capture shows a name being edited.

![home](evidence/home.png)

![signup](evidence/signup.png)

![signin](evidence/signin.png)

![notes](evidence/notes.png)

![create](evidence/create.png)

![edit](evidence/edit.png)

![profile](evidence/profile.png)

![users](evidence/users.png)

![mobile](evidence/mobile.png)

## Testing and deployment

[Vitest output](evidence/unit.txt) covers guest navigation and the protected editor. [Cypress output](evidence/cypress.txt) covers account and note changes, sign-out and invalid tokens. Both suites passed two tests each. The separate Node privacy test passed with two local accounts.

Testing used localhost ports 5173 and 5051 with local MongoDB. Atlas and public hosting are pending verification. See the [deployment plan](../README.md#deployment-plan).
