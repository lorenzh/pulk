---

title: Settings screens
description: The screens of the personal settings, exported from the Screens artifact, with layout, transitions, copy in English and German, and markup per state.
tags: [screens, ui, settings, design-system]
keywords: [settings, profile, appearance, security, notifications, connections, MCP connections, settings navigation, page footer, dialog]
---

# Settings

Status: current

The personal settings of the signed-in user, in five pages: Profile, Appearance, Security, Notifications and Connections. Profile collects changes and saves them through a footer; the other pages apply each change right away.

Entry points: the account menu at the bottom of the navigation, the page "Settings" and the setting actions in the command menu (`⌘K`), and on the phone the overview "Settings".

The states below show the main region (`hx-shell-main`) of the app shell. The navigation on the left is the frame; the copy tables list the frame's rows after the region's rows. Template values (names, dates, sessions, bots) are the screens' examples.

The German copy was translated by the exporter and is confirmed at Spec approval.

## Settings – loading

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** The head (56px, a fine line below) holds only the title "Settings" on the left. Below it the settings layout (`hx-settings`, at most 960px): on the left a settings navigation of 200px (`hx-settings-nav`) with the rows Profile, Appearance, Security, Notifications and Connections, the current page marked (`aria-current="page"`, on `accent`); on the right the page body (`hx-settings-body`) with sections (`hx-page-section`), each with a title and one sentence on the left above its fields. The navigation is shown with "Profile" current; the body is a status region "Loading" with two skeleton sections (`hx-skel-section`), each with four skeleton bars.
- **Transitions:**
  - Loaded → "Settings – profile"
  - A row of the settings navigation → that page ("Settings – profile", "– appearance", "– security", "– notifications", "– connections")

- **Copy:**

  | English                    | German                        |
  | -------------------------- | ----------------------------- |
  | Settings                   | Einstellungen                 |
  | Profile                    | Profil                        |
  | Appearance                 | Darstellung                   |
  | Security                   | Sicherheit                    |
  | Notifications              | Benachrichtigungen            |
  | Connections                | Verbindungen                  |
  | Loading                    | Lädt                          |
  | Navigation                 | Navigation                    |
  | pulk                       | pulk                          |
  | Collapse navigation (⌘B)   | Navigation einklappen (⌘B)    |
  | Search                     | Suchen                        |
  | ⌘                          | ⌘                             |
  | K                          | K                             |
  | Needs you: 4 waiting       | Braucht dich: 4 warten        |
  | Needs you, 4 waiting       | Braucht dich, 4 warten        |
  | Needs you                  | Braucht dich                  |
  | 4                          | 4                             |
  | Bots                       | Bots                          |
  | Reviewer, needs approval   | Reviewer, wartet auf Freigabe |
  | Reviewer                   | Reviewer                      |
  | needs approval             | wartet auf Freigabe           |
  | Builder, working           | Builder, arbeitet             |
  | Builder                    | Builder                       |
  | working                    | arbeitet                      |
  | Researcher, has a question | Researcher, hat eine Frage    |
  | Researcher                 | Researcher                    |
  | has a question             | hat eine Frage                |
  | Inbox, ready               | Inbox, bereit                 |
  | Inbox                      | Inbox                         |
  | ready                      | bereit                        |
  | Deploy, blocked            | Deploy, blockiert             |
  | Deploy                     | Deploy                        |
  | blocked                    | blockiert                     |
  | New bot                    | Neuer Bot                     |
  | +                          | +                             |
  | Teams                      | Teams                         |
  | Team release               | Team release                  |
  | Re                         | Re                            |
  | release                    | release                       |
  | Team docs                  | Team docs                     |
  | Do                         | Do                            |
  | docs                       | docs                          |
  | New team                   | Neues Team                    |
  | Sam Example, account menu  | Sam Example, Kontomenü        |
  | Sam Example                | Sam Example                   |
  | @sam                       | @sam                          |

- **Markup:**

  ```html
  <div class="hx-shell-main">
    <header class="hx-shell-head">
      <div class="hx-shell-heading">
        <h1 class="hx-shell-title">Settings</h1>
      </div>
    </header>
    <div class="hx-page-scroll">
      <div class="hx-settings">
        <nav class="hx-settings-nav" aria-label="Settings">
          <a href="#" class="hx-sidebar-item" aria-current="page">
            <span class="hx-sidebar-item-name">Profile</span>
          </a>
          <a href="#" class="hx-sidebar-item">
            <span class="hx-sidebar-item-name">Appearance</span>
          </a>
          <a href="#" class="hx-sidebar-item">
            <span class="hx-sidebar-item-name">Security</span>
          </a>
          <a href="#" class="hx-sidebar-item">
            <span class="hx-sidebar-item-name">Notifications</span>
          </a>
          <a href="#" class="hx-sidebar-item">
            <span class="hx-sidebar-item-name">Connections</span>
          </a>
        </nav>
        <div class="hx-settings-body">
          <div role="status" aria-label="Loading">
            <div class="hx-skel-section" aria-hidden="true">
              <span class="hx-skel"></span>
              <span class="hx-skel"></span>
              <span class="hx-skel"></span>
              <span class="hx-skel"></span>
            </div>
            <div class="hx-skel-section" aria-hidden="true">
              <span class="hx-skel"></span>
              <span class="hx-skel"></span>
              <span class="hx-skel"></span>
              <span class="hx-skel"></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  ```

## Settings – profile

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** The head (56px, a fine line below) holds only the title "Settings" on the left. Below it the settings layout (`hx-settings`, at most 960px): on the left a settings navigation of 200px (`hx-settings-nav`) with the rows Profile, Appearance, Security, Notifications and Connections, the current page marked (`aria-current="page"`, on `accent`); on the right the page body (`hx-settings-body`) with sections (`hx-page-section`), each with a title and one sentence on the left above its fields. Section "Profile": the large avatar with the outline button "Edit avatar" next to it, the field "Name", and the field "Handle" in mono with a confirmation line below it (a green check, `@sam` in inline code, "is yours. …"). Section "Email": the field "Email address" with a hint. At the bottom a page footer (`hx-page-foot--settings`) across the page, aligned with the column: on the left the muted note "Nothing changes until you save.", on the right "Discard" (outline) and "Save changes" (primary).
- **Transitions:**
  - "Edit avatar" → the penguin editor (the avatar editor of the sign-up)
  - "Discard" → resets the fields
  - "Save changes" → saves; if the hub does not answer → "Settings – profile, could not save"
  - A row of the settings navigation → that page ("Settings – profile", "– appearance", "– security", "– notifications", "– connections")

- **Copy:**

  | English                                                  | German                                                           |
  | -------------------------------------------------------- | ---------------------------------------------------------------- |
  | Settings                                                 | Einstellungen                                                    |
  | Profile                                                  | Profil                                                           |
  | Appearance                                               | Darstellung                                                      |
  | Security                                                 | Sicherheit                                                       |
  | Notifications                                            | Benachrichtigungen                                               |
  | Connections                                              | Verbindungen                                                     |
  | How you appear to your bots and, later, to other people. | Wie du für deine Bots und später für andere Menschen erscheinst. |
  | Edit avatar                                              | Avatar bearbeiten                                                |
  | Name                                                     | Name                                                             |
  | Handle                                                   | Handle                                                           |
  | @sam                                                     | @sam                                                             |
  | is yours. Bots and people mention you with it.           | gehört dir. Bots und Menschen erwähnen dich damit.               |
  | Email                                                    | E-Mail                                                           |
  | For sign-in and password reset.                          | Für die Anmeldung und das Zurücksetzen des Passworts.            |
  | Email address                                            | E-Mail-Adresse                                                   |
  | A change is confirmed by a link to the new address.      | Eine Änderung bestätigst du über einen Link an die neue Adresse. |
  | Nothing changes until you save.                          | Nichts ändert sich, bis du speicherst.                           |
  | Discard                                                  | Verwerfen                                                        |
  | Save changes                                             | Änderungen speichern                                             |
  | Navigation                                               | Navigation                                                       |
  | pulk                                                     | pulk                                                             |
  | Collapse navigation (⌘B)                                 | Navigation einklappen (⌘B)                                       |
  | Search                                                   | Suchen                                                           |
  | ⌘                                                        | ⌘                                                                |
  | K                                                        | K                                                                |
  | Needs you: 4 waiting                                     | Braucht dich: 4 warten                                           |
  | Needs you, 4 waiting                                     | Braucht dich, 4 warten                                           |
  | Needs you                                                | Braucht dich                                                     |
  | 4                                                        | 4                                                                |
  | Bots                                                     | Bots                                                             |
  | Reviewer, needs approval                                 | Reviewer, wartet auf Freigabe                                    |
  | Reviewer                                                 | Reviewer                                                         |
  | needs approval                                           | wartet auf Freigabe                                              |
  | Builder, working                                         | Builder, arbeitet                                                |
  | Builder                                                  | Builder                                                          |
  | working                                                  | arbeitet                                                         |
  | Researcher, has a question                               | Researcher, hat eine Frage                                       |
  | Researcher                                               | Researcher                                                       |
  | has a question                                           | hat eine Frage                                                   |
  | Inbox, ready                                             | Inbox, bereit                                                    |
  | Inbox                                                    | Inbox                                                            |
  | ready                                                    | bereit                                                           |
  | Deploy, blocked                                          | Deploy, blockiert                                                |
  | Deploy                                                   | Deploy                                                           |
  | blocked                                                  | blockiert                                                        |
  | New bot                                                  | Neuer Bot                                                        |
  | +                                                        | +                                                                |
  | Teams                                                    | Teams                                                            |
  | Team release                                             | Team release                                                     |
  | Re                                                       | Re                                                               |
  | release                                                  | release                                                          |
  | Team docs                                                | Team docs                                                        |
  | Do                                                       | Do                                                               |
  | docs                                                     | docs                                                             |
  | New team                                                 | Neues Team                                                       |
  | Sam Example, account menu                                | Sam Example, Kontomenü                                           |
  | Sam Example                                              | Sam Example                                                      |

- **Markup:**

  ```html
  <div class="hx-shell-main">
    <header class="hx-shell-head">
      <div class="hx-shell-heading">
        <h1 class="hx-shell-title">Settings</h1>
      </div>
    </header>
    <div class="hx-page-scroll">
      <div class="hx-settings">
        <nav class="hx-settings-nav" aria-label="Settings">
          <a href="#" class="hx-sidebar-item" aria-current="page">
            <span class="hx-sidebar-item-name">Profile</span>
          </a>
          <a href="#" class="hx-sidebar-item">
            <span class="hx-sidebar-item-name">Appearance</span>
          </a>
          <a href="#" class="hx-sidebar-item">
            <span class="hx-sidebar-item-name">Security</span>
          </a>
          <a href="#" class="hx-sidebar-item">
            <span class="hx-sidebar-item-name">Notifications</span>
          </a>
          <a href="#" class="hx-sidebar-item">
            <span class="hx-sidebar-item-name">Connections</span>
          </a>
        </nav>
        <div class="hx-settings-body">
          <section class="hx-page-section">
            <div>
              <h2>Profile</h2>
              <p>How you appear to your bots and, later, to other people.</p>
            </div>
            <div class="hx-fields">
              <div>
                <span class="hx-avatar hx-avatar--pg hx-avatar--xl" data-state="static" aria-hidden="true">
                  <!-- penguin -->
                </span>
                <button type="button" class="hx-btn hx-btn--outline">Edit avatar</button>
              </div>
              <label class="hx-field">
                <span class="hx-label">Name</span>
                <input class="hx-input" value="Sam Example" autocomplete="name">
              </label>
              <div class="hx-fields hx-fields--tight">
                <label class="hx-field">
                  <span class="hx-label">Handle</span>
                  <input class="hx-input hx-input--mono" value="sam" autocomplete="off" aria-describedby="h-msg">
                </label>
                <div class="hx-handle" id="h-msg"><svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="var(--state-done)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 6.5l2.3 2.3 4.7-5.3"></path></svg><code>@sam</code> is yours. Bots and people mention you with it.</div>
              </div>
            </div>
          </section>
          <section class="hx-page-section">
            <div>
              <h2>Email</h2>
              <p>For sign-in and password reset.</p>
            </div>
            <div class="hx-fields">
              <label class="hx-field">
                <span class="hx-label">Email address</span>
                <input class="hx-input" type="email" value="sam@example.com" autocomplete="email">
                <span class="hx-hint">A change is confirmed by a link to the new address.</span>
              </label>
            </div>
          </section>
        </div>
      </div>
    </div>
    <div class="hx-page-foot hx-page-foot--settings">
      <div class="hx-page-col">
        <span class="hx-page-foot-note">Nothing changes until you save.</span>
        <button type="button" class="hx-btn hx-btn--outline">Discard</button>
        <button type="button" class="hx-btn">Save changes</button>
      </div>
    </div>
  </div>
  ```

## Settings – profile, could not save

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** As "Settings – profile" after "Save changes" failed: an alert box (`hx-alert`) on top of the body with "Your changes were not saved." in bold and "The hub did not answer. Your entries are still here."; the fields keep what was typed. In the footer the note is empty and the primary button reads "Try again".
- **Transitions:**
  - "Try again" → saves again; on success → "Settings – profile"
  - "Discard" → resets the fields

- **Copy:**

  | English                                                  | German                                                           |
  | -------------------------------------------------------- | ---------------------------------------------------------------- |
  | Settings                                                 | Einstellungen                                                    |
  | Profile                                                  | Profil                                                           |
  | Appearance                                               | Darstellung                                                      |
  | Security                                                 | Sicherheit                                                       |
  | Notifications                                            | Benachrichtigungen                                               |
  | Connections                                              | Verbindungen                                                     |
  | Your changes were not saved.                             | Deine Änderungen wurden nicht gespeichert.                       |
  | The hub did not answer. Your entries are still here.     | Der Hub hat nicht geantwortet. Deine Eingaben sind noch da.      |
  | How you appear to your bots and, later, to other people. | Wie du für deine Bots und später für andere Menschen erscheinst. |
  | Edit avatar                                              | Avatar bearbeiten                                                |
  | Name                                                     | Name                                                             |
  | Handle                                                   | Handle                                                           |
  | @sam                                                     | @sam                                                             |
  | is yours. Bots and people mention you with it.           | gehört dir. Bots und Menschen erwähnen dich damit.               |
  | Email                                                    | E-Mail                                                           |
  | For sign-in and password reset.                          | Für die Anmeldung und das Zurücksetzen des Passworts.            |
  | Email address                                            | E-Mail-Adresse                                                   |
  | A change is confirmed by a link to the new address.      | Eine Änderung bestätigst du über einen Link an die neue Adresse. |
  | Discard                                                  | Verwerfen                                                        |
  | Try again                                                | Erneut versuchen                                                 |
  | Navigation                                               | Navigation                                                       |
  | pulk                                                     | pulk                                                             |
  | Collapse navigation (⌘B)                                 | Navigation einklappen (⌘B)                                       |
  | Search                                                   | Suchen                                                           |
  | ⌘                                                        | ⌘                                                                |
  | K                                                        | K                                                                |
  | Needs you: 4 waiting                                     | Braucht dich: 4 warten                                           |
  | Needs you, 4 waiting                                     | Braucht dich, 4 warten                                           |
  | Needs you                                                | Braucht dich                                                     |
  | 4                                                        | 4                                                                |
  | Bots                                                     | Bots                                                             |
  | Reviewer, needs approval                                 | Reviewer, wartet auf Freigabe                                    |
  | Reviewer                                                 | Reviewer                                                         |
  | needs approval                                           | wartet auf Freigabe                                              |
  | Builder, working                                         | Builder, arbeitet                                                |
  | Builder                                                  | Builder                                                          |
  | working                                                  | arbeitet                                                         |
  | Researcher, has a question                               | Researcher, hat eine Frage                                       |
  | Researcher                                               | Researcher                                                       |
  | has a question                                           | hat eine Frage                                                   |
  | Inbox, ready                                             | Inbox, bereit                                                    |
  | Inbox                                                    | Inbox                                                            |
  | ready                                                    | bereit                                                           |
  | Deploy, blocked                                          | Deploy, blockiert                                                |
  | Deploy                                                   | Deploy                                                           |
  | blocked                                                  | blockiert                                                        |
  | New bot                                                  | Neuer Bot                                                        |
  | +                                                        | +                                                                |
  | Teams                                                    | Teams                                                            |
  | Team release                                             | Team release                                                     |
  | Re                                                       | Re                                                               |
  | release                                                  | release                                                          |
  | Team docs                                                | Team docs                                                        |
  | Do                                                       | Do                                                               |
  | docs                                                     | docs                                                             |
  | New team                                                 | Neues Team                                                       |
  | Sam Example, account menu                                | Sam Example, Kontomenü                                           |
  | Sam Example                                              | Sam Example                                                      |

- **Markup:**

  ```html
  <div class="hx-shell-main">
    <header class="hx-shell-head">
      <div class="hx-shell-heading">
        <h1 class="hx-shell-title">Settings</h1>
      </div>
    </header>
    <div class="hx-page-scroll">
      <div class="hx-settings">
        <nav class="hx-settings-nav" aria-label="Settings">
          <a href="#" class="hx-sidebar-item" aria-current="page">
            <span class="hx-sidebar-item-name">Profile</span>
          </a>
          <a href="#" class="hx-sidebar-item">
            <span class="hx-sidebar-item-name">Appearance</span>
          </a>
          <a href="#" class="hx-sidebar-item">
            <span class="hx-sidebar-item-name">Security</span>
          </a>
          <a href="#" class="hx-sidebar-item">
            <span class="hx-sidebar-item-name">Notifications</span>
          </a>
          <a href="#" class="hx-sidebar-item">
            <span class="hx-sidebar-item-name">Connections</span>
          </a>
        </nav>
        <div class="hx-settings-body">
          <div class="hx-alert" role="alert">
            <div><b>Your changes were not saved.</b> The hub did not answer. Your entries are still here.</div>
          </div>
          <section class="hx-page-section">
            <div>
              <h2>Profile</h2>
              <p>How you appear to your bots and, later, to other people.</p>
            </div>
            <div class="hx-fields">
              <div>
                <span class="hx-avatar hx-avatar--pg hx-avatar--xl" data-state="static" aria-hidden="true">
                  <!-- penguin -->
                </span>
                <button type="button" class="hx-btn hx-btn--outline">Edit avatar</button>
              </div>
              <label class="hx-field">
                <span class="hx-label">Name</span>
                <input class="hx-input" value="Sam Example" autocomplete="name">
              </label>
              <div class="hx-fields hx-fields--tight">
                <label class="hx-field">
                  <span class="hx-label">Handle</span>
                  <input class="hx-input hx-input--mono" value="sam" autocomplete="off" aria-describedby="h-msg">
                </label>
                <div class="hx-handle" id="h-msg"><svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="var(--state-done)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 6.5l2.3 2.3 4.7-5.3"></path></svg><code>@sam</code> is yours. Bots and people mention you with it.</div>
              </div>
            </div>
          </section>
          <section class="hx-page-section">
            <div>
              <h2>Email</h2>
              <p>For sign-in and password reset.</p>
            </div>
            <div class="hx-fields">
              <label class="hx-field">
                <span class="hx-label">Email address</span>
                <input class="hx-input" type="email" value="sam@example.com" autocomplete="email">
                <span class="hx-hint">A change is confirmed by a link to the new address.</span>
              </label>
            </div>
          </section>
        </div>
      </div>
    </div>
    <div class="hx-page-foot hx-page-foot--settings">
      <div class="hx-page-col">
        <span class="hx-page-foot-note"></span>
        <button type="button" class="hx-btn hx-btn--outline">Discard</button>
        <button type="button" class="hx-btn">Try again</button>
      </div>
    </div>
  </div>
  ```

## Settings – appearance

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** The head (56px, a fine line below) holds only the title "Settings" on the left. Below it the settings layout (`hx-settings`, at most 960px): on the left a settings navigation of 200px (`hx-settings-nav`) with the rows Profile, Appearance, Security, Notifications and Connections, the current page marked (`aria-current="page"`, on `accent`); on the right the page body (`hx-settings-body`) with sections (`hx-page-section`), each with a title and one sentence on the left above its fields. On top of the body a line with the `done` mark: "Changes on this page apply right away." Section "Theme": a segmented control (`hx-seg`) with Light, Dark and System; the pressed one, System, is the secondary button, the others are ghost buttons. Section "Language": a narrow select with English and Deutsch. No footer.
- **Transitions:**
  - A theme button → switches the theme at once (`data-theme`)
  - The language select → switches the language of the interface at once
  - A row of the settings navigation → that page ("Settings – profile", "– appearance", "– security", "– notifications", "– connections")

- **Copy:**

  | English                                                      | German                                                                  |
  | ------------------------------------------------------------ | ----------------------------------------------------------------------- |
  | Settings                                                     | Einstellungen                                                           |
  | Profile                                                      | Profil                                                                  |
  | Appearance                                                   | Darstellung                                                             |
  | Security                                                     | Sicherheit                                                              |
  | Notifications                                                | Benachrichtigungen                                                      |
  | Connections                                                  | Verbindungen                                                            |
  | Changes on this page apply right away.                       | Änderungen auf dieser Seite gelten sofort.                              |
  | Theme                                                        | Theme                                                                   |
  | System follows the setting of your device.                   | System folgt der Einstellung deines Geräts.                             |
  | Light                                                        | Hell                                                                    |
  | Dark                                                         | Dunkel                                                                  |
  | System                                                       | System                                                                  |
  | Language                                                     | Sprache                                                                 |
  | For the interface. Bots answer in the language you write in. | Für die Oberfläche. Bots antworten in der Sprache, in der du schreibst. |
  | English                                                      | Englisch                                                                |
  | Deutsch                                                      | Deutsch                                                                 |
  | Navigation                                                   | Navigation                                                              |
  | pulk                                                         | pulk                                                                    |
  | Collapse navigation (⌘B)                                     | Navigation einklappen (⌘B)                                              |
  | Search                                                       | Suchen                                                                  |
  | ⌘                                                            | ⌘                                                                       |
  | K                                                            | K                                                                       |
  | Needs you: 4 waiting                                         | Braucht dich: 4 warten                                                  |
  | Needs you, 4 waiting                                         | Braucht dich, 4 warten                                                  |
  | Needs you                                                    | Braucht dich                                                            |
  | 4                                                            | 4                                                                       |
  | Bots                                                         | Bots                                                                    |
  | Reviewer, needs approval                                     | Reviewer, wartet auf Freigabe                                           |
  | Reviewer                                                     | Reviewer                                                                |
  | needs approval                                               | wartet auf Freigabe                                                     |
  | Builder, working                                             | Builder, arbeitet                                                       |
  | Builder                                                      | Builder                                                                 |
  | working                                                      | arbeitet                                                                |
  | Researcher, has a question                                   | Researcher, hat eine Frage                                              |
  | Researcher                                                   | Researcher                                                              |
  | has a question                                               | hat eine Frage                                                          |
  | Inbox, ready                                                 | Inbox, bereit                                                           |
  | Inbox                                                        | Inbox                                                                   |
  | ready                                                        | bereit                                                                  |
  | Deploy, blocked                                              | Deploy, blockiert                                                       |
  | Deploy                                                       | Deploy                                                                  |
  | blocked                                                      | blockiert                                                               |
  | New bot                                                      | Neuer Bot                                                               |
  | +                                                            | +                                                                       |
  | Teams                                                        | Teams                                                                   |
  | Team release                                                 | Team release                                                            |
  | Re                                                           | Re                                                                      |
  | release                                                      | release                                                                 |
  | Team docs                                                    | Team docs                                                               |
  | Do                                                           | Do                                                                      |
  | docs                                                         | docs                                                                    |
  | New team                                                     | Neues Team                                                              |
  | Sam Example, account menu                                    | Sam Example, Kontomenü                                                  |
  | Sam Example                                                  | Sam Example                                                             |
  | @sam                                                         | @sam                                                                    |

- **Markup:**

  ```html
  <div class="hx-shell-main">
    <header class="hx-shell-head">
      <div class="hx-shell-heading">
        <h1 class="hx-shell-title">Settings</h1>
      </div>
    </header>
    <div class="hx-page-scroll">
      <div class="hx-settings">
        <nav class="hx-settings-nav" aria-label="Settings">
          <a href="#" class="hx-sidebar-item">
            <span class="hx-sidebar-item-name">Profile</span>
          </a>
          <a href="#" class="hx-sidebar-item" aria-current="page">
            <span class="hx-sidebar-item-name">Appearance</span>
          </a>
          <a href="#" class="hx-sidebar-item">
            <span class="hx-sidebar-item-name">Security</span>
          </a>
          <a href="#" class="hx-sidebar-item">
            <span class="hx-sidebar-item-name">Notifications</span>
          </a>
          <a href="#" class="hx-sidebar-item">
            <span class="hx-sidebar-item-name">Connections</span>
          </a>
        </nav>
        <div class="hx-settings-body">
          <p class="hx-settings-now"><span class="hx-mark" data-state="done" aria-hidden="true"></span>Changes on this page apply right away.</p>
          <section class="hx-page-section">
            <div>
              <h2>Theme</h2>
              <p>System follows the setting of your device.</p>
            </div>
            <div class="hx-fields">
              <div class="hx-field">
                <span class="hx-sr-only" id="th2">Theme</span>
                <div class="hx-seg" role="group" aria-labelledby="th2">
                  <button type="button" class="hx-btn hx-btn--sm hx-btn--ghost" aria-pressed="false">Light</button>
                  <button type="button" class="hx-btn hx-btn--sm hx-btn--ghost" aria-pressed="false">Dark</button>
                  <button type="button" class="hx-btn hx-btn--sm hx-btn--secondary" aria-pressed="true">System</button>
                </div>
              </div>
            </div>
          </section>
          <section class="hx-page-section">
            <div>
              <h2>Language</h2>
              <p>For the interface. Bots answer in the language you write in.</p>
            </div>
            <div class="hx-fields">
              <label class="hx-field">
                <span class="hx-sr-only">Language</span>
                <select class="hx-select hx-select--narrow">
                  <option selected>English</option>
                  <option>Deutsch</option>
                </select>
              </label>
            </div>
          </section>
        </div>
      </div>
    </div>
  </div>
  ```

## Settings – security

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** The head (56px, a fine line below) holds only the title "Settings" on the left. Below it the settings layout (`hx-settings`, at most 960px): on the left a settings navigation of 200px (`hx-settings-nav`) with the rows Profile, Appearance, Security, Notifications and Connections, the current page marked (`aria-current="page"`, on `accent`); on the right the page body (`hx-settings-body`) with sections (`hx-page-section`), each with a title and one sentence on the left above its fields. Section "Password": the fields "Current password" and "New password" (with the hint "At least 12 characters.") and the outline button "Change password". Section "Two-factor sign-in": an item list (`hx-items`) with Authenticator app (date added, a green soft badge "On", ghost "Remove"), Passkey (one sentence, outline "Add passkey") and Recovery codes ("8 of 10 left", ghost "Make new codes"). Section "Sessions": one item per browser with the last activity; the current one has the outline badge "This browser", the others a ghost "Sign out"; below the list the outline button "Sign out everywhere else". No footer.
- **Transitions:**
  - "Change password" → changes it and signs out the other sessions
  - "Remove" → removes the authenticator app
  - "Add passkey" → the passkey prompt of the browser
  - "Make new codes" → shows ten new recovery codes
  - "Sign out" → ends that session; "Sign out everywhere else" → ends all other sessions
  - A row of the settings navigation → that page ("Settings – profile", "– appearance", "– security", "– notifications", "– connections")

- **Copy:**

  | English                                           | German                                                  |
  | ------------------------------------------------- | ------------------------------------------------------- |
  | Settings                                          | Einstellungen                                           |
  | Profile                                           | Profil                                                  |
  | Appearance                                        | Darstellung                                             |
  | Security                                          | Sicherheit                                              |
  | Notifications                                     | Benachrichtigungen                                      |
  | Connections                                       | Verbindungen                                            |
  | Password                                          | Passwort                                                |
  | Other sessions are signed out when you change it. | Andere Sitzungen werden abgemeldet, wenn du es änderst. |
  | Current password                                  | Aktuelles Passwort                                      |
  | New password                                      | Neues Passwort                                          |
  | At least 12 characters.                           | Mindestens 12 Zeichen.                                  |
  | Change password                                   | Passwort ändern                                         |
  | Two-factor sign-in                                | Zwei-Faktor-Anmeldung                                   |
  | A second step after the password.                 | Ein zweiter Schritt nach dem Passwort.                  |
  | Authenticator app                                 | Authenticator-App                                       |
  | Added 3 Nov 2026                                  | Hinzugefügt am 3. Nov. 2026                             |
  | On                                                | An                                                      |
  | Remove                                            | Entfernen                                               |
  | Passkey                                           | Passkey                                                 |
  | Sign in with your fingerprint, face or device PIN | Anmelden mit Fingerabdruck, Gesicht oder Geräte-PIN     |
  | Add passkey                                       | Passkey hinzufügen                                      |
  | Recovery codes                                    | Wiederherstellungscodes                                 |
  | 8 of 10 left                                      | 8 von 10 übrig                                          |
  | Make new codes                                    | Neue Codes erzeugen                                     |
  | Sessions                                          | Sitzungen                                               |
  | Where you are signed in.                          | Wo du angemeldet bist.                                  |
  | Firefox on Linux                                  | Firefox auf Linux                                       |
  | Active now                                        | Gerade aktiv                                            |
  | This browser                                      | Dieser Browser                                          |
  | Chrome on Android                                 | Chrome auf Android                                      |
  | Yesterday, 19:20                                  | Gestern, 19:20                                          |
  | Sign out                                          | Abmelden                                                |
  | Safari on macOS                                   | Safari auf macOS                                        |
  | 20 Nov 2026                                       | 20. Nov. 2026                                           |
  | Sign out everywhere else                          | Überall sonst abmelden                                  |
  | Navigation                                        | Navigation                                              |
  | pulk                                              | pulk                                                    |
  | Collapse navigation (⌘B)                          | Navigation einklappen (⌘B)                              |
  | Search                                            | Suchen                                                  |
  | ⌘                                                 | ⌘                                                       |
  | K                                                 | K                                                       |
  | Needs you: 4 waiting                              | Braucht dich: 4 warten                                  |
  | Needs you, 4 waiting                              | Braucht dich, 4 warten                                  |
  | Needs you                                         | Braucht dich                                            |
  | 4                                                 | 4                                                       |
  | Bots                                              | Bots                                                    |
  | Reviewer, needs approval                          | Reviewer, wartet auf Freigabe                           |
  | Reviewer                                          | Reviewer                                                |
  | needs approval                                    | wartet auf Freigabe                                     |
  | Builder, working                                  | Builder, arbeitet                                       |
  | Builder                                           | Builder                                                 |
  | working                                           | arbeitet                                                |
  | Researcher, has a question                        | Researcher, hat eine Frage                              |
  | Researcher                                        | Researcher                                              |
  | has a question                                    | hat eine Frage                                          |
  | Inbox, ready                                      | Inbox, bereit                                           |
  | Inbox                                             | Inbox                                                   |
  | ready                                             | bereit                                                  |
  | Deploy, blocked                                   | Deploy, blockiert                                       |
  | Deploy                                            | Deploy                                                  |
  | blocked                                           | blockiert                                               |
  | New bot                                           | Neuer Bot                                               |
  | +                                                 | +                                                       |
  | Teams                                             | Teams                                                   |
  | Team release                                      | Team release                                            |
  | Re                                                | Re                                                      |
  | release                                           | release                                                 |
  | Team docs                                         | Team docs                                               |
  | Do                                                | Do                                                      |
  | docs                                              | docs                                                    |
  | New team                                          | Neues Team                                              |
  | Sam Example, account menu                         | Sam Example, Kontomenü                                  |
  | Sam Example                                       | Sam Example                                             |
  | @sam                                              | @sam                                                    |

- **Markup:**

  ```html
  <div class="hx-shell-main">
    <header class="hx-shell-head">
      <div class="hx-shell-heading">
        <h1 class="hx-shell-title">Settings</h1>
      </div>
    </header>
    <div class="hx-page-scroll">
      <div class="hx-settings">
        <nav class="hx-settings-nav" aria-label="Settings">
          <a href="#" class="hx-sidebar-item">
            <span class="hx-sidebar-item-name">Profile</span>
          </a>
          <a href="#" class="hx-sidebar-item">
            <span class="hx-sidebar-item-name">Appearance</span>
          </a>
          <a href="#" class="hx-sidebar-item" aria-current="page">
            <span class="hx-sidebar-item-name">Security</span>
          </a>
          <a href="#" class="hx-sidebar-item">
            <span class="hx-sidebar-item-name">Notifications</span>
          </a>
          <a href="#" class="hx-sidebar-item">
            <span class="hx-sidebar-item-name">Connections</span>
          </a>
        </nav>
        <div class="hx-settings-body">
          <section class="hx-page-section">
            <div>
              <h2>Password</h2>
              <p>Other sessions are signed out when you change it.</p>
            </div>
            <div class="hx-fields">
              <label class="hx-field">
                <span class="hx-label">Current password</span>
                <input class="hx-input" type="password" autocomplete="current-password">
              </label>
              <label class="hx-field">
                <span class="hx-label">New password</span>
                <input class="hx-input" type="password" autocomplete="new-password">
                <span class="hx-hint">At least 12 characters.</span>
              </label>
              <div>
                <button type="button" class="hx-btn hx-btn--outline">Change password</button>
              </div>
            </div>
          </section>
          <section class="hx-page-section">
            <div>
              <h2>Two-factor sign-in</h2>
              <p>A second step after the password.</p>
            </div>
            <div class="hx-fields">
              <div class="hx-items">
                <div class="hx-item hx-item--wrap">
                  <div>
                    <div>Authenticator app</div>
                    <div>Added 3 Nov 2026</div>
                  </div>
                  <span class="hx-badge hx-badge--ok-soft">On</span>
                  <button type="button" class="hx-btn hx-btn--ghost hx-btn--sm">Remove</button>
                </div>
                <div class="hx-item hx-item--wrap">
                  <div>
                    <div>Passkey</div>
                    <div>Sign in with your fingerprint, face or device PIN</div>
                  </div>
                  <button type="button" class="hx-btn hx-btn--outline hx-btn--sm">Add passkey</button>
                </div>
                <div class="hx-item hx-item--wrap">
                  <div>
                    <div>Recovery codes</div>
                    <div>8 of 10 left</div>
                  </div>
                  <button type="button" class="hx-btn hx-btn--ghost hx-btn--sm">Make new codes</button>
                </div>
              </div>
            </div>
          </section>
          <section class="hx-page-section">
            <div>
              <h2>Sessions</h2>
              <p>Where you are signed in.</p>
            </div>
            <div class="hx-fields">
              <div class="hx-items">
                <div class="hx-item hx-item--wrap">
                  <div>
                    <div>Firefox on Linux</div>
                    <div>Active now</div>
                  </div>
                  <span class="hx-badge hx-badge--outline">This browser</span>
                </div>
                <div class="hx-item hx-item--wrap">
                  <div>
                    <div>Chrome on Android</div>
                    <div>Yesterday, 19:20</div>
                  </div>
                  <button type="button" class="hx-btn hx-btn--ghost hx-btn--sm">Sign out</button>
                </div>
                <div class="hx-item hx-item--wrap">
                  <div>
                    <div>Safari on macOS</div>
                    <div>20 Nov 2026</div>
                  </div>
                  <button type="button" class="hx-btn hx-btn--ghost hx-btn--sm">Sign out</button>
                </div>
              </div>
              <div>
                <button type="button" class="hx-btn hx-btn--outline">Sign out everywhere else</button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  </div>
  ```

## Settings – notifications

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** The head (56px, a fine line below) holds only the title "Settings" on the left. Below it the settings layout (`hx-settings`, at most 960px): on the left a settings navigation of 200px (`hx-settings-nav`) with the rows Profile, Appearance, Security, Notifications and Connections, the current page marked (`aria-current="page"`, on `accent`); on the right the page body (`hx-settings-body`) with sections (`hx-page-section`), each with a title and one sentence on the left above its fields. On top of the body a line with the `done` mark: "Changes on this page apply right away." Three sections of item lists, each item with a title and a muted line on the left and a switch on the right: "When something needs you" (In the browser, Push to this device, Email), "When a bot is done" (Finished a task you gave it, Finished in a team) and "Quiet hours" (one switch, then two selects "From" 22:00 and "Until" 07:00 side by side in a two-column grid, and a hint below).
- **Transitions:**
  - A switch → turns that notification on or off at once
  - "From" / "Until" → sets the quiet hours
  - A row of the settings navigation → that page ("Settings – profile", "– appearance", "– security", "– notifications", "– connections")

- **Copy:**

  | English                                                        | German                                                           |
  | -------------------------------------------------------------- | ---------------------------------------------------------------- |
  | Settings                                                       | Einstellungen                                                    |
  | Profile                                                        | Profil                                                           |
  | Appearance                                                     | Darstellung                                                      |
  | Security                                                       | Sicherheit                                                       |
  | Notifications                                                  | Benachrichtigungen                                               |
  | Connections                                                    | Verbindungen                                                     |
  | Changes on this page apply right away.                         | Änderungen auf dieser Seite gelten sofort.                       |
  | When something needs you                                       | Wenn etwas dich braucht                                          |
  | Approvals, questions, blocked bots and paused teams.           | Freigaben, Fragen, blockierte Bots und pausierte Teams.          |
  | In the browser                                                 | Im Browser                                                       |
  | While pulk is open in a tab                                    | Solange pulk in einem Tab offen ist                              |
  | Push to this device                                            | Push auf dieses Gerät                                            |
  | Also when pulk is closed                                       | Auch wenn pulk geschlossen ist                                   |
  | Email                                                          | E-Mail                                                           |
  | Only if nothing was answered after 15 minutes                  | Nur wenn nach 15 Minuten nichts beantwortet wurde                |
  | When a bot is done                                             | Wenn ein Bot fertig ist                                          |
  | Finished a task you gave it                                    | Hat eine Aufgabe von dir erledigt                                |
  | In the browser and as push                                     | Im Browser und als Push                                          |
  | Finished in a team                                             | Im Team fertig                                                   |
  | Only when you were mentioned                                   | Nur wenn du erwähnt wurdest                                      |
  | Quiet hours                                                    | Ruhezeiten                                                       |
  | No push and no email at night                                  | Nachts kein Push und keine E-Mail                                |
  | From                                                           | Von                                                              |
  | 22:00                                                          | 22:00                                                            |
  | Until                                                          | Bis                                                              |
  | 07:00                                                          | 07:00                                                            |
  | Bots keep working. Only push and email wait until the morning. | Bots arbeiten weiter. Nur Push und E-Mail warten bis zum Morgen. |
  | Navigation                                                     | Navigation                                                       |
  | pulk                                                           | pulk                                                             |
  | Collapse navigation (⌘B)                                       | Navigation einklappen (⌘B)                                       |
  | Search                                                         | Suchen                                                           |
  | ⌘                                                              | ⌘                                                                |
  | K                                                              | K                                                                |
  | Needs you: 4 waiting                                           | Braucht dich: 4 warten                                           |
  | Needs you, 4 waiting                                           | Braucht dich, 4 warten                                           |
  | Needs you                                                      | Braucht dich                                                     |
  | 4                                                              | 4                                                                |
  | Bots                                                           | Bots                                                             |
  | Reviewer, needs approval                                       | Reviewer, wartet auf Freigabe                                    |
  | Reviewer                                                       | Reviewer                                                         |
  | needs approval                                                 | wartet auf Freigabe                                              |
  | Builder, working                                               | Builder, arbeitet                                                |
  | Builder                                                        | Builder                                                          |
  | working                                                        | arbeitet                                                         |
  | Researcher, has a question                                     | Researcher, hat eine Frage                                       |
  | Researcher                                                     | Researcher                                                       |
  | has a question                                                 | hat eine Frage                                                   |
  | Inbox, ready                                                   | Inbox, bereit                                                    |
  | Inbox                                                          | Inbox                                                            |
  | ready                                                          | bereit                                                           |
  | Deploy, blocked                                                | Deploy, blockiert                                                |
  | Deploy                                                         | Deploy                                                           |
  | blocked                                                        | blockiert                                                        |
  | New bot                                                        | Neuer Bot                                                        |
  | +                                                              | +                                                                |
  | Teams                                                          | Teams                                                            |
  | Team release                                                   | Team release                                                     |
  | Re                                                             | Re                                                               |
  | release                                                        | release                                                          |
  | Team docs                                                      | Team docs                                                        |
  | Do                                                             | Do                                                               |
  | docs                                                           | docs                                                             |
  | New team                                                       | Neues Team                                                       |
  | Sam Example, account menu                                      | Sam Example, Kontomenü                                           |
  | Sam Example                                                    | Sam Example                                                      |
  | @sam                                                           | @sam                                                             |

- **Markup:**

  ```html
  <div class="hx-shell-main">
    <header class="hx-shell-head">
      <div class="hx-shell-heading">
        <h1 class="hx-shell-title">Settings</h1>
      </div>
    </header>
    <div class="hx-page-scroll">
      <div class="hx-settings">
        <nav class="hx-settings-nav" aria-label="Settings">
          <a href="#" class="hx-sidebar-item">
            <span class="hx-sidebar-item-name">Profile</span>
          </a>
          <a href="#" class="hx-sidebar-item">
            <span class="hx-sidebar-item-name">Appearance</span>
          </a>
          <a href="#" class="hx-sidebar-item">
            <span class="hx-sidebar-item-name">Security</span>
          </a>
          <a href="#" class="hx-sidebar-item" aria-current="page">
            <span class="hx-sidebar-item-name">Notifications</span>
          </a>
          <a href="#" class="hx-sidebar-item">
            <span class="hx-sidebar-item-name">Connections</span>
          </a>
        </nav>
        <div class="hx-settings-body">
          <p class="hx-settings-now"><span class="hx-mark" data-state="done" aria-hidden="true"></span>Changes on this page apply right away.</p>
          <section class="hx-page-section">
            <div>
              <h2>When something needs you</h2>
              <p>Approvals, questions, blocked bots and paused teams.</p>
            </div>
            <div class="hx-fields">
              <div class="hx-items">
                <div class="hx-item">
                  <div>
                    <div>In the browser</div>
                    <div>While pulk is open in a tab</div>
                  </div>
                  <button type="button" class="hx-switch" role="switch" aria-checked="true" aria-label="In the browser"></button>
                </div>
                <div class="hx-item">
                  <div>
                    <div>Push to this device</div>
                    <div>Also when pulk is closed</div>
                  </div>
                  <button type="button" class="hx-switch" role="switch" aria-checked="true" aria-label="Push to this device"></button>
                </div>
                <div class="hx-item">
                  <div>
                    <div>Email</div>
                    <div>Only if nothing was answered after 15 minutes</div>
                  </div>
                  <button type="button" class="hx-switch" role="switch" aria-checked="false" aria-label="Email"></button>
                </div>
              </div>
            </div>
          </section>
          <section class="hx-page-section">
            <div>
              <h2>When a bot is done</h2>
            </div>
            <div class="hx-fields">
              <div class="hx-items">
                <div class="hx-item">
                  <div>
                    <div>Finished a task you gave it</div>
                    <div>In the browser and as push</div>
                  </div>
                  <button type="button" class="hx-switch" role="switch" aria-checked="true" aria-label="Finished a task you gave it"></button>
                </div>
                <div class="hx-item">
                  <div>
                    <div>Finished in a team</div>
                    <div>Only when you were mentioned</div>
                  </div>
                  <button type="button" class="hx-switch" role="switch" aria-checked="false" aria-label="Finished in a team"></button>
                </div>
              </div>
            </div>
          </section>
          <section class="hx-page-section">
            <div>
              <h2>Quiet hours</h2>
            </div>
            <div class="hx-fields">
              <div class="hx-items">
                <div class="hx-item">
                  <div>
                    <div>Quiet hours</div>
                    <div>No push and no email at night</div>
                  </div>
                  <button type="button" class="hx-switch" role="switch" aria-checked="true" aria-label="Quiet hours"></button>
                </div>
              </div>
              <div class="hx-grid-2">
                <label class="hx-field">
                  <span class="hx-label">From</span>
                  <select class="hx-select">
                    <option selected>22:00</option>
                  </select>
                </label>
                <label class="hx-field">
                  <span class="hx-label">Until</span>
                  <select class="hx-select">
                    <option selected>07:00</option>
                  </select>
                </label>
              </div>
              <span class="hx-hint">Bots keep working. Only push and email wait until the morning.</span>
            </div>
          </section>
        </div>
      </div>
    </div>
  </div>
  ```

## Settings – connections

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** The head (56px, a fine line below) holds only the title "Settings" on the left. Below it the settings layout (`hx-settings`, at most 960px): on the left a settings navigation of 200px (`hx-settings-nav`) with the rows Profile, Appearance, Security, Notifications and Connections, the current page marked (`aria-current="page"`, on `accent`); on the right the page body (`hx-settings-body`) with sections (`hx-page-section`), each with a title and one sentence on the left above its fields. On top of the body a line with the `done` mark: "Changes on this page apply right away." Section "MCP connections": one card per account (`hx-need hx-conn`). The card head has a two-letter logo tile, the service name and one muted line, and on the right the action. Azure DevOps and GitHub are connected ("Connected as …", ghost "Disconnect") and list under the muted label "Bots that may use it" one row per bot (small avatar, name, a switch on the right). Linear is "Not connected" with the outline button "Connect". Below the cards the outline button "Add connection" with a plus icon.
- **Transitions:**
  - "Disconnect" → removes the connection
  - A bot switch → allows or forbids that bot the connection at once
  - "Connect" on Linear → "Settings – connections, connect Linear"
  - "Add connection" → chooses a service to connect
  - A row of the settings navigation → that page ("Settings – profile", "– appearance", "– security", "– notifications", "– connections")

- **Copy:**

  | English                                                                                       | German                                                                                                         |
  | --------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
  | Settings                                                                                      | Einstellungen                                                                                                  |
  | Profile                                                                                       | Profil                                                                                                         |
  | Appearance                                                                                    | Darstellung                                                                                                    |
  | Security                                                                                      | Sicherheit                                                                                                     |
  | Notifications                                                                                 | Benachrichtigungen                                                                                             |
  | Connections                                                                                   | Verbindungen                                                                                                   |
  | Changes on this page apply right away.                                                        | Änderungen auf dieser Seite gelten sofort.                                                                     |
  | MCP connections                                                                               | MCP-Verbindungen                                                                                               |
  | Your own accounts. Bots act with your rights when they use them, and only the bots you allow. | Deine eigenen Konten. Bots handeln mit deinen Rechten, wenn sie sie nutzen, und nur die Bots, die du erlaubst. |
  | AZ                                                                                            | AZ                                                                                                             |
  | Azure DevOps                                                                                  | Azure DevOps                                                                                                   |
  | Connected as sam@example.com · token valid until 16 Jan 2027                                  | Verbunden als sam@example.com · Token gültig bis 16. Jan. 2027                                                 |
  | Disconnect                                                                                    | Trennen                                                                                                        |
  | Bots that may use it                                                                          | Bots, die sie nutzen dürfen                                                                                    |
  | Builder                                                                                       | Builder                                                                                                        |
  | Builder may use Azure DevOps                                                                  | Builder darf Azure DevOps nutzen                                                                               |
  | Reviewer                                                                                      | Reviewer                                                                                                       |
  | Reviewer may use Azure DevOps                                                                 | Reviewer darf Azure DevOps nutzen                                                                              |
  | Researcher                                                                                    | Researcher                                                                                                     |
  | Researcher may use Azure DevOps                                                               | Researcher darf Azure DevOps nutzen                                                                            |
  | GH                                                                                            | GH                                                                                                             |
  | GitHub                                                                                        | GitHub                                                                                                         |
  | Connected as @sam                                                                             | Verbunden als @sam                                                                                             |
  | Builder may use GitHub                                                                        | Builder darf GitHub nutzen                                                                                     |
  | Reviewer may use GitHub                                                                       | Reviewer darf GitHub nutzen                                                                                    |
  | Deploy                                                                                        | Deploy                                                                                                         |
  | Deploy may use GitHub                                                                         | Deploy darf GitHub nutzen                                                                                      |
  | LI                                                                                            | LI                                                                                                             |
  | Linear                                                                                        | Linear                                                                                                         |
  | Not connected                                                                                 | Nicht verbunden                                                                                                |
  | Connect                                                                                       | Verbinden                                                                                                      |
  | Add connection                                                                                | Verbindung hinzufügen                                                                                          |
  | Navigation                                                                                    | Navigation                                                                                                     |
  | pulk                                                                                          | pulk                                                                                                           |
  | Collapse navigation (⌘B)                                                                      | Navigation einklappen (⌘B)                                                                                     |
  | Search                                                                                        | Suchen                                                                                                         |
  | ⌘                                                                                             | ⌘                                                                                                              |
  | K                                                                                             | K                                                                                                              |
  | Needs you: 4 waiting                                                                          | Braucht dich: 4 warten                                                                                         |
  | Needs you, 4 waiting                                                                          | Braucht dich, 4 warten                                                                                         |
  | Needs you                                                                                     | Braucht dich                                                                                                   |
  | 4                                                                                             | 4                                                                                                              |
  | Bots                                                                                          | Bots                                                                                                           |
  | Reviewer, needs approval                                                                      | Reviewer, wartet auf Freigabe                                                                                  |
  | needs approval                                                                                | wartet auf Freigabe                                                                                            |
  | Builder, working                                                                              | Builder, arbeitet                                                                                              |
  | working                                                                                       | arbeitet                                                                                                       |
  | Researcher, has a question                                                                    | Researcher, hat eine Frage                                                                                     |
  | has a question                                                                                | hat eine Frage                                                                                                 |
  | Inbox, ready                                                                                  | Inbox, bereit                                                                                                  |
  | Inbox                                                                                         | Inbox                                                                                                          |
  | ready                                                                                         | bereit                                                                                                         |
  | Deploy, blocked                                                                               | Deploy, blockiert                                                                                              |
  | blocked                                                                                       | blockiert                                                                                                      |
  | New bot                                                                                       | Neuer Bot                                                                                                      |
  | +                                                                                             | +                                                                                                              |
  | Teams                                                                                         | Teams                                                                                                          |
  | Team release                                                                                  | Team release                                                                                                   |
  | Re                                                                                            | Re                                                                                                             |
  | release                                                                                       | release                                                                                                        |
  | Team docs                                                                                     | Team docs                                                                                                      |
  | Do                                                                                            | Do                                                                                                             |
  | docs                                                                                          | docs                                                                                                           |
  | New team                                                                                      | Neues Team                                                                                                     |
  | Sam Example, account menu                                                                     | Sam Example, Kontomenü                                                                                         |
  | Sam Example                                                                                   | Sam Example                                                                                                    |
  | @sam                                                                                          | @sam                                                                                                           |

- **Markup:**

  ```html
  <div class="hx-shell-main">
    <header class="hx-shell-head">
      <div class="hx-shell-heading">
        <h1 class="hx-shell-title">Settings</h1>
      </div>
    </header>
    <div class="hx-page-scroll">
      <div class="hx-settings">
        <nav class="hx-settings-nav" aria-label="Settings">
          <a href="#" class="hx-sidebar-item">
            <span class="hx-sidebar-item-name">Profile</span>
          </a>
          <a href="#" class="hx-sidebar-item">
            <span class="hx-sidebar-item-name">Appearance</span>
          </a>
          <a href="#" class="hx-sidebar-item">
            <span class="hx-sidebar-item-name">Security</span>
          </a>
          <a href="#" class="hx-sidebar-item">
            <span class="hx-sidebar-item-name">Notifications</span>
          </a>
          <a href="#" class="hx-sidebar-item" aria-current="page">
            <span class="hx-sidebar-item-name">Connections</span>
          </a>
        </nav>
        <div class="hx-settings-body">
          <p class="hx-settings-now"><span class="hx-mark" data-state="done" aria-hidden="true"></span>Changes on this page apply right away.</p>
          <section class="hx-page-section">
            <div>
              <h2>MCP connections</h2>
              <p>Your own accounts. Bots act with your rights when they use them, and only the bots you allow.</p>
            </div>
            <div class="hx-fields">
              <div class="hx-need-list">
                <div class="hx-need hx-conn">
                  <div class="hx-conn-head">
                    <span class="hx-conn-logo" aria-hidden="true">AZ</span>
                    <div>
                      <div>Azure DevOps</div>
                      <div>Connected as sam@example.com · token valid until 16 Jan 2027</div>
                    </div>
                    <button type="button" class="hx-btn hx-btn--ghost hx-btn--sm">Disconnect</button>
                  </div>
                  <div>
                    <span class="hx-label hx-label--muted">Bots that may use it</span>
                    <div class="hx-switch-row">
                      <span><span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true"><!-- penguin --></span>Builder</span>
                      <button type="button" class="hx-switch" role="switch" aria-checked="true" aria-label="Builder may use Azure DevOps"></button>
                    </div>
                    <div class="hx-switch-row">
                      <span><span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true"><!-- penguin --></span>Reviewer</span>
                      <button type="button" class="hx-switch" role="switch" aria-checked="true" aria-label="Reviewer may use Azure DevOps"></button>
                    </div>
                    <div class="hx-switch-row">
                      <span><span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true"><!-- penguin --></span>Researcher</span>
                      <button type="button" class="hx-switch" role="switch" aria-checked="false" aria-label="Researcher may use Azure DevOps"></button>
                    </div>
                  </div>
                </div>
                <div class="hx-need hx-conn">
                  <div class="hx-conn-head">
                    <span class="hx-conn-logo" aria-hidden="true">GH</span>
                    <div>
                      <div>GitHub</div>
                      <div>Connected as @sam</div>
                    </div>
                    <button type="button" class="hx-btn hx-btn--ghost hx-btn--sm">Disconnect</button>
                  </div>
                  <div>
                    <span class="hx-label hx-label--muted">Bots that may use it</span>
                    <div class="hx-switch-row">
                      <span><span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true"><!-- penguin --></span>Builder</span>
                      <button type="button" class="hx-switch" role="switch" aria-checked="true" aria-label="Builder may use GitHub"></button>
                    </div>
                    <div class="hx-switch-row">
                      <span><span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true"><!-- penguin --></span>Reviewer</span>
                      <button type="button" class="hx-switch" role="switch" aria-checked="true" aria-label="Reviewer may use GitHub"></button>
                    </div>
                    <div class="hx-switch-row">
                      <span><span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true"><!-- penguin --></span>Deploy</span>
                      <button type="button" class="hx-switch" role="switch" aria-checked="true" aria-label="Deploy may use GitHub"></button>
                    </div>
                  </div>
                </div>
                <div class="hx-need hx-conn">
                  <div class="hx-conn-head">
                    <span class="hx-conn-logo" aria-hidden="true">LI</span>
                    <div>
                      <div>Linear</div>
                      <div>Not connected</div>
                    </div>
                    <button type="button" class="hx-btn hx-btn--outline">Connect</button>
                  </div>
                </div>
              </div>
              <div>
                <button type="button" class="hx-btn hx-btn--outline"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M8 3v10M3 8h10"></path></svg>Add connection</button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  </div>
  ```

## Settings – connections, token expired

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** As "Settings – connections", but the token of Azure DevOps has expired: its muted line reads "Expired on 24 Nov 2026 · bots cannot use it", the card head wraps, and its action is the primary button "Connect again" in place of "Disconnect".
- **Transitions:**
  - "Connect again" → signs in at Azure DevOps again
  - The rest → as in "Settings – connections"

- **Copy:**

  | English                                                                                       | German                                                                                                         |
  | --------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
  | Settings                                                                                      | Einstellungen                                                                                                  |
  | Profile                                                                                       | Profil                                                                                                         |
  | Appearance                                                                                    | Darstellung                                                                                                    |
  | Security                                                                                      | Sicherheit                                                                                                     |
  | Notifications                                                                                 | Benachrichtigungen                                                                                             |
  | Connections                                                                                   | Verbindungen                                                                                                   |
  | Changes on this page apply right away.                                                        | Änderungen auf dieser Seite gelten sofort.                                                                     |
  | MCP connections                                                                               | MCP-Verbindungen                                                                                               |
  | Your own accounts. Bots act with your rights when they use them, and only the bots you allow. | Deine eigenen Konten. Bots handeln mit deinen Rechten, wenn sie sie nutzen, und nur die Bots, die du erlaubst. |
  | AZ                                                                                            | AZ                                                                                                             |
  | Azure DevOps                                                                                  | Azure DevOps                                                                                                   |
  | Expired on 24 Nov 2026 · bots cannot use it                                                   | Abgelaufen am 24. Nov. 2026 · Bots können sie nicht nutzen                                                     |
  | Connect again                                                                                 | Neu verbinden                                                                                                  |
  | Bots that may use it                                                                          | Bots, die sie nutzen dürfen                                                                                    |
  | Builder                                                                                       | Builder                                                                                                        |
  | Builder may use Azure DevOps                                                                  | Builder darf Azure DevOps nutzen                                                                               |
  | Reviewer                                                                                      | Reviewer                                                                                                       |
  | Reviewer may use Azure DevOps                                                                 | Reviewer darf Azure DevOps nutzen                                                                              |
  | Researcher                                                                                    | Researcher                                                                                                     |
  | Researcher may use Azure DevOps                                                               | Researcher darf Azure DevOps nutzen                                                                            |
  | GH                                                                                            | GH                                                                                                             |
  | GitHub                                                                                        | GitHub                                                                                                         |
  | Connected as @sam                                                                             | Verbunden als @sam                                                                                             |
  | Disconnect                                                                                    | Trennen                                                                                                        |
  | Builder may use GitHub                                                                        | Builder darf GitHub nutzen                                                                                     |
  | Reviewer may use GitHub                                                                       | Reviewer darf GitHub nutzen                                                                                    |
  | Deploy                                                                                        | Deploy                                                                                                         |
  | Deploy may use GitHub                                                                         | Deploy darf GitHub nutzen                                                                                      |
  | LI                                                                                            | LI                                                                                                             |
  | Linear                                                                                        | Linear                                                                                                         |
  | Not connected                                                                                 | Nicht verbunden                                                                                                |
  | Connect                                                                                       | Verbinden                                                                                                      |
  | Add connection                                                                                | Verbindung hinzufügen                                                                                          |
  | Navigation                                                                                    | Navigation                                                                                                     |
  | pulk                                                                                          | pulk                                                                                                           |
  | Collapse navigation (⌘B)                                                                      | Navigation einklappen (⌘B)                                                                                     |
  | Search                                                                                        | Suchen                                                                                                         |
  | ⌘                                                                                             | ⌘                                                                                                              |
  | K                                                                                             | K                                                                                                              |
  | Needs you: 4 waiting                                                                          | Braucht dich: 4 warten                                                                                         |
  | Needs you, 4 waiting                                                                          | Braucht dich, 4 warten                                                                                         |
  | Needs you                                                                                     | Braucht dich                                                                                                   |
  | 4                                                                                             | 4                                                                                                              |
  | Bots                                                                                          | Bots                                                                                                           |
  | Reviewer, needs approval                                                                      | Reviewer, wartet auf Freigabe                                                                                  |
  | needs approval                                                                                | wartet auf Freigabe                                                                                            |
  | Builder, working                                                                              | Builder, arbeitet                                                                                              |
  | working                                                                                       | arbeitet                                                                                                       |
  | Researcher, has a question                                                                    | Researcher, hat eine Frage                                                                                     |
  | has a question                                                                                | hat eine Frage                                                                                                 |
  | Inbox, ready                                                                                  | Inbox, bereit                                                                                                  |
  | Inbox                                                                                         | Inbox                                                                                                          |
  | ready                                                                                         | bereit                                                                                                         |
  | Deploy, blocked                                                                               | Deploy, blockiert                                                                                              |
  | blocked                                                                                       | blockiert                                                                                                      |
  | New bot                                                                                       | Neuer Bot                                                                                                      |
  | +                                                                                             | +                                                                                                              |
  | Teams                                                                                         | Teams                                                                                                          |
  | Team release                                                                                  | Team release                                                                                                   |
  | Re                                                                                            | Re                                                                                                             |
  | release                                                                                       | release                                                                                                        |
  | Team docs                                                                                     | Team docs                                                                                                      |
  | Do                                                                                            | Do                                                                                                             |
  | docs                                                                                          | docs                                                                                                           |
  | New team                                                                                      | Neues Team                                                                                                     |
  | Sam Example, account menu                                                                     | Sam Example, Kontomenü                                                                                         |
  | Sam Example                                                                                   | Sam Example                                                                                                    |
  | @sam                                                                                          | @sam                                                                                                           |

- **Markup:**

  ```html
  <div class="hx-shell-main">
    <header class="hx-shell-head">
      <div class="hx-shell-heading">
        <h1 class="hx-shell-title">Settings</h1>
      </div>
    </header>
    <div class="hx-page-scroll">
      <div class="hx-settings">
        <nav class="hx-settings-nav" aria-label="Settings">
          <a href="#" class="hx-sidebar-item">
            <span class="hx-sidebar-item-name">Profile</span>
          </a>
          <a href="#" class="hx-sidebar-item">
            <span class="hx-sidebar-item-name">Appearance</span>
          </a>
          <a href="#" class="hx-sidebar-item">
            <span class="hx-sidebar-item-name">Security</span>
          </a>
          <a href="#" class="hx-sidebar-item">
            <span class="hx-sidebar-item-name">Notifications</span>
          </a>
          <a href="#" class="hx-sidebar-item" aria-current="page">
            <span class="hx-sidebar-item-name">Connections</span>
          </a>
        </nav>
        <div class="hx-settings-body">
          <p class="hx-settings-now"><span class="hx-mark" data-state="done" aria-hidden="true"></span>Changes on this page apply right away.</p>
          <section class="hx-page-section">
            <div>
              <h2>MCP connections</h2>
              <p>Your own accounts. Bots act with your rights when they use them, and only the bots you allow.</p>
            </div>
            <div class="hx-fields">
              <div class="hx-need-list">
                <div class="hx-need hx-conn">
                  <div class="hx-conn-head hx-conn-head--wrap">
                    <span class="hx-conn-logo" aria-hidden="true">AZ</span>
                    <div>
                      <div>Azure DevOps</div>
                      <div>Expired on 24 Nov 2026 · bots cannot use it</div>
                    </div>
                    <button type="button" class="hx-btn">Connect again</button>
                  </div>
                  <div>
                    <span class="hx-label hx-label--muted">Bots that may use it</span>
                    <div class="hx-switch-row">
                      <span><span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true"><!-- penguin --></span>Builder</span>
                      <button type="button" class="hx-switch" role="switch" aria-checked="true" aria-label="Builder may use Azure DevOps"></button>
                    </div>
                    <div class="hx-switch-row">
                      <span><span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true"><!-- penguin --></span>Reviewer</span>
                      <button type="button" class="hx-switch" role="switch" aria-checked="true" aria-label="Reviewer may use Azure DevOps"></button>
                    </div>
                    <div class="hx-switch-row">
                      <span><span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true"><!-- penguin --></span>Researcher</span>
                      <button type="button" class="hx-switch" role="switch" aria-checked="false" aria-label="Researcher may use Azure DevOps"></button>
                    </div>
                  </div>
                </div>
                <div class="hx-need hx-conn">
                  <div class="hx-conn-head">
                    <span class="hx-conn-logo" aria-hidden="true">GH</span>
                    <div>
                      <div>GitHub</div>
                      <div>Connected as @sam</div>
                    </div>
                    <button type="button" class="hx-btn hx-btn--ghost hx-btn--sm">Disconnect</button>
                  </div>
                  <div>
                    <span class="hx-label hx-label--muted">Bots that may use it</span>
                    <div class="hx-switch-row">
                      <span><span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true"><!-- penguin --></span>Builder</span>
                      <button type="button" class="hx-switch" role="switch" aria-checked="true" aria-label="Builder may use GitHub"></button>
                    </div>
                    <div class="hx-switch-row">
                      <span><span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true"><!-- penguin --></span>Reviewer</span>
                      <button type="button" class="hx-switch" role="switch" aria-checked="true" aria-label="Reviewer may use GitHub"></button>
                    </div>
                    <div class="hx-switch-row">
                      <span><span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true"><!-- penguin --></span>Deploy</span>
                      <button type="button" class="hx-switch" role="switch" aria-checked="true" aria-label="Deploy may use GitHub"></button>
                    </div>
                  </div>
                </div>
                <div class="hx-need hx-conn">
                  <div class="hx-conn-head">
                    <span class="hx-conn-logo" aria-hidden="true">LI</span>
                    <div>
                      <div>Linear</div>
                      <div>Not connected</div>
                    </div>
                    <button type="button" class="hx-btn hx-btn--outline">Connect</button>
                  </div>
                </div>
              </div>
              <div>
                <button type="button" class="hx-btn hx-btn--outline"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M8 3v10M3 8h10"></path></svg>Add connection</button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  </div>
  ```

## Settings – connections, connect Linear

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** As "Settings – connections", with a modal dialog (`hx-dialog` in `hx-shell-layer`) centred over the dimmed page. Header: the title "Connect Linear" and one sentence. Body: the label "Bots that may use it" over a compact list of checkbox rows (checkbox, small avatar, bot name; Inbox and Researcher checked, Builder not) and the hint "You can change this later.". Footer, right-aligned: "Cancel" (outline) and "Continue to Linear" (primary).
- **Transitions:**
  - A bot row → checks or unchecks it
  - "Continue to Linear" → the sign-in page of Linear; back in pulk the card shows Linear as connected
  - "Cancel" or `Esc` → "Settings – connections"

- **Copy:**

  | English                                                                                         | German                                                                                                                     |
  | ----------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
  | Settings                                                                                        | Einstellungen                                                                                                              |
  | Profile                                                                                         | Profil                                                                                                                     |
  | Appearance                                                                                      | Darstellung                                                                                                                |
  | Security                                                                                        | Sicherheit                                                                                                                 |
  | Notifications                                                                                   | Benachrichtigungen                                                                                                         |
  | Connections                                                                                     | Verbindungen                                                                                                               |
  | Changes on this page apply right away.                                                          | Änderungen auf dieser Seite gelten sofort.                                                                                 |
  | MCP connections                                                                                 | MCP-Verbindungen                                                                                                           |
  | Your own accounts. Bots act with your rights when they use them, and only the bots you allow.   | Deine eigenen Konten. Bots handeln mit deinen Rechten, wenn sie sie nutzen, und nur die Bots, die du erlaubst.             |
  | AZ                                                                                              | AZ                                                                                                                         |
  | Azure DevOps                                                                                    | Azure DevOps                                                                                                               |
  | Connected as sam@example.com · token valid until 16 Jan 2027                                    | Verbunden als sam@example.com · Token gültig bis 16. Jan. 2027                                                             |
  | Disconnect                                                                                      | Trennen                                                                                                                    |
  | Bots that may use it                                                                            | Bots, die sie nutzen dürfen                                                                                                |
  | Builder                                                                                         | Builder                                                                                                                    |
  | Builder may use Azure DevOps                                                                    | Builder darf Azure DevOps nutzen                                                                                           |
  | Reviewer                                                                                        | Reviewer                                                                                                                   |
  | Reviewer may use Azure DevOps                                                                   | Reviewer darf Azure DevOps nutzen                                                                                          |
  | Researcher                                                                                      | Researcher                                                                                                                 |
  | Researcher may use Azure DevOps                                                                 | Researcher darf Azure DevOps nutzen                                                                                        |
  | GH                                                                                              | GH                                                                                                                         |
  | GitHub                                                                                          | GitHub                                                                                                                     |
  | Connected as @sam                                                                               | Verbunden als @sam                                                                                                         |
  | Builder may use GitHub                                                                          | Builder darf GitHub nutzen                                                                                                 |
  | Reviewer may use GitHub                                                                         | Reviewer darf GitHub nutzen                                                                                                |
  | Deploy                                                                                          | Deploy                                                                                                                     |
  | Deploy may use GitHub                                                                           | Deploy darf GitHub nutzen                                                                                                  |
  | LI                                                                                              | LI                                                                                                                         |
  | Linear                                                                                          | Linear                                                                                                                     |
  | Not connected                                                                                   | Nicht verbunden                                                                                                            |
  | Connect                                                                                         | Verbinden                                                                                                                  |
  | Add connection                                                                                  | Verbindung hinzufügen                                                                                                      |
  | Connect Linear                                                                                  | Linear verbinden                                                                                                           |
  | You sign in at Linear. pulk keeps the token on the hub and hands it only to the bots you allow. | Du meldest dich bei Linear an. pulk bewahrt das Token auf dem Hub auf und gibt es nur an die Bots weiter, die du erlaubst. |
  | Inbox                                                                                           | Inbox                                                                                                                      |
  | You can change this later.                                                                      | Du kannst das später ändern.                                                                                               |
  | Cancel                                                                                          | Abbrechen                                                                                                                  |
  | Continue to Linear                                                                              | Weiter zu Linear                                                                                                           |
  | Navigation                                                                                      | Navigation                                                                                                                 |
  | pulk                                                                                            | pulk                                                                                                                       |
  | Collapse navigation (⌘B)                                                                        | Navigation einklappen (⌘B)                                                                                                 |
  | Search                                                                                          | Suchen                                                                                                                     |
  | ⌘                                                                                               | ⌘                                                                                                                          |
  | K                                                                                               | K                                                                                                                          |
  | Needs you: 4 waiting                                                                            | Braucht dich: 4 warten                                                                                                     |
  | Needs you, 4 waiting                                                                            | Braucht dich, 4 warten                                                                                                     |
  | Needs you                                                                                       | Braucht dich                                                                                                               |
  | 4                                                                                               | 4                                                                                                                          |
  | Bots                                                                                            | Bots                                                                                                                       |
  | Reviewer, needs approval                                                                        | Reviewer, wartet auf Freigabe                                                                                              |
  | needs approval                                                                                  | wartet auf Freigabe                                                                                                        |
  | Builder, working                                                                                | Builder, arbeitet                                                                                                          |
  | working                                                                                         | arbeitet                                                                                                                   |
  | Researcher, has a question                                                                      | Researcher, hat eine Frage                                                                                                 |
  | has a question                                                                                  | hat eine Frage                                                                                                             |
  | Inbox, ready                                                                                    | Inbox, bereit                                                                                                              |
  | ready                                                                                           | bereit                                                                                                                     |
  | Deploy, blocked                                                                                 | Deploy, blockiert                                                                                                          |
  | blocked                                                                                         | blockiert                                                                                                                  |
  | New bot                                                                                         | Neuer Bot                                                                                                                  |
  | +                                                                                               | +                                                                                                                          |
  | Teams                                                                                           | Teams                                                                                                                      |
  | Team release                                                                                    | Team release                                                                                                               |
  | Re                                                                                              | Re                                                                                                                         |
  | release                                                                                         | release                                                                                                                    |
  | Team docs                                                                                       | Team docs                                                                                                                  |
  | Do                                                                                              | Do                                                                                                                         |
  | docs                                                                                            | docs                                                                                                                       |
  | New team                                                                                        | Neues Team                                                                                                                 |
  | Sam Example, account menu                                                                       | Sam Example, Kontomenü                                                                                                     |
  | Sam Example                                                                                     | Sam Example                                                                                                                |
  | @sam                                                                                            | @sam                                                                                                                       |

- **Markup:**

  ```html
  <div class="hx-shell-main">
    <header class="hx-shell-head">
      <div class="hx-shell-heading">
        <h1 class="hx-shell-title">Settings</h1>
      </div>
    </header>
    <div class="hx-page-scroll">
      <div class="hx-settings">
        <nav class="hx-settings-nav" aria-label="Settings">
          <a href="#" class="hx-sidebar-item">
            <span class="hx-sidebar-item-name">Profile</span>
          </a>
          <a href="#" class="hx-sidebar-item">
            <span class="hx-sidebar-item-name">Appearance</span>
          </a>
          <a href="#" class="hx-sidebar-item">
            <span class="hx-sidebar-item-name">Security</span>
          </a>
          <a href="#" class="hx-sidebar-item">
            <span class="hx-sidebar-item-name">Notifications</span>
          </a>
          <a href="#" class="hx-sidebar-item" aria-current="page">
            <span class="hx-sidebar-item-name">Connections</span>
          </a>
        </nav>
        <div class="hx-settings-body">
          <p class="hx-settings-now"><span class="hx-mark" data-state="done" aria-hidden="true"></span>Changes on this page apply right away.</p>
          <section class="hx-page-section">
            <div>
              <h2>MCP connections</h2>
              <p>Your own accounts. Bots act with your rights when they use them, and only the bots you allow.</p>
            </div>
            <div class="hx-fields">
              <div class="hx-need-list">
                <div class="hx-need hx-conn">
                  <div class="hx-conn-head">
                    <span class="hx-conn-logo" aria-hidden="true">AZ</span>
                    <div>
                      <div>Azure DevOps</div>
                      <div>Connected as sam@example.com · token valid until 16 Jan 2027</div>
                    </div>
                    <button type="button" class="hx-btn hx-btn--ghost hx-btn--sm">Disconnect</button>
                  </div>
                  <div>
                    <span class="hx-label hx-label--muted">Bots that may use it</span>
                    <div class="hx-switch-row">
                      <span><span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true"><!-- penguin --></span>Builder</span>
                      <button type="button" class="hx-switch" role="switch" aria-checked="true" aria-label="Builder may use Azure DevOps"></button>
                    </div>
                    <div class="hx-switch-row">
                      <span><span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true"><!-- penguin --></span>Reviewer</span>
                      <button type="button" class="hx-switch" role="switch" aria-checked="true" aria-label="Reviewer may use Azure DevOps"></button>
                    </div>
                    <div class="hx-switch-row">
                      <span><span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true"><!-- penguin --></span>Researcher</span>
                      <button type="button" class="hx-switch" role="switch" aria-checked="false" aria-label="Researcher may use Azure DevOps"></button>
                    </div>
                  </div>
                </div>
                <div class="hx-need hx-conn">
                  <div class="hx-conn-head">
                    <span class="hx-conn-logo" aria-hidden="true">GH</span>
                    <div>
                      <div>GitHub</div>
                      <div>Connected as @sam</div>
                    </div>
                    <button type="button" class="hx-btn hx-btn--ghost hx-btn--sm">Disconnect</button>
                  </div>
                  <div>
                    <span class="hx-label hx-label--muted">Bots that may use it</span>
                    <div class="hx-switch-row">
                      <span><span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true"><!-- penguin --></span>Builder</span>
                      <button type="button" class="hx-switch" role="switch" aria-checked="true" aria-label="Builder may use GitHub"></button>
                    </div>
                    <div class="hx-switch-row">
                      <span><span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true"><!-- penguin --></span>Reviewer</span>
                      <button type="button" class="hx-switch" role="switch" aria-checked="true" aria-label="Reviewer may use GitHub"></button>
                    </div>
                    <div class="hx-switch-row">
                      <span><span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true"><!-- penguin --></span>Deploy</span>
                      <button type="button" class="hx-switch" role="switch" aria-checked="true" aria-label="Deploy may use GitHub"></button>
                    </div>
                  </div>
                </div>
                <div class="hx-need hx-conn">
                  <div class="hx-conn-head">
                    <span class="hx-conn-logo" aria-hidden="true">LI</span>
                    <div>
                      <div>Linear</div>
                      <div>Not connected</div>
                    </div>
                    <button type="button" class="hx-btn hx-btn--outline">Connect</button>
                  </div>
                </div>
              </div>
              <div>
                <button type="button" class="hx-btn hx-btn--outline"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M8 3v10M3 8h10"></path></svg>Add connection</button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  </div>
  ```

  The dialog:

  ```html
  <div class="hx-shell-layer">
    <div class="hx-dialog" role="dialog" aria-modal="true" aria-labelledby="cn-t" aria-describedby="cn-d">
      <div class="hx-dialog-header">
        <h2 class="hx-dialog-title" id="cn-t">Connect Linear</h2>
        <p class="hx-dialog-desc" id="cn-d">You sign in at Linear. pulk keeps the token on the hub and hands it only to the bots you allow.</p>
      </div>
      <div class="hx-dialog-body">
        <div class="hx-field">
          <span class="hx-label">Bots that may use it</span>
          <div class="hx-items">
            <button type="button" role="checkbox" aria-checked="true" class="hx-item hx-check-row hx-item--compact">
              <span class="hx-checkbox" aria-hidden="true"></span>
              <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
                <!-- penguin -->
              </span>
              <span>Inbox</span>
            </button>
            <button type="button" role="checkbox" aria-checked="true" class="hx-item hx-check-row hx-item--compact">
              <span class="hx-checkbox" aria-hidden="true"></span>
              <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
                <!-- penguin -->
              </span>
              <span>Researcher</span>
            </button>
            <button type="button" role="checkbox" aria-checked="false" class="hx-item hx-check-row hx-item--compact">
              <span class="hx-checkbox" aria-hidden="true"></span>
              <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
                <!-- penguin -->
              </span>
              <span>Builder</span>
            </button>
          </div>
          <span class="hx-hint">You can change this later.</span>
        </div>
      </div>
      <div class="hx-dialog-footer">
        <button type="button" class="hx-btn hx-btn--outline">Cancel</button>
        <button type="button" class="hx-btn">Continue to Linear</button>
      </div>
    </div>
  </div>
  ```

## Devices

- **Desktop** (`data-device="desktop"`): as the states above: navigation open, the settings navigation as a 200px column left of the body.
- **Tablet** (`data-device="tablet"`): the navigation is a rail of 56px. The settings navigation becomes a tab bar above the body with 44px high entries (X7 of the design system); fields, buttons, switches and items are at least 44px high (touch rule G1). The page footer of Profile stays at the bottom.
- **Phone** (`data-device="mobile"`): the navigation is a drawer behind the menu button in the head (the button shows the count "4" of "Needs you"). "Settings" first shows an overview (board "Settings · Phone · Overview"): an item list (`hx-page-col--index`) with one link row per page, its name and a muted line, and a chevron on the right:

  | English                                        | German                                            |
  | ---------------------------------------------- | ------------------------------------------------- |
  | Settings                                       | Einstellungen                                     |
  | Profile                                        | Profil                                            |
  | Name, handle, avatar, email                    | Name, Handle, Avatar, E-Mail                      |
  | Appearance                                     | Darstellung                                       |
  | Theme and language                             | Theme und Sprache                                 |
  | Security                                       | Sicherheit                                        |
  | Password, two-factor, sessions                 | Passwort, Zwei-Faktor, Sitzungen                  |
  | Notifications                                  | Benachrichtigungen                                |
  | When pulk tells you that something waits       | Wann pulk dir sagt, dass etwas wartet             |
  | Connections                                    | Verbindungen                                      |
  | Your MCP connections, for example Azure DevOps | Deine MCP-Verbindungen, zum Beispiel Azure DevOps |
  | Open navigation, 4 waiting for you             | Navigation öffnen, 4 warten auf dich              |

  A row opens its page full width without the settings navigation; the head then has a back button "Back to Settings" (German "Zurück zu Einstellungen") on the left. Paddings shrink to 16px; touch sizes as on the tablet.
