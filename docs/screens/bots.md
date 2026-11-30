---

title: Bots screens
description: The screens for creating a bot and editing its settings, exported from the Screens artifact, with layout, transitions, copy in English and German, and markup per state.
tags: [screens, ui, bots, design-system]
keywords: [new bot, bot settings, page, option card, harness, machine, handle, danger zone, delete dialog, page footer]
---

# Bots

Status: current

Creating a bot and editing its settings. Both are one form page in four sections (Identity, Where it runs, Defaults, Skills; the settings add a Danger zone) with a sticky footer for the page's actions. A bot gets a name and a handle made from it, runs on one machine with one harness, and starts each session with a model, an effort and permissions.

Entry points: "New bot" in the navigation or the command menu (`⌘K`) for the new bot; "Bot settings" in the side panel of a bot chat for the settings.

The states below show the main region (`hx-shell-main`) of the app shell. The navigation on the left is the frame; the copy tables list the frame's rows after the region's rows. Template values (names, machines, times) are the screens' examples.

The German copy was translated by the exporter and is confirmed at Spec approval.

## New bot

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** The head (56px, a fine line below) holds only the title "New bot" on the left. Below it a centred page column with four sections (`hx-page-section`); each section has its title and one sentence on top and its fields below, with a fine line between sections. "Identity": the large avatar with an outline button "Edit avatar" and a ghost button "Shuffle", the field "Name" with a handle line below it (`hx-handle`, muted), and the text area "What should it do?" with a hint. "Where it runs": the machines as a list of option cards (`hx-option`, a radio each; a green or grey dot, the name in bold, OS and number of bots or "offline since …" below), the harnesses as a row of three option cards (Claude Code and Codex "Signed in", Cursor "Not installed" and disabled), a hint with a link "How to install a harness" and a hint with the workspace path in mono. "Defaults": three selects in one row (Model, Effort, Permissions). "Skills": a list of check rows (`hx-check-row`), each with the skill name in mono and one line of description; a plugin skill carries an outline badge "Plugin". At the bottom a sticky page footer (`hx-page-foot`, a line on top) in the page column: a muted note on the left, then "Cancel" (outline) and the primary "Create bot" on the right. Empty form: no name, the handle line explains "Others mention the bot with a handle made from the name.", studio-mac and Claude Code selected, no skill checked, the workspace path is the placeholder `~/pulk/bots/handle`.
- **Transitions:**
  - Typing a name → the handle line shows the handle and whether it is free ("New bot – filled in", "New bot – handle taken")
  - "Edit avatar" → the penguin editor; "Shuffle" → a random penguin
  - A machine or harness card → selects it; a disabled harness cannot be selected
  - "How to install a harness" → the guide to installing a harness
  - "Create bot" → "New bot – creating"; without a name → "New bot – name missing"
  - "Cancel" → back to the page you came from

- **Copy:**

  | English                                                                        | German                                                                                      |
  | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
  | New bot                                                                        | Neuer Bot                                                                                   |
  | Identity                                                                       | Identität                                                                                   |
  | How the bot appears in chats and mentions.                                     | Wie der Bot in Chats und Erwähnungen erscheint.                                             |
  | Edit avatar                                                                    | Avatar bearbeiten                                                                           |
  | Shuffle                                                                        | Mischen                                                                                     |
  | Name                                                                           | Name                                                                                        |
  | For example Triage                                                             | Zum Beispiel Triage                                                                         |
  | Others mention the bot with a handle made from the name.                       | Andere erwähnen den Bot mit einem Handle, das aus dem Namen entsteht.                       |
  | What should it do?                                                             | Was soll er tun?                                                                            |
  | For example: Sort new issues, label them and hand them to the right bot.       | Zum Beispiel: Neue Issues sortieren, labeln und an den richtigen Bot geben.                 |
  | This becomes the start of its instructions. You can change it at any time.     | Das wird der Anfang seiner Anweisungen. Du kannst es jederzeit ändern.                      |
  | Where it runs                                                                  | Wo er läuft                                                                                 |
  | The bot works on one of your machines and only sees its own workspace there.   | Der Bot arbeitet auf einer deiner Maschinen und sieht dort nur seinen eigenen Workspace.    |
  | Machine                                                                        | Maschine                                                                                    |
  | studio-mac                                                                     | studio-mac                                                                                  |
  | macOS · 3 bots                                                                 | macOS · 3 Bots                                                                              |
  | build-box                                                                      | build-box                                                                                   |
  | Linux · 2 bots                                                                 | Linux · 2 Bots                                                                              |
  | laptop                                                                         | laptop                                                                                      |
  | macOS · offline since 09:40                                                    | macOS · offline seit 09:40                                                                  |
  | Harness                                                                        | Harness                                                                                     |
  | Claude Code                                                                    | Claude Code                                                                                 |
  | Signed in                                                                      | Angemeldet                                                                                  |
  | Codex                                                                          | Codex                                                                                       |
  | Cursor                                                                         | Cursor                                                                                      |
  | Not installed                                                                  | Nicht installiert                                                                           |
  | Cursor is not installed on studio-mac.                                         | Cursor ist auf studio-mac nicht installiert.                                                |
  | How to install a harness                                                       | So installierst du einen Harness                                                            |
  | Workspace:                                                                     | Workspace:                                                                                  |
  | ~/pulk/bots/handle                                                             | ~/pulk/bots/handle                                                                          |
  | on studio-mac, a git repository of its own.                                    | auf studio-mac, ein eigenes Git-Repository.                                                 |
  | Defaults                                                                       | Standards                                                                                   |
  | What a new session starts with. You can switch these in the chat at any time.  | Womit eine neue Session startet. Du kannst das jederzeit im Chat umstellen.                 |
  | Model                                                                          | Modell                                                                                      |
  | Opus                                                                           | Opus                                                                                        |
  | Sonnet                                                                         | Sonnet                                                                                      |
  | Haiku                                                                          | Haiku                                                                                       |
  | Effort                                                                         | Effort                                                                                      |
  | Low                                                                            | Niedrig                                                                                     |
  | Medium                                                                         | Mittel                                                                                      |
  | High                                                                           | Hoch                                                                                        |
  | Permissions                                                                    | Rechte                                                                                      |
  | Always ask                                                                     | Immer fragen                                                                                |
  | Auto-accept edits                                                              | Änderungen automatisch annehmen                                                             |
  | Plan only                                                                      | Nur planen                                                                                  |
  | Allow everything                                                               | Alles erlauben                                                                              |
  | Skills                                                                         | Skills                                                                                      |
  | Skills the bot may use. They come from the machine and from installed plugins. | Skills, die der Bot nutzen darf. Sie kommen von der Maschine und aus installierten Plugins. |
  | reviewing-changes                                                              | reviewing-changes                                                                           |
  | Review a diff and write one report with proof                                  | Diff prüfen und einen Bericht mit Belegen schreiben                                         |
  | cutting-releases                                                               | cutting-releases                                                                            |
  | Release workflow from version bump to install                                  | Release-Ablauf von der Versionsanhebung bis zur Installation                                |
  | triaging-issues                                                                | triaging-issues                                                                             |
  | Triage open issues against the code                                            | Offene Issues gegen den Code triagieren                                                     |
  | frontend-design                                                                | frontend-design                                                                             |
  | Plugin                                                                         | Plugin                                                                                      |
  | Distinctive UI design                                                          | Eigenständiges UI-Design                                                                    |
  | You can change everything later.                                               | Du kannst alles später ändern.                                                              |
  | Cancel                                                                         | Abbrechen                                                                                   |
  | Create bot                                                                     | Bot erstellen                                                                               |
  | Navigation                                                                     | Navigation                                                                                  |
  | pulk                                                                           | pulk                                                                                        |
  | Collapse navigation (⌘B)                                                       | Navigation einklappen (⌘B)                                                                  |
  | Search                                                                         | Suchen                                                                                      |
  | ⌘                                                                              | ⌘                                                                                           |
  | K                                                                              | K                                                                                           |
  | Needs you: 4 waiting                                                           | Braucht dich: 4 warten                                                                      |
  | Needs you, 4 waiting                                                           | Braucht dich, 4 warten                                                                      |
  | Needs you                                                                      | Braucht dich                                                                                |
  | 4                                                                              | 4                                                                                           |
  | Bots                                                                           | Bots                                                                                        |
  | Reviewer, needs approval                                                       | Reviewer, wartet auf Freigabe                                                               |
  | Reviewer                                                                       | Reviewer                                                                                    |
  | needs approval                                                                 | wartet auf Freigabe                                                                         |
  | Builder, working                                                               | Builder, arbeitet                                                                           |
  | Builder                                                                        | Builder                                                                                     |
  | working                                                                        | arbeitet                                                                                    |
  | Researcher, has a question                                                     | Researcher, hat eine Frage                                                                  |
  | Researcher                                                                     | Researcher                                                                                  |
  | has a question                                                                 | hat eine Frage                                                                              |
  | Inbox, ready                                                                   | Inbox, bereit                                                                               |
  | Inbox                                                                          | Inbox                                                                                       |
  | ready                                                                          | bereit                                                                                      |
  | Deploy, blocked                                                                | Deploy, blockiert                                                                           |
  | Deploy                                                                         | Deploy                                                                                      |
  | blocked                                                                        | blockiert                                                                                   |
  | +                                                                              | +                                                                                           |
  | Teams                                                                          | Teams                                                                                       |
  | Team release                                                                   | Team release                                                                                |
  | Re                                                                             | Re                                                                                          |
  | release                                                                        | release                                                                                     |
  | Team docs                                                                      | Team docs                                                                                   |
  | Do                                                                             | Do                                                                                          |
  | docs                                                                           | docs                                                                                        |
  | New team                                                                       | Neues Team                                                                                  |
  | Sam Example, account menu                                                      | Sam Example, Kontomenü                                                                      |
  | Sam Example                                                                    | Sam Example                                                                                 |
  | @sam                                                                           | @sam                                                                                        |

- **Markup:**

  ```html
  <div class="hx-shell-main">
    <header class="hx-shell-head">
      <div class="hx-shell-heading">
        <h1 class="hx-shell-title">New bot</h1>
      </div>
    </header>
    <div class="hx-page-scroll">
      <div class="hx-page-col">
        <section class="hx-page-section">
          <div>
            <h2>Identity</h2>
            <p>How the bot appears in chats and mentions.</p>
          </div>
          <div class="hx-fields">
            <div>
              <span class="hx-avatar hx-avatar--pg hx-avatar--xl" data-state="static" aria-hidden="true">
                <!-- penguin -->
              </span>
              <div>
                <button type="button" class="hx-btn hx-btn--outline">Edit avatar</button>
                <button type="button" class="hx-btn hx-btn--ghost">Shuffle</button>
              </div>
            </div>
            <div class="hx-fields hx-fields--tight">
              <label class="hx-field">
                <span class="hx-label">Name</span>
                <input class="hx-input" value="" placeholder="For example Triage" autocomplete="off" aria-describedby="handle-msg" aria-invalid="false">
              </label>
              <div id="handle-msg" aria-live="polite">
                <div class="hx-handle">Others mention the bot with a handle made from the name.</div>
              </div>
            </div>
            <label class="hx-field">
              <span class="hx-label">What should it do?</span>
              <textarea class="hx-textarea" rows="4" placeholder="For example: Sort new issues, label them and hand them to the right bot."></textarea>
              <span class="hx-hint">This becomes the start of its instructions. You can change it at any time.</span>
            </label>
          </div>
        </section>
        <section class="hx-page-section">
          <div>
            <h2>Where it runs</h2>
            <p>The bot works on one of your machines and only sees its own workspace there.</p>
          </div>
          <div class="hx-fields">
            <div class="hx-field">
              <span class="hx-label" id="mach-lbl">Machine</span>
              <div class="hx-options" role="radiogroup" aria-labelledby="mach-lbl">
                <button type="button" role="radio" class="hx-option" aria-checked="true">
                  <span class="hx-dot" data-on="true" aria-hidden="true"></span>
                  <span class="hx-option-text">
                    <b>studio-mac</b>
                    <span>macOS · 3 bots</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
                <button type="button" role="radio" class="hx-option" aria-checked="false">
                  <span class="hx-dot" data-on="true" aria-hidden="true"></span>
                  <span class="hx-option-text">
                    <b>build-box</b>
                    <span>Linux · 2 bots</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
                <button type="button" role="radio" class="hx-option" aria-checked="false">
                  <span class="hx-dot" data-on="false" aria-hidden="true"></span>
                  <span class="hx-option-text">
                    <b>laptop</b>
                    <span>macOS · offline since 09:40</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
              </div>
            </div>
            <div class="hx-field">
              <span class="hx-label" id="har-lbl">Harness</span>
              <div class="hx-options hx-grid-3" role="radiogroup" aria-labelledby="har-lbl">
                <button type="button" role="radio" class="hx-option" aria-checked="true" aria-disabled="false">
                  <span class="hx-option-text">
                    <b>Claude Code</b>
                    <span>Signed in</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
                <button type="button" role="radio" class="hx-option" aria-checked="false" aria-disabled="false">
                  <span class="hx-option-text">
                    <b>Codex</b>
                    <span>Signed in</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
                <button type="button" role="radio" class="hx-option" aria-checked="false" aria-disabled="true">
                  <span class="hx-option-text">
                    <b>Cursor</b>
                    <span>Not installed</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
              </div>
            </div>
            <p class="hx-hint">Cursor is not installed on studio-mac. <a href="#" class="hx-link">How to install a harness</a></p>
            <p class="hx-hint">Workspace: <span>~/pulk/bots/handle</span> on studio-mac, a git repository of its own.</p>
          </div>
        </section>
        <section class="hx-page-section">
          <div>
            <h2>Defaults</h2>
            <p>What a new session starts with. You can switch these in the chat at any time.</p>
          </div>
          <div class="hx-fields">
            <div class="hx-grid-3">
              <div class="hx-field">
                <span class="hx-label" aria-hidden="true">Model</span>
                <select class="hx-select" value="Sonnet" aria-label="Model">
                  <option>Opus</option>
                  <option selected>Sonnet</option>
                  <option>Haiku</option>
                </select>
              </div>
              <div class="hx-field">
                <span class="hx-label" aria-hidden="true">Effort</span>
                <select class="hx-select" value="Medium" aria-label="Effort">
                  <option>Low</option>
                  <option selected>Medium</option>
                  <option>High</option>
                </select>
              </div>
              <div class="hx-field">
                <span class="hx-label" aria-hidden="true">Permissions</span>
                <select class="hx-select" value="Always ask" aria-label="Permissions">
                  <option selected>Always ask</option>
                  <option>Auto-accept edits</option>
                  <option>Plan only</option>
                  <option>Allow everything</option>
                </select>
              </div>
            </div>
          </div>
        </section>
        <section class="hx-page-section">
          <div>
            <h2>Skills</h2>
            <p>Skills the bot may use. They come from the machine and from installed plugins.</p>
          </div>
          <div class="hx-fields">
            <div class="hx-items">
              <button type="button" role="checkbox" aria-checked="false" class="hx-item hx-check-row">
                <span class="hx-checkbox" aria-hidden="true"></span>
                <span>
                  <span>reviewing-changes</span>
                  <span>Review a diff and write one report with proof</span>
                </span>
              </button>
              <button type="button" role="checkbox" aria-checked="false" class="hx-item hx-check-row">
                <span class="hx-checkbox" aria-hidden="true"></span>
                <span>
                  <span>cutting-releases</span>
                  <span>Release workflow from version bump to install</span>
                </span>
              </button>
              <button type="button" role="checkbox" aria-checked="false" class="hx-item hx-check-row">
                <span class="hx-checkbox" aria-hidden="true"></span>
                <span>
                  <span>triaging-issues</span>
                  <span>Triage open issues against the code</span>
                </span>
              </button>
              <button type="button" role="checkbox" aria-checked="false" class="hx-item hx-check-row">
                <span class="hx-checkbox" aria-hidden="true"></span>
                <span>
                  <span>frontend-design <span class="hx-badge hx-badge--outline">Plugin</span></span>
                  <span>Distinctive UI design</span>
                </span>
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
    <div class="hx-page-foot">
      <div class="hx-page-col">
        <span class="hx-page-foot-note">You can change everything later.</span>
        <button type="button" class="hx-btn hx-btn--outline">Cancel</button>
        <button type="button" class="hx-btn">Create bot</button>
      </div>
    </div>
  </div>
  ```

## New bot – filled in

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** As "New bot", filled in: the name "Triage", below it the handle line with a green check, `@triage` in mono and "is free"; the text area holds the task; the first skill is checked; the workspace path reads `~/pulk/bots/triage`.
- **Transitions:**
  - Typing a name → the handle line shows the handle and whether it is free ("New bot – filled in", "New bot – handle taken")
  - "Edit avatar" → the penguin editor; "Shuffle" → a random penguin
  - A machine or harness card → selects it; a disabled harness cannot be selected
  - "How to install a harness" → the guide to installing a harness
  - "Create bot" → "New bot – creating"; without a name → "New bot – name missing"
  - "Cancel" → back to the page you came from

- **Copy:**

  | English                                                                        | German                                                                                      |
  | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
  | New bot                                                                        | Neuer Bot                                                                                   |
  | Identity                                                                       | Identität                                                                                   |
  | How the bot appears in chats and mentions.                                     | Wie der Bot in Chats und Erwähnungen erscheint.                                             |
  | Edit avatar                                                                    | Avatar bearbeiten                                                                           |
  | Shuffle                                                                        | Mischen                                                                                     |
  | Name                                                                           | Name                                                                                        |
  | For example Triage                                                             | Zum Beispiel Triage                                                                         |
  | @triage                                                                        | @triage                                                                                     |
  | is free                                                                        | ist frei                                                                                    |
  | What should it do?                                                             | Was soll er tun?                                                                            |
  | For example: Sort new issues, label them and hand them to the right bot.       | Zum Beispiel: Neue Issues sortieren, labeln und an den richtigen Bot geben.                 |
  | Sort new issues, label them and hand them to the right bot.                    | Neue Issues sortieren, labeln und an den richtigen Bot geben.                               |
  | This becomes the start of its instructions. You can change it at any time.     | Das wird der Anfang seiner Anweisungen. Du kannst es jederzeit ändern.                      |
  | Where it runs                                                                  | Wo er läuft                                                                                 |
  | The bot works on one of your machines and only sees its own workspace there.   | Der Bot arbeitet auf einer deiner Maschinen und sieht dort nur seinen eigenen Workspace.    |
  | Machine                                                                        | Maschine                                                                                    |
  | studio-mac                                                                     | studio-mac                                                                                  |
  | macOS · 3 bots                                                                 | macOS · 3 Bots                                                                              |
  | build-box                                                                      | build-box                                                                                   |
  | Linux · 2 bots                                                                 | Linux · 2 Bots                                                                              |
  | laptop                                                                         | laptop                                                                                      |
  | macOS · offline since 09:40                                                    | macOS · offline seit 09:40                                                                  |
  | Harness                                                                        | Harness                                                                                     |
  | Claude Code                                                                    | Claude Code                                                                                 |
  | Signed in                                                                      | Angemeldet                                                                                  |
  | Codex                                                                          | Codex                                                                                       |
  | Cursor                                                                         | Cursor                                                                                      |
  | Not installed                                                                  | Nicht installiert                                                                           |
  | Cursor is not installed on studio-mac.                                         | Cursor ist auf studio-mac nicht installiert.                                                |
  | How to install a harness                                                       | So installierst du einen Harness                                                            |
  | Workspace:                                                                     | Workspace:                                                                                  |
  | ~/pulk/bots/triage                                                             | ~/pulk/bots/triage                                                                          |
  | on studio-mac, a git repository of its own.                                    | auf studio-mac, ein eigenes Git-Repository.                                                 |
  | Defaults                                                                       | Standards                                                                                   |
  | What a new session starts with. You can switch these in the chat at any time.  | Womit eine neue Session startet. Du kannst das jederzeit im Chat umstellen.                 |
  | Model                                                                          | Modell                                                                                      |
  | Opus                                                                           | Opus                                                                                        |
  | Sonnet                                                                         | Sonnet                                                                                      |
  | Haiku                                                                          | Haiku                                                                                       |
  | Effort                                                                         | Effort                                                                                      |
  | Low                                                                            | Niedrig                                                                                     |
  | Medium                                                                         | Mittel                                                                                      |
  | High                                                                           | Hoch                                                                                        |
  | Permissions                                                                    | Rechte                                                                                      |
  | Always ask                                                                     | Immer fragen                                                                                |
  | Auto-accept edits                                                              | Änderungen automatisch annehmen                                                             |
  | Plan only                                                                      | Nur planen                                                                                  |
  | Allow everything                                                               | Alles erlauben                                                                              |
  | Skills                                                                         | Skills                                                                                      |
  | Skills the bot may use. They come from the machine and from installed plugins. | Skills, die der Bot nutzen darf. Sie kommen von der Maschine und aus installierten Plugins. |
  | reviewing-changes                                                              | reviewing-changes                                                                           |
  | Review a diff and write one report with proof                                  | Diff prüfen und einen Bericht mit Belegen schreiben                                         |
  | cutting-releases                                                               | cutting-releases                                                                            |
  | Release workflow from version bump to install                                  | Release-Ablauf von der Versionsanhebung bis zur Installation                                |
  | triaging-issues                                                                | triaging-issues                                                                             |
  | Triage open issues against the code                                            | Offene Issues gegen den Code triagieren                                                     |
  | frontend-design                                                                | frontend-design                                                                             |
  | Plugin                                                                         | Plugin                                                                                      |
  | Distinctive UI design                                                          | Eigenständiges UI-Design                                                                    |
  | You can change everything later.                                               | Du kannst alles später ändern.                                                              |
  | Cancel                                                                         | Abbrechen                                                                                   |
  | Create bot                                                                     | Bot erstellen                                                                               |
  | Triage                                                                         | Triage                                                                                      |
  | Navigation                                                                     | Navigation                                                                                  |
  | pulk                                                                           | pulk                                                                                        |
  | Collapse navigation (⌘B)                                                       | Navigation einklappen (⌘B)                                                                  |
  | Search                                                                         | Suchen                                                                                      |
  | ⌘                                                                              | ⌘                                                                                           |
  | K                                                                              | K                                                                                           |
  | Needs you: 4 waiting                                                           | Braucht dich: 4 warten                                                                      |
  | Needs you, 4 waiting                                                           | Braucht dich, 4 warten                                                                      |
  | Needs you                                                                      | Braucht dich                                                                                |
  | 4                                                                              | 4                                                                                           |
  | Bots                                                                           | Bots                                                                                        |
  | Reviewer, needs approval                                                       | Reviewer, wartet auf Freigabe                                                               |
  | Reviewer                                                                       | Reviewer                                                                                    |
  | needs approval                                                                 | wartet auf Freigabe                                                                         |
  | Builder, working                                                               | Builder, arbeitet                                                                           |
  | Builder                                                                        | Builder                                                                                     |
  | working                                                                        | arbeitet                                                                                    |
  | Researcher, has a question                                                     | Researcher, hat eine Frage                                                                  |
  | Researcher                                                                     | Researcher                                                                                  |
  | has a question                                                                 | hat eine Frage                                                                              |
  | Inbox, ready                                                                   | Inbox, bereit                                                                               |
  | Inbox                                                                          | Inbox                                                                                       |
  | ready                                                                          | bereit                                                                                      |
  | Deploy, blocked                                                                | Deploy, blockiert                                                                           |
  | Deploy                                                                         | Deploy                                                                                      |
  | blocked                                                                        | blockiert                                                                                   |
  | +                                                                              | +                                                                                           |
  | Teams                                                                          | Teams                                                                                       |
  | Team release                                                                   | Team release                                                                                |
  | Re                                                                             | Re                                                                                          |
  | release                                                                        | release                                                                                     |
  | Team docs                                                                      | Team docs                                                                                   |
  | Do                                                                             | Do                                                                                          |
  | docs                                                                           | docs                                                                                        |
  | New team                                                                       | Neues Team                                                                                  |
  | Sam Example, account menu                                                      | Sam Example, Kontomenü                                                                      |
  | Sam Example                                                                    | Sam Example                                                                                 |
  | @sam                                                                           | @sam                                                                                        |

- **Markup:**

  ```html
  <div class="hx-shell-main">
    <header class="hx-shell-head">
      <div class="hx-shell-heading">
        <h1 class="hx-shell-title">New bot</h1>
      </div>
    </header>
    <div class="hx-page-scroll">
      <div class="hx-page-col">
        <section class="hx-page-section">
          <div>
            <h2>Identity</h2>
            <p>How the bot appears in chats and mentions.</p>
          </div>
          <div class="hx-fields">
            <div>
              <span class="hx-avatar hx-avatar--pg hx-avatar--xl" data-state="static" aria-hidden="true">
                <!-- penguin -->
              </span>
              <div>
                <button type="button" class="hx-btn hx-btn--outline">Edit avatar</button>
                <button type="button" class="hx-btn hx-btn--ghost">Shuffle</button>
              </div>
            </div>
            <div class="hx-fields hx-fields--tight">
              <label class="hx-field">
                <span class="hx-label">Name</span>
                <input class="hx-input" value="Triage" placeholder="For example Triage" autocomplete="off" aria-describedby="handle-msg" aria-invalid="false">
              </label>
              <div id="handle-msg" aria-live="polite">
                <div class="hx-handle"><svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="var(--state-done)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 6.5l2.3 2.3 4.7-5.3"></path></svg><code>@triage</code> is free</div>
              </div>
            </div>
            <label class="hx-field">
              <span class="hx-label">What should it do?</span>
              <textarea class="hx-textarea" rows="4" placeholder="For example: Sort new issues, label them and hand them to the right bot.">Sort new issues, label them and hand them to the right bot.</textarea>
              <span class="hx-hint">This becomes the start of its instructions. You can change it at any time.</span>
            </label>
          </div>
        </section>
        <section class="hx-page-section">
          <div>
            <h2>Where it runs</h2>
            <p>The bot works on one of your machines and only sees its own workspace there.</p>
          </div>
          <div class="hx-fields">
            <div class="hx-field">
              <span class="hx-label" id="mach-lbl">Machine</span>
              <div class="hx-options" role="radiogroup" aria-labelledby="mach-lbl">
                <button type="button" role="radio" class="hx-option" aria-checked="true">
                  <span class="hx-dot" data-on="true" aria-hidden="true"></span>
                  <span class="hx-option-text">
                    <b>studio-mac</b>
                    <span>macOS · 3 bots</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
                <button type="button" role="radio" class="hx-option" aria-checked="false">
                  <span class="hx-dot" data-on="true" aria-hidden="true"></span>
                  <span class="hx-option-text">
                    <b>build-box</b>
                    <span>Linux · 2 bots</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
                <button type="button" role="radio" class="hx-option" aria-checked="false">
                  <span class="hx-dot" data-on="false" aria-hidden="true"></span>
                  <span class="hx-option-text">
                    <b>laptop</b>
                    <span>macOS · offline since 09:40</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
              </div>
            </div>
            <div class="hx-field">
              <span class="hx-label" id="har-lbl">Harness</span>
              <div class="hx-options hx-grid-3" role="radiogroup" aria-labelledby="har-lbl">
                <button type="button" role="radio" class="hx-option" aria-checked="true" aria-disabled="false">
                  <span class="hx-option-text">
                    <b>Claude Code</b>
                    <span>Signed in</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
                <button type="button" role="radio" class="hx-option" aria-checked="false" aria-disabled="false">
                  <span class="hx-option-text">
                    <b>Codex</b>
                    <span>Signed in</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
                <button type="button" role="radio" class="hx-option" aria-checked="false" aria-disabled="true">
                  <span class="hx-option-text">
                    <b>Cursor</b>
                    <span>Not installed</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
              </div>
            </div>
            <p class="hx-hint">Cursor is not installed on studio-mac. <a href="#" class="hx-link">How to install a harness</a></p>
            <p class="hx-hint">Workspace: <span>~/pulk/bots/triage</span> on studio-mac, a git repository of its own.</p>
          </div>
        </section>
        <section class="hx-page-section">
          <div>
            <h2>Defaults</h2>
            <p>What a new session starts with. You can switch these in the chat at any time.</p>
          </div>
          <div class="hx-fields">
            <div class="hx-grid-3">
              <div class="hx-field">
                <span class="hx-label" aria-hidden="true">Model</span>
                <select class="hx-select" value="Sonnet" aria-label="Model">
                  <option>Opus</option>
                  <option selected>Sonnet</option>
                  <option>Haiku</option>
                </select>
              </div>
              <div class="hx-field">
                <span class="hx-label" aria-hidden="true">Effort</span>
                <select class="hx-select" value="Medium" aria-label="Effort">
                  <option>Low</option>
                  <option selected>Medium</option>
                  <option>High</option>
                </select>
              </div>
              <div class="hx-field">
                <span class="hx-label" aria-hidden="true">Permissions</span>
                <select class="hx-select" value="Always ask" aria-label="Permissions">
                  <option selected>Always ask</option>
                  <option>Auto-accept edits</option>
                  <option>Plan only</option>
                  <option>Allow everything</option>
                </select>
              </div>
            </div>
          </div>
        </section>
        <section class="hx-page-section">
          <div>
            <h2>Skills</h2>
            <p>Skills the bot may use. They come from the machine and from installed plugins.</p>
          </div>
          <div class="hx-fields">
            <div class="hx-items">
              <button type="button" role="checkbox" aria-checked="false" class="hx-item hx-check-row">
                <span class="hx-checkbox" aria-hidden="true"></span>
                <span>
                  <span>reviewing-changes</span>
                  <span>Review a diff and write one report with proof</span>
                </span>
              </button>
              <button type="button" role="checkbox" aria-checked="false" class="hx-item hx-check-row">
                <span class="hx-checkbox" aria-hidden="true"></span>
                <span>
                  <span>cutting-releases</span>
                  <span>Release workflow from version bump to install</span>
                </span>
              </button>
              <button type="button" role="checkbox" aria-checked="true" class="hx-item hx-check-row">
                <span class="hx-checkbox" aria-hidden="true"></span>
                <span>
                  <span>triaging-issues</span>
                  <span>Triage open issues against the code</span>
                </span>
              </button>
              <button type="button" role="checkbox" aria-checked="false" class="hx-item hx-check-row">
                <span class="hx-checkbox" aria-hidden="true"></span>
                <span>
                  <span>frontend-design <span class="hx-badge hx-badge--outline">Plugin</span></span>
                  <span>Distinctive UI design</span>
                </span>
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
    <div class="hx-page-foot">
      <div class="hx-page-col">
        <span class="hx-page-foot-note">You can change everything later.</span>
        <button type="button" class="hx-btn hx-btn--outline">Cancel</button>
        <button type="button" class="hx-btn">Create bot</button>
      </div>
    </div>
  </div>
  ```

## New bot – name missing

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** As "New bot" after "Create bot" without a name: the name field is marked invalid (destructive border) and the handle line turns into an error (`hx-handle--error`, destructive colour, an alert): "Give the bot a name first."
- **Transitions:**
  - Typing a name → the error goes, the handle line shows the handle
  - "Create bot" → stays here until a name is given

- **Copy:**

  | English                                                                        | German                                                                                      |
  | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
  | New bot                                                                        | Neuer Bot                                                                                   |
  | Identity                                                                       | Identität                                                                                   |
  | How the bot appears in chats and mentions.                                     | Wie der Bot in Chats und Erwähnungen erscheint.                                             |
  | Edit avatar                                                                    | Avatar bearbeiten                                                                           |
  | Shuffle                                                                        | Mischen                                                                                     |
  | Name                                                                           | Name                                                                                        |
  | For example Triage                                                             | Zum Beispiel Triage                                                                         |
  | Give the bot a name first.                                                     | Gib dem Bot zuerst einen Namen.                                                             |
  | What should it do?                                                             | Was soll er tun?                                                                            |
  | For example: Sort new issues, label them and hand them to the right bot.       | Zum Beispiel: Neue Issues sortieren, labeln und an den richtigen Bot geben.                 |
  | This becomes the start of its instructions. You can change it at any time.     | Das wird der Anfang seiner Anweisungen. Du kannst es jederzeit ändern.                      |
  | Where it runs                                                                  | Wo er läuft                                                                                 |
  | The bot works on one of your machines and only sees its own workspace there.   | Der Bot arbeitet auf einer deiner Maschinen und sieht dort nur seinen eigenen Workspace.    |
  | Machine                                                                        | Maschine                                                                                    |
  | studio-mac                                                                     | studio-mac                                                                                  |
  | macOS · 3 bots                                                                 | macOS · 3 Bots                                                                              |
  | build-box                                                                      | build-box                                                                                   |
  | Linux · 2 bots                                                                 | Linux · 2 Bots                                                                              |
  | laptop                                                                         | laptop                                                                                      |
  | macOS · offline since 09:40                                                    | macOS · offline seit 09:40                                                                  |
  | Harness                                                                        | Harness                                                                                     |
  | Claude Code                                                                    | Claude Code                                                                                 |
  | Signed in                                                                      | Angemeldet                                                                                  |
  | Codex                                                                          | Codex                                                                                       |
  | Cursor                                                                         | Cursor                                                                                      |
  | Not installed                                                                  | Nicht installiert                                                                           |
  | Cursor is not installed on studio-mac.                                         | Cursor ist auf studio-mac nicht installiert.                                                |
  | How to install a harness                                                       | So installierst du einen Harness                                                            |
  | Workspace:                                                                     | Workspace:                                                                                  |
  | ~/pulk/bots/handle                                                             | ~/pulk/bots/handle                                                                          |
  | on studio-mac, a git repository of its own.                                    | auf studio-mac, ein eigenes Git-Repository.                                                 |
  | Defaults                                                                       | Standards                                                                                   |
  | What a new session starts with. You can switch these in the chat at any time.  | Womit eine neue Session startet. Du kannst das jederzeit im Chat umstellen.                 |
  | Model                                                                          | Modell                                                                                      |
  | Opus                                                                           | Opus                                                                                        |
  | Sonnet                                                                         | Sonnet                                                                                      |
  | Haiku                                                                          | Haiku                                                                                       |
  | Effort                                                                         | Effort                                                                                      |
  | Low                                                                            | Niedrig                                                                                     |
  | Medium                                                                         | Mittel                                                                                      |
  | High                                                                           | Hoch                                                                                        |
  | Permissions                                                                    | Rechte                                                                                      |
  | Always ask                                                                     | Immer fragen                                                                                |
  | Auto-accept edits                                                              | Änderungen automatisch annehmen                                                             |
  | Plan only                                                                      | Nur planen                                                                                  |
  | Allow everything                                                               | Alles erlauben                                                                              |
  | Skills                                                                         | Skills                                                                                      |
  | Skills the bot may use. They come from the machine and from installed plugins. | Skills, die der Bot nutzen darf. Sie kommen von der Maschine und aus installierten Plugins. |
  | reviewing-changes                                                              | reviewing-changes                                                                           |
  | Review a diff and write one report with proof                                  | Diff prüfen und einen Bericht mit Belegen schreiben                                         |
  | cutting-releases                                                               | cutting-releases                                                                            |
  | Release workflow from version bump to install                                  | Release-Ablauf von der Versionsanhebung bis zur Installation                                |
  | triaging-issues                                                                | triaging-issues                                                                             |
  | Triage open issues against the code                                            | Offene Issues gegen den Code triagieren                                                     |
  | frontend-design                                                                | frontend-design                                                                             |
  | Plugin                                                                         | Plugin                                                                                      |
  | Distinctive UI design                                                          | Eigenständiges UI-Design                                                                    |
  | You can change everything later.                                               | Du kannst alles später ändern.                                                              |
  | Cancel                                                                         | Abbrechen                                                                                   |
  | Create bot                                                                     | Bot erstellen                                                                               |
  | Navigation                                                                     | Navigation                                                                                  |
  | pulk                                                                           | pulk                                                                                        |
  | Collapse navigation (⌘B)                                                       | Navigation einklappen (⌘B)                                                                  |
  | Search                                                                         | Suchen                                                                                      |
  | ⌘                                                                              | ⌘                                                                                           |
  | K                                                                              | K                                                                                           |
  | Needs you: 4 waiting                                                           | Braucht dich: 4 warten                                                                      |
  | Needs you, 4 waiting                                                           | Braucht dich, 4 warten                                                                      |
  | Needs you                                                                      | Braucht dich                                                                                |
  | 4                                                                              | 4                                                                                           |
  | Bots                                                                           | Bots                                                                                        |
  | Reviewer, needs approval                                                       | Reviewer, wartet auf Freigabe                                                               |
  | Reviewer                                                                       | Reviewer                                                                                    |
  | needs approval                                                                 | wartet auf Freigabe                                                                         |
  | Builder, working                                                               | Builder, arbeitet                                                                           |
  | Builder                                                                        | Builder                                                                                     |
  | working                                                                        | arbeitet                                                                                    |
  | Researcher, has a question                                                     | Researcher, hat eine Frage                                                                  |
  | Researcher                                                                     | Researcher                                                                                  |
  | has a question                                                                 | hat eine Frage                                                                              |
  | Inbox, ready                                                                   | Inbox, bereit                                                                               |
  | Inbox                                                                          | Inbox                                                                                       |
  | ready                                                                          | bereit                                                                                      |
  | Deploy, blocked                                                                | Deploy, blockiert                                                                           |
  | Deploy                                                                         | Deploy                                                                                      |
  | blocked                                                                        | blockiert                                                                                   |
  | +                                                                              | +                                                                                           |
  | Teams                                                                          | Teams                                                                                       |
  | Team release                                                                   | Team release                                                                                |
  | Re                                                                             | Re                                                                                          |
  | release                                                                        | release                                                                                     |
  | Team docs                                                                      | Team docs                                                                                   |
  | Do                                                                             | Do                                                                                          |
  | docs                                                                           | docs                                                                                        |
  | New team                                                                       | Neues Team                                                                                  |
  | Sam Example, account menu                                                      | Sam Example, Kontomenü                                                                      |
  | Sam Example                                                                    | Sam Example                                                                                 |
  | @sam                                                                           | @sam                                                                                        |

- **Markup:**

  ```html
  <div class="hx-shell-main">
    <header class="hx-shell-head">
      <div class="hx-shell-heading">
        <h1 class="hx-shell-title">New bot</h1>
      </div>
    </header>
    <div class="hx-page-scroll">
      <div class="hx-page-col">
        <section class="hx-page-section">
          <div>
            <h2>Identity</h2>
            <p>How the bot appears in chats and mentions.</p>
          </div>
          <div class="hx-fields">
            <div>
              <span class="hx-avatar hx-avatar--pg hx-avatar--xl" data-state="static" aria-hidden="true">
                <!-- penguin -->
              </span>
              <div>
                <button type="button" class="hx-btn hx-btn--outline">Edit avatar</button>
                <button type="button" class="hx-btn hx-btn--ghost">Shuffle</button>
              </div>
            </div>
            <div class="hx-fields hx-fields--tight">
              <label class="hx-field">
                <span class="hx-label">Name</span>
                <input class="hx-input" value="" placeholder="For example Triage" autocomplete="off" aria-describedby="handle-msg" aria-invalid="true">
              </label>
              <div id="handle-msg" aria-live="polite">
                <div class="hx-handle hx-handle--error" role="alert">Give the bot a name first.</div>
              </div>
            </div>
            <label class="hx-field">
              <span class="hx-label">What should it do?</span>
              <textarea class="hx-textarea" rows="4" placeholder="For example: Sort new issues, label them and hand them to the right bot."></textarea>
              <span class="hx-hint">This becomes the start of its instructions. You can change it at any time.</span>
            </label>
          </div>
        </section>
        <section class="hx-page-section">
          <div>
            <h2>Where it runs</h2>
            <p>The bot works on one of your machines and only sees its own workspace there.</p>
          </div>
          <div class="hx-fields">
            <div class="hx-field">
              <span class="hx-label" id="mach-lbl">Machine</span>
              <div class="hx-options" role="radiogroup" aria-labelledby="mach-lbl">
                <button type="button" role="radio" class="hx-option" aria-checked="true">
                  <span class="hx-dot" data-on="true" aria-hidden="true"></span>
                  <span class="hx-option-text">
                    <b>studio-mac</b>
                    <span>macOS · 3 bots</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
                <button type="button" role="radio" class="hx-option" aria-checked="false">
                  <span class="hx-dot" data-on="true" aria-hidden="true"></span>
                  <span class="hx-option-text">
                    <b>build-box</b>
                    <span>Linux · 2 bots</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
                <button type="button" role="radio" class="hx-option" aria-checked="false">
                  <span class="hx-dot" data-on="false" aria-hidden="true"></span>
                  <span class="hx-option-text">
                    <b>laptop</b>
                    <span>macOS · offline since 09:40</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
              </div>
            </div>
            <div class="hx-field">
              <span class="hx-label" id="har-lbl">Harness</span>
              <div class="hx-options hx-grid-3" role="radiogroup" aria-labelledby="har-lbl">
                <button type="button" role="radio" class="hx-option" aria-checked="true" aria-disabled="false">
                  <span class="hx-option-text">
                    <b>Claude Code</b>
                    <span>Signed in</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
                <button type="button" role="radio" class="hx-option" aria-checked="false" aria-disabled="false">
                  <span class="hx-option-text">
                    <b>Codex</b>
                    <span>Signed in</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
                <button type="button" role="radio" class="hx-option" aria-checked="false" aria-disabled="true">
                  <span class="hx-option-text">
                    <b>Cursor</b>
                    <span>Not installed</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
              </div>
            </div>
            <p class="hx-hint">Cursor is not installed on studio-mac. <a href="#" class="hx-link">How to install a harness</a></p>
            <p class="hx-hint">Workspace: <span>~/pulk/bots/handle</span> on studio-mac, a git repository of its own.</p>
          </div>
        </section>
        <section class="hx-page-section">
          <div>
            <h2>Defaults</h2>
            <p>What a new session starts with. You can switch these in the chat at any time.</p>
          </div>
          <div class="hx-fields">
            <div class="hx-grid-3">
              <div class="hx-field">
                <span class="hx-label" aria-hidden="true">Model</span>
                <select class="hx-select" value="Sonnet" aria-label="Model">
                  <option>Opus</option>
                  <option selected>Sonnet</option>
                  <option>Haiku</option>
                </select>
              </div>
              <div class="hx-field">
                <span class="hx-label" aria-hidden="true">Effort</span>
                <select class="hx-select" value="Medium" aria-label="Effort">
                  <option>Low</option>
                  <option selected>Medium</option>
                  <option>High</option>
                </select>
              </div>
              <div class="hx-field">
                <span class="hx-label" aria-hidden="true">Permissions</span>
                <select class="hx-select" value="Always ask" aria-label="Permissions">
                  <option selected>Always ask</option>
                  <option>Auto-accept edits</option>
                  <option>Plan only</option>
                  <option>Allow everything</option>
                </select>
              </div>
            </div>
          </div>
        </section>
        <section class="hx-page-section">
          <div>
            <h2>Skills</h2>
            <p>Skills the bot may use. They come from the machine and from installed plugins.</p>
          </div>
          <div class="hx-fields">
            <div class="hx-items">
              <button type="button" role="checkbox" aria-checked="false" class="hx-item hx-check-row">
                <span class="hx-checkbox" aria-hidden="true"></span>
                <span>
                  <span>reviewing-changes</span>
                  <span>Review a diff and write one report with proof</span>
                </span>
              </button>
              <button type="button" role="checkbox" aria-checked="false" class="hx-item hx-check-row">
                <span class="hx-checkbox" aria-hidden="true"></span>
                <span>
                  <span>cutting-releases</span>
                  <span>Release workflow from version bump to install</span>
                </span>
              </button>
              <button type="button" role="checkbox" aria-checked="false" class="hx-item hx-check-row">
                <span class="hx-checkbox" aria-hidden="true"></span>
                <span>
                  <span>triaging-issues</span>
                  <span>Triage open issues against the code</span>
                </span>
              </button>
              <button type="button" role="checkbox" aria-checked="false" class="hx-item hx-check-row">
                <span class="hx-checkbox" aria-hidden="true"></span>
                <span>
                  <span>frontend-design <span class="hx-badge hx-badge--outline">Plugin</span></span>
                  <span>Distinctive UI design</span>
                </span>
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
    <div class="hx-page-foot">
      <div class="hx-page-col">
        <span class="hx-page-foot-note">You can change everything later.</span>
        <button type="button" class="hx-btn hx-btn--outline">Cancel</button>
        <button type="button" class="hx-btn">Create bot</button>
      </div>
    </div>
  </div>
  ```

## New bot – handle taken

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** As "New bot", with the name "Builder": the name field is invalid and the handle line is an error: "`@builder` is taken. Try another name, for example one that gives `@builder-2`." with the handles in mono. The workspace path reads `~/pulk/bots/builder`.
- **Transitions:**
  - Changing the name → the handle line shows the new handle
  - "Create bot" → not possible while the handle is taken

- **Copy:**

  | English                                                                        | German                                                                                      |
  | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
  | New bot                                                                        | Neuer Bot                                                                                   |
  | Identity                                                                       | Identität                                                                                   |
  | How the bot appears in chats and mentions.                                     | Wie der Bot in Chats und Erwähnungen erscheint.                                             |
  | Edit avatar                                                                    | Avatar bearbeiten                                                                           |
  | Shuffle                                                                        | Mischen                                                                                     |
  | Name                                                                           | Name                                                                                        |
  | For example Triage                                                             | Zum Beispiel Triage                                                                         |
  | @builder                                                                       | @builder                                                                                    |
  | is taken. Try another name, for example one that gives                         | ist vergeben. Versuch einen anderen Namen, zum Beispiel einen, der                          |
  | @builder-2                                                                     | @builder-2                                                                                  |
  | .                                                                              | ergibt.                                                                                     |
  | What should it do?                                                             | Was soll er tun?                                                                            |
  | For example: Sort new issues, label them and hand them to the right bot.       | Zum Beispiel: Neue Issues sortieren, labeln und an den richtigen Bot geben.                 |
  | This becomes the start of its instructions. You can change it at any time.     | Das wird der Anfang seiner Anweisungen. Du kannst es jederzeit ändern.                      |
  | Where it runs                                                                  | Wo er läuft                                                                                 |
  | The bot works on one of your machines and only sees its own workspace there.   | Der Bot arbeitet auf einer deiner Maschinen und sieht dort nur seinen eigenen Workspace.    |
  | Machine                                                                        | Maschine                                                                                    |
  | studio-mac                                                                     | studio-mac                                                                                  |
  | macOS · 3 bots                                                                 | macOS · 3 Bots                                                                              |
  | build-box                                                                      | build-box                                                                                   |
  | Linux · 2 bots                                                                 | Linux · 2 Bots                                                                              |
  | laptop                                                                         | laptop                                                                                      |
  | macOS · offline since 09:40                                                    | macOS · offline seit 09:40                                                                  |
  | Harness                                                                        | Harness                                                                                     |
  | Claude Code                                                                    | Claude Code                                                                                 |
  | Signed in                                                                      | Angemeldet                                                                                  |
  | Codex                                                                          | Codex                                                                                       |
  | Cursor                                                                         | Cursor                                                                                      |
  | Not installed                                                                  | Nicht installiert                                                                           |
  | Cursor is not installed on studio-mac.                                         | Cursor ist auf studio-mac nicht installiert.                                                |
  | How to install a harness                                                       | So installierst du einen Harness                                                            |
  | Workspace:                                                                     | Workspace:                                                                                  |
  | ~/pulk/bots/builder                                                            | ~/pulk/bots/builder                                                                         |
  | on studio-mac, a git repository of its own.                                    | auf studio-mac, ein eigenes Git-Repository.                                                 |
  | Defaults                                                                       | Standards                                                                                   |
  | What a new session starts with. You can switch these in the chat at any time.  | Womit eine neue Session startet. Du kannst das jederzeit im Chat umstellen.                 |
  | Model                                                                          | Modell                                                                                      |
  | Opus                                                                           | Opus                                                                                        |
  | Sonnet                                                                         | Sonnet                                                                                      |
  | Haiku                                                                          | Haiku                                                                                       |
  | Effort                                                                         | Effort                                                                                      |
  | Low                                                                            | Niedrig                                                                                     |
  | Medium                                                                         | Mittel                                                                                      |
  | High                                                                           | Hoch                                                                                        |
  | Permissions                                                                    | Rechte                                                                                      |
  | Always ask                                                                     | Immer fragen                                                                                |
  | Auto-accept edits                                                              | Änderungen automatisch annehmen                                                             |
  | Plan only                                                                      | Nur planen                                                                                  |
  | Allow everything                                                               | Alles erlauben                                                                              |
  | Skills                                                                         | Skills                                                                                      |
  | Skills the bot may use. They come from the machine and from installed plugins. | Skills, die der Bot nutzen darf. Sie kommen von der Maschine und aus installierten Plugins. |
  | reviewing-changes                                                              | reviewing-changes                                                                           |
  | Review a diff and write one report with proof                                  | Diff prüfen und einen Bericht mit Belegen schreiben                                         |
  | cutting-releases                                                               | cutting-releases                                                                            |
  | Release workflow from version bump to install                                  | Release-Ablauf von der Versionsanhebung bis zur Installation                                |
  | triaging-issues                                                                | triaging-issues                                                                             |
  | Triage open issues against the code                                            | Offene Issues gegen den Code triagieren                                                     |
  | frontend-design                                                                | frontend-design                                                                             |
  | Plugin                                                                         | Plugin                                                                                      |
  | Distinctive UI design                                                          | Eigenständiges UI-Design                                                                    |
  | You can change everything later.                                               | Du kannst alles später ändern.                                                              |
  | Cancel                                                                         | Abbrechen                                                                                   |
  | Create bot                                                                     | Bot erstellen                                                                               |
  | Builder                                                                        | Builder                                                                                     |
  | Navigation                                                                     | Navigation                                                                                  |
  | pulk                                                                           | pulk                                                                                        |
  | Collapse navigation (⌘B)                                                       | Navigation einklappen (⌘B)                                                                  |
  | Search                                                                         | Suchen                                                                                      |
  | ⌘                                                                              | ⌘                                                                                           |
  | K                                                                              | K                                                                                           |
  | Needs you: 4 waiting                                                           | Braucht dich: 4 warten                                                                      |
  | Needs you, 4 waiting                                                           | Braucht dich, 4 warten                                                                      |
  | Needs you                                                                      | Braucht dich                                                                                |
  | 4                                                                              | 4                                                                                           |
  | Bots                                                                           | Bots                                                                                        |
  | Reviewer, needs approval                                                       | Reviewer, wartet auf Freigabe                                                               |
  | Reviewer                                                                       | Reviewer                                                                                    |
  | needs approval                                                                 | wartet auf Freigabe                                                                         |
  | Builder, working                                                               | Builder, arbeitet                                                                           |
  | working                                                                        | arbeitet                                                                                    |
  | Researcher, has a question                                                     | Researcher, hat eine Frage                                                                  |
  | Researcher                                                                     | Researcher                                                                                  |
  | has a question                                                                 | hat eine Frage                                                                              |
  | Inbox, ready                                                                   | Inbox, bereit                                                                               |
  | Inbox                                                                          | Inbox                                                                                       |
  | ready                                                                          | bereit                                                                                      |
  | Deploy, blocked                                                                | Deploy, blockiert                                                                           |
  | Deploy                                                                         | Deploy                                                                                      |
  | blocked                                                                        | blockiert                                                                                   |
  | +                                                                              | +                                                                                           |
  | Teams                                                                          | Teams                                                                                       |
  | Team release                                                                   | Team release                                                                                |
  | Re                                                                             | Re                                                                                          |
  | release                                                                        | release                                                                                     |
  | Team docs                                                                      | Team docs                                                                                   |
  | Do                                                                             | Do                                                                                          |
  | docs                                                                           | docs                                                                                        |
  | New team                                                                       | Neues Team                                                                                  |
  | Sam Example, account menu                                                      | Sam Example, Kontomenü                                                                      |
  | Sam Example                                                                    | Sam Example                                                                                 |
  | @sam                                                                           | @sam                                                                                        |

- **Markup:**

  ```html
  <div class="hx-shell-main">
    <header class="hx-shell-head">
      <div class="hx-shell-heading">
        <h1 class="hx-shell-title">New bot</h1>
      </div>
    </header>
    <div class="hx-page-scroll">
      <div class="hx-page-col">
        <section class="hx-page-section">
          <div>
            <h2>Identity</h2>
            <p>How the bot appears in chats and mentions.</p>
          </div>
          <div class="hx-fields">
            <div>
              <span class="hx-avatar hx-avatar--pg hx-avatar--xl" data-state="static" aria-hidden="true">
                <!-- penguin -->
              </span>
              <div>
                <button type="button" class="hx-btn hx-btn--outline">Edit avatar</button>
                <button type="button" class="hx-btn hx-btn--ghost">Shuffle</button>
              </div>
            </div>
            <div class="hx-fields hx-fields--tight">
              <label class="hx-field">
                <span class="hx-label">Name</span>
                <input class="hx-input" value="Builder" placeholder="For example Triage" autocomplete="off" aria-describedby="handle-msg" aria-invalid="true">
              </label>
              <div id="handle-msg" aria-live="polite">
                <div class="hx-handle hx-handle--error" role="alert"><code>@builder</code> is taken. Try another name, for example one that gives <code>@builder-2</code>.</div>
              </div>
            </div>
            <label class="hx-field">
              <span class="hx-label">What should it do?</span>
              <textarea class="hx-textarea" rows="4" placeholder="For example: Sort new issues, label them and hand them to the right bot."></textarea>
              <span class="hx-hint">This becomes the start of its instructions. You can change it at any time.</span>
            </label>
          </div>
        </section>
        <section class="hx-page-section">
          <div>
            <h2>Where it runs</h2>
            <p>The bot works on one of your machines and only sees its own workspace there.</p>
          </div>
          <div class="hx-fields">
            <div class="hx-field">
              <span class="hx-label" id="mach-lbl">Machine</span>
              <div class="hx-options" role="radiogroup" aria-labelledby="mach-lbl">
                <button type="button" role="radio" class="hx-option" aria-checked="true">
                  <span class="hx-dot" data-on="true" aria-hidden="true"></span>
                  <span class="hx-option-text">
                    <b>studio-mac</b>
                    <span>macOS · 3 bots</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
                <button type="button" role="radio" class="hx-option" aria-checked="false">
                  <span class="hx-dot" data-on="true" aria-hidden="true"></span>
                  <span class="hx-option-text">
                    <b>build-box</b>
                    <span>Linux · 2 bots</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
                <button type="button" role="radio" class="hx-option" aria-checked="false">
                  <span class="hx-dot" data-on="false" aria-hidden="true"></span>
                  <span class="hx-option-text">
                    <b>laptop</b>
                    <span>macOS · offline since 09:40</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
              </div>
            </div>
            <div class="hx-field">
              <span class="hx-label" id="har-lbl">Harness</span>
              <div class="hx-options hx-grid-3" role="radiogroup" aria-labelledby="har-lbl">
                <button type="button" role="radio" class="hx-option" aria-checked="true" aria-disabled="false">
                  <span class="hx-option-text">
                    <b>Claude Code</b>
                    <span>Signed in</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
                <button type="button" role="radio" class="hx-option" aria-checked="false" aria-disabled="false">
                  <span class="hx-option-text">
                    <b>Codex</b>
                    <span>Signed in</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
                <button type="button" role="radio" class="hx-option" aria-checked="false" aria-disabled="true">
                  <span class="hx-option-text">
                    <b>Cursor</b>
                    <span>Not installed</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
              </div>
            </div>
            <p class="hx-hint">Cursor is not installed on studio-mac. <a href="#" class="hx-link">How to install a harness</a></p>
            <p class="hx-hint">Workspace: <span>~/pulk/bots/builder</span> on studio-mac, a git repository of its own.</p>
          </div>
        </section>
        <section class="hx-page-section">
          <div>
            <h2>Defaults</h2>
            <p>What a new session starts with. You can switch these in the chat at any time.</p>
          </div>
          <div class="hx-fields">
            <div class="hx-grid-3">
              <div class="hx-field">
                <span class="hx-label" aria-hidden="true">Model</span>
                <select class="hx-select" value="Sonnet" aria-label="Model">
                  <option>Opus</option>
                  <option selected>Sonnet</option>
                  <option>Haiku</option>
                </select>
              </div>
              <div class="hx-field">
                <span class="hx-label" aria-hidden="true">Effort</span>
                <select class="hx-select" value="Medium" aria-label="Effort">
                  <option>Low</option>
                  <option selected>Medium</option>
                  <option>High</option>
                </select>
              </div>
              <div class="hx-field">
                <span class="hx-label" aria-hidden="true">Permissions</span>
                <select class="hx-select" value="Always ask" aria-label="Permissions">
                  <option selected>Always ask</option>
                  <option>Auto-accept edits</option>
                  <option>Plan only</option>
                  <option>Allow everything</option>
                </select>
              </div>
            </div>
          </div>
        </section>
        <section class="hx-page-section">
          <div>
            <h2>Skills</h2>
            <p>Skills the bot may use. They come from the machine and from installed plugins.</p>
          </div>
          <div class="hx-fields">
            <div class="hx-items">
              <button type="button" role="checkbox" aria-checked="false" class="hx-item hx-check-row">
                <span class="hx-checkbox" aria-hidden="true"></span>
                <span>
                  <span>reviewing-changes</span>
                  <span>Review a diff and write one report with proof</span>
                </span>
              </button>
              <button type="button" role="checkbox" aria-checked="false" class="hx-item hx-check-row">
                <span class="hx-checkbox" aria-hidden="true"></span>
                <span>
                  <span>cutting-releases</span>
                  <span>Release workflow from version bump to install</span>
                </span>
              </button>
              <button type="button" role="checkbox" aria-checked="false" class="hx-item hx-check-row">
                <span class="hx-checkbox" aria-hidden="true"></span>
                <span>
                  <span>triaging-issues</span>
                  <span>Triage open issues against the code</span>
                </span>
              </button>
              <button type="button" role="checkbox" aria-checked="false" class="hx-item hx-check-row">
                <span class="hx-checkbox" aria-hidden="true"></span>
                <span>
                  <span>frontend-design <span class="hx-badge hx-badge--outline">Plugin</span></span>
                  <span>Distinctive UI design</span>
                </span>
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
    <div class="hx-page-foot">
      <div class="hx-page-col">
        <span class="hx-page-foot-note">You can change everything later.</span>
        <button type="button" class="hx-btn hx-btn--outline">Cancel</button>
        <button type="button" class="hx-btn">Create bot</button>
      </div>
    </div>
  </div>
  ```

## New bot – harness not signed in

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** As "New bot – filled in", with build-box and Codex selected; the Codex card reads "Not signed in". Below the harness cards a warning callout (`hx-callout--warn`): "Codex is not signed in on build-box." in bold, one sentence, and a code block with the head "On build-box", a small ghost button "Copy" and the command `$ codex login`. The hints name build-box. The selects show the Codex values: models GPT-5 Codex, GPT-5 (selected), GPT-5 mini; permissions Read only (selected), Auto in workspace, Full access.
- **Transitions:**
  - "Copy" → copies `codex login`
  - Another harness or machine → the callout goes
  - "Create bot" → creates the bot; it starts once Codex is signed in

- **Copy:**

  | English                                                                        | German                                                                                      |
  | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
  | New bot                                                                        | Neuer Bot                                                                                   |
  | Identity                                                                       | Identität                                                                                   |
  | How the bot appears in chats and mentions.                                     | Wie der Bot in Chats und Erwähnungen erscheint.                                             |
  | Edit avatar                                                                    | Avatar bearbeiten                                                                           |
  | Shuffle                                                                        | Mischen                                                                                     |
  | Name                                                                           | Name                                                                                        |
  | For example Triage                                                             | Zum Beispiel Triage                                                                         |
  | @triage                                                                        | @triage                                                                                     |
  | is free                                                                        | ist frei                                                                                    |
  | What should it do?                                                             | Was soll er tun?                                                                            |
  | For example: Sort new issues, label them and hand them to the right bot.       | Zum Beispiel: Neue Issues sortieren, labeln und an den richtigen Bot geben.                 |
  | This becomes the start of its instructions. You can change it at any time.     | Das wird der Anfang seiner Anweisungen. Du kannst es jederzeit ändern.                      |
  | Where it runs                                                                  | Wo er läuft                                                                                 |
  | The bot works on one of your machines and only sees its own workspace there.   | Der Bot arbeitet auf einer deiner Maschinen und sieht dort nur seinen eigenen Workspace.    |
  | Machine                                                                        | Maschine                                                                                    |
  | studio-mac                                                                     | studio-mac                                                                                  |
  | macOS · 3 bots                                                                 | macOS · 3 Bots                                                                              |
  | build-box                                                                      | build-box                                                                                   |
  | Linux · 2 bots                                                                 | Linux · 2 Bots                                                                              |
  | laptop                                                                         | laptop                                                                                      |
  | macOS · offline since 09:40                                                    | macOS · offline seit 09:40                                                                  |
  | Harness                                                                        | Harness                                                                                     |
  | Claude Code                                                                    | Claude Code                                                                                 |
  | Signed in                                                                      | Angemeldet                                                                                  |
  | Codex                                                                          | Codex                                                                                       |
  | Not signed in                                                                  | Nicht angemeldet                                                                            |
  | Cursor                                                                         | Cursor                                                                                      |
  | Not installed                                                                  | Nicht installiert                                                                           |
  | Codex is not signed in on build-box.                                           | Codex ist auf build-box nicht angemeldet.                                                   |
  | Sign in there once. The bot uses your own subscription and starts after that.  | Melde dich dort einmal an. Der Bot nutzt dein eigenes Abo und startet danach.               |
  | On build-box                                                                   | Auf build-box                                                                               |
  | Copy                                                                           | Kopieren                                                                                    |
  | $                                                                              | $                                                                                           |
  | codex login                                                                    | codex login                                                                                 |
  | Cursor is not installed on build-box.                                          | Cursor ist auf build-box nicht installiert.                                                 |
  | How to install a harness                                                       | So installierst du einen Harness                                                            |
  | Workspace:                                                                     | Workspace:                                                                                  |
  | ~/pulk/bots/triage                                                             | ~/pulk/bots/triage                                                                          |
  | on build-box, a git repository of its own.                                     | auf build-box, ein eigenes Git-Repository.                                                  |
  | Defaults                                                                       | Standards                                                                                   |
  | What a new session starts with. You can switch these in the chat at any time.  | Womit eine neue Session startet. Du kannst das jederzeit im Chat umstellen.                 |
  | Model                                                                          | Modell                                                                                      |
  | GPT-5 Codex                                                                    | GPT-5 Codex                                                                                 |
  | GPT-5                                                                          | GPT-5                                                                                       |
  | GPT-5 mini                                                                     | GPT-5 mini                                                                                  |
  | Effort                                                                         | Effort                                                                                      |
  | Low                                                                            | Niedrig                                                                                     |
  | Medium                                                                         | Mittel                                                                                      |
  | High                                                                           | Hoch                                                                                        |
  | Permissions                                                                    | Rechte                                                                                      |
  | Read only                                                                      | Nur lesen                                                                                   |
  | Auto in workspace                                                              | Automatisch im Workspace                                                                    |
  | Full access                                                                    | Voller Zugriff                                                                              |
  | Skills                                                                         | Skills                                                                                      |
  | Skills the bot may use. They come from the machine and from installed plugins. | Skills, die der Bot nutzen darf. Sie kommen von der Maschine und aus installierten Plugins. |
  | reviewing-changes                                                              | reviewing-changes                                                                           |
  | Review a diff and write one report with proof                                  | Diff prüfen und einen Bericht mit Belegen schreiben                                         |
  | cutting-releases                                                               | cutting-releases                                                                            |
  | Release workflow from version bump to install                                  | Release-Ablauf von der Versionsanhebung bis zur Installation                                |
  | triaging-issues                                                                | triaging-issues                                                                             |
  | Triage open issues against the code                                            | Offene Issues gegen den Code triagieren                                                     |
  | frontend-design                                                                | frontend-design                                                                             |
  | Plugin                                                                         | Plugin                                                                                      |
  | Distinctive UI design                                                          | Eigenständiges UI-Design                                                                    |
  | You can change everything later.                                               | Du kannst alles später ändern.                                                              |
  | Cancel                                                                         | Abbrechen                                                                                   |
  | Create bot                                                                     | Bot erstellen                                                                               |
  | Triage                                                                         | Triage                                                                                      |
  | Navigation                                                                     | Navigation                                                                                  |
  | pulk                                                                           | pulk                                                                                        |
  | Collapse navigation (⌘B)                                                       | Navigation einklappen (⌘B)                                                                  |
  | Search                                                                         | Suchen                                                                                      |
  | ⌘                                                                              | ⌘                                                                                           |
  | K                                                                              | K                                                                                           |
  | Needs you: 4 waiting                                                           | Braucht dich: 4 warten                                                                      |
  | Needs you, 4 waiting                                                           | Braucht dich, 4 warten                                                                      |
  | Needs you                                                                      | Braucht dich                                                                                |
  | 4                                                                              | 4                                                                                           |
  | Bots                                                                           | Bots                                                                                        |
  | Reviewer, needs approval                                                       | Reviewer, wartet auf Freigabe                                                               |
  | Reviewer                                                                       | Reviewer                                                                                    |
  | needs approval                                                                 | wartet auf Freigabe                                                                         |
  | Builder, working                                                               | Builder, arbeitet                                                                           |
  | Builder                                                                        | Builder                                                                                     |
  | working                                                                        | arbeitet                                                                                    |
  | Researcher, has a question                                                     | Researcher, hat eine Frage                                                                  |
  | Researcher                                                                     | Researcher                                                                                  |
  | has a question                                                                 | hat eine Frage                                                                              |
  | Inbox, ready                                                                   | Inbox, bereit                                                                               |
  | Inbox                                                                          | Inbox                                                                                       |
  | ready                                                                          | bereit                                                                                      |
  | Deploy, blocked                                                                | Deploy, blockiert                                                                           |
  | Deploy                                                                         | Deploy                                                                                      |
  | blocked                                                                        | blockiert                                                                                   |
  | +                                                                              | +                                                                                           |
  | Teams                                                                          | Teams                                                                                       |
  | Team release                                                                   | Team release                                                                                |
  | Re                                                                             | Re                                                                                          |
  | release                                                                        | release                                                                                     |
  | Team docs                                                                      | Team docs                                                                                   |
  | Do                                                                             | Do                                                                                          |
  | docs                                                                           | docs                                                                                        |
  | New team                                                                       | Neues Team                                                                                  |
  | Sam Example, account menu                                                      | Sam Example, Kontomenü                                                                      |
  | Sam Example                                                                    | Sam Example                                                                                 |
  | @sam                                                                           | @sam                                                                                        |

- **Markup:**

  ```html
  <div class="hx-shell-main">
    <header class="hx-shell-head">
      <div class="hx-shell-heading">
        <h1 class="hx-shell-title">New bot</h1>
      </div>
    </header>
    <div class="hx-page-scroll">
      <div class="hx-page-col">
        <section class="hx-page-section">
          <div>
            <h2>Identity</h2>
            <p>How the bot appears in chats and mentions.</p>
          </div>
          <div class="hx-fields">
            <div>
              <span class="hx-avatar hx-avatar--pg hx-avatar--xl" data-state="static" aria-hidden="true">
                <!-- penguin -->
              </span>
              <div>
                <button type="button" class="hx-btn hx-btn--outline">Edit avatar</button>
                <button type="button" class="hx-btn hx-btn--ghost">Shuffle</button>
              </div>
            </div>
            <div class="hx-fields hx-fields--tight">
              <label class="hx-field">
                <span class="hx-label">Name</span>
                <input class="hx-input" value="Triage" placeholder="For example Triage" autocomplete="off" aria-describedby="handle-msg" aria-invalid="false">
              </label>
              <div id="handle-msg" aria-live="polite">
                <div class="hx-handle"><svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="var(--state-done)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 6.5l2.3 2.3 4.7-5.3"></path></svg><code>@triage</code> is free</div>
              </div>
            </div>
            <label class="hx-field">
              <span class="hx-label">What should it do?</span>
              <textarea class="hx-textarea" rows="4" placeholder="For example: Sort new issues, label them and hand them to the right bot."></textarea>
              <span class="hx-hint">This becomes the start of its instructions. You can change it at any time.</span>
            </label>
          </div>
        </section>
        <section class="hx-page-section">
          <div>
            <h2>Where it runs</h2>
            <p>The bot works on one of your machines and only sees its own workspace there.</p>
          </div>
          <div class="hx-fields">
            <div class="hx-field">
              <span class="hx-label" id="mach-lbl">Machine</span>
              <div class="hx-options" role="radiogroup" aria-labelledby="mach-lbl">
                <button type="button" role="radio" class="hx-option" aria-checked="false">
                  <span class="hx-dot" data-on="true" aria-hidden="true"></span>
                  <span class="hx-option-text">
                    <b>studio-mac</b>
                    <span>macOS · 3 bots</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
                <button type="button" role="radio" class="hx-option" aria-checked="true">
                  <span class="hx-dot" data-on="true" aria-hidden="true"></span>
                  <span class="hx-option-text">
                    <b>build-box</b>
                    <span>Linux · 2 bots</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
                <button type="button" role="radio" class="hx-option" aria-checked="false">
                  <span class="hx-dot" data-on="false" aria-hidden="true"></span>
                  <span class="hx-option-text">
                    <b>laptop</b>
                    <span>macOS · offline since 09:40</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
              </div>
            </div>
            <div class="hx-field">
              <span class="hx-label" id="har-lbl">Harness</span>
              <div class="hx-options hx-grid-3" role="radiogroup" aria-labelledby="har-lbl">
                <button type="button" role="radio" class="hx-option" aria-checked="false" aria-disabled="false">
                  <span class="hx-option-text">
                    <b>Claude Code</b>
                    <span>Signed in</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
                <button type="button" role="radio" class="hx-option" aria-checked="true" aria-disabled="false">
                  <span class="hx-option-text">
                    <b>Codex</b>
                    <span>Not signed in</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
                <button type="button" role="radio" class="hx-option" aria-checked="false" aria-disabled="true">
                  <span class="hx-option-text">
                    <b>Cursor</b>
                    <span>Not installed</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
              </div>
            </div>
            <div class="hx-callout hx-callout--warn" role="status">
              <div><b>Codex is not signed in on build-box.</b> Sign in there once. The bot uses your own subscription and starts after that.</div>
              <div class="hx-code">
                <div class="hx-code-head">
                  <span>On build-box</span>
                  <button type="button" class="hx-btn hx-btn--ghost hx-btn--sm">Copy</button>
                </div>
                <pre><span class="t-prompt">$</span> codex login</pre>
              </div>
            </div>
            <p class="hx-hint">Cursor is not installed on build-box. <a href="#" class="hx-link">How to install a harness</a></p>
            <p class="hx-hint">Workspace: <span>~/pulk/bots/triage</span> on build-box, a git repository of its own.</p>
          </div>
        </section>
        <section class="hx-page-section">
          <div>
            <h2>Defaults</h2>
            <p>What a new session starts with. You can switch these in the chat at any time.</p>
          </div>
          <div class="hx-fields">
            <div class="hx-grid-3">
              <div class="hx-field">
                <span class="hx-label" aria-hidden="true">Model</span>
                <select class="hx-select" value="GPT-5" aria-label="Model">
                  <option>GPT-5 Codex</option>
                  <option selected>GPT-5</option>
                  <option>GPT-5 mini</option>
                </select>
              </div>
              <div class="hx-field">
                <span class="hx-label" aria-hidden="true">Effort</span>
                <select class="hx-select" value="Medium" aria-label="Effort">
                  <option>Low</option>
                  <option selected>Medium</option>
                  <option>High</option>
                </select>
              </div>
              <div class="hx-field">
                <span class="hx-label" aria-hidden="true">Permissions</span>
                <select class="hx-select" value="Read only" aria-label="Permissions">
                  <option selected>Read only</option>
                  <option>Auto in workspace</option>
                  <option>Full access</option>
                </select>
              </div>
            </div>
          </div>
        </section>
        <section class="hx-page-section">
          <div>
            <h2>Skills</h2>
            <p>Skills the bot may use. They come from the machine and from installed plugins.</p>
          </div>
          <div class="hx-fields">
            <div class="hx-items">
              <button type="button" role="checkbox" aria-checked="false" class="hx-item hx-check-row">
                <span class="hx-checkbox" aria-hidden="true"></span>
                <span>
                  <span>reviewing-changes</span>
                  <span>Review a diff and write one report with proof</span>
                </span>
              </button>
              <button type="button" role="checkbox" aria-checked="false" class="hx-item hx-check-row">
                <span class="hx-checkbox" aria-hidden="true"></span>
                <span>
                  <span>cutting-releases</span>
                  <span>Release workflow from version bump to install</span>
                </span>
              </button>
              <button type="button" role="checkbox" aria-checked="false" class="hx-item hx-check-row">
                <span class="hx-checkbox" aria-hidden="true"></span>
                <span>
                  <span>triaging-issues</span>
                  <span>Triage open issues against the code</span>
                </span>
              </button>
              <button type="button" role="checkbox" aria-checked="false" class="hx-item hx-check-row">
                <span class="hx-checkbox" aria-hidden="true"></span>
                <span>
                  <span>frontend-design <span class="hx-badge hx-badge--outline">Plugin</span></span>
                  <span>Distinctive UI design</span>
                </span>
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
    <div class="hx-page-foot">
      <div class="hx-page-col">
        <span class="hx-page-foot-note">You can change everything later.</span>
        <button type="button" class="hx-btn hx-btn--outline">Cancel</button>
        <button type="button" class="hx-btn">Create bot</button>
      </div>
    </div>
  </div>
  ```

## New bot – machine offline

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** As "New bot – filled in", with the offline machine laptop selected; Codex and Cursor read "Not installed" and are disabled. Below the harness cards a warning callout: "laptop is offline since 09:40." in bold and "You can create the bot now. It starts as soon as the machine is back." The hints name laptop.
- **Transitions:**
  - "Create bot" → creates the bot; it starts when laptop is back
  - Another machine → the callout goes

- **Copy:**

  | English                                                                        | German                                                                                      |
  | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
  | New bot                                                                        | Neuer Bot                                                                                   |
  | Identity                                                                       | Identität                                                                                   |
  | How the bot appears in chats and mentions.                                     | Wie der Bot in Chats und Erwähnungen erscheint.                                             |
  | Edit avatar                                                                    | Avatar bearbeiten                                                                           |
  | Shuffle                                                                        | Mischen                                                                                     |
  | Name                                                                           | Name                                                                                        |
  | For example Triage                                                             | Zum Beispiel Triage                                                                         |
  | @triage                                                                        | @triage                                                                                     |
  | is free                                                                        | ist frei                                                                                    |
  | What should it do?                                                             | Was soll er tun?                                                                            |
  | For example: Sort new issues, label them and hand them to the right bot.       | Zum Beispiel: Neue Issues sortieren, labeln und an den richtigen Bot geben.                 |
  | This becomes the start of its instructions. You can change it at any time.     | Das wird der Anfang seiner Anweisungen. Du kannst es jederzeit ändern.                      |
  | Where it runs                                                                  | Wo er läuft                                                                                 |
  | The bot works on one of your machines and only sees its own workspace there.   | Der Bot arbeitet auf einer deiner Maschinen und sieht dort nur seinen eigenen Workspace.    |
  | Machine                                                                        | Maschine                                                                                    |
  | studio-mac                                                                     | studio-mac                                                                                  |
  | macOS · 3 bots                                                                 | macOS · 3 Bots                                                                              |
  | build-box                                                                      | build-box                                                                                   |
  | Linux · 2 bots                                                                 | Linux · 2 Bots                                                                              |
  | laptop                                                                         | laptop                                                                                      |
  | macOS · offline since 09:40                                                    | macOS · offline seit 09:40                                                                  |
  | Harness                                                                        | Harness                                                                                     |
  | Claude Code                                                                    | Claude Code                                                                                 |
  | Signed in                                                                      | Angemeldet                                                                                  |
  | Codex                                                                          | Codex                                                                                       |
  | Not installed                                                                  | Nicht installiert                                                                           |
  | Cursor                                                                         | Cursor                                                                                      |
  | laptop is offline since 09:40.                                                 | laptop ist seit 09:40 offline.                                                              |
  | You can create the bot now. It starts as soon as the machine is back.          | Du kannst den Bot jetzt erstellen. Er startet, sobald die Maschine wieder da ist.           |
  | Codex and Cursor are not installed on laptop.                                  | Codex und Cursor sind auf laptop nicht installiert.                                         |
  | How to install a harness                                                       | So installierst du einen Harness                                                            |
  | Workspace:                                                                     | Workspace:                                                                                  |
  | ~/pulk/bots/triage                                                             | ~/pulk/bots/triage                                                                          |
  | on laptop, a git repository of its own.                                        | auf laptop, ein eigenes Git-Repository.                                                     |
  | Defaults                                                                       | Standards                                                                                   |
  | What a new session starts with. You can switch these in the chat at any time.  | Womit eine neue Session startet. Du kannst das jederzeit im Chat umstellen.                 |
  | Model                                                                          | Modell                                                                                      |
  | Opus                                                                           | Opus                                                                                        |
  | Sonnet                                                                         | Sonnet                                                                                      |
  | Haiku                                                                          | Haiku                                                                                       |
  | Effort                                                                         | Effort                                                                                      |
  | Low                                                                            | Niedrig                                                                                     |
  | Medium                                                                         | Mittel                                                                                      |
  | High                                                                           | Hoch                                                                                        |
  | Permissions                                                                    | Rechte                                                                                      |
  | Always ask                                                                     | Immer fragen                                                                                |
  | Auto-accept edits                                                              | Änderungen automatisch annehmen                                                             |
  | Plan only                                                                      | Nur planen                                                                                  |
  | Allow everything                                                               | Alles erlauben                                                                              |
  | Skills                                                                         | Skills                                                                                      |
  | Skills the bot may use. They come from the machine and from installed plugins. | Skills, die der Bot nutzen darf. Sie kommen von der Maschine und aus installierten Plugins. |
  | reviewing-changes                                                              | reviewing-changes                                                                           |
  | Review a diff and write one report with proof                                  | Diff prüfen und einen Bericht mit Belegen schreiben                                         |
  | cutting-releases                                                               | cutting-releases                                                                            |
  | Release workflow from version bump to install                                  | Release-Ablauf von der Versionsanhebung bis zur Installation                                |
  | triaging-issues                                                                | triaging-issues                                                                             |
  | Triage open issues against the code                                            | Offene Issues gegen den Code triagieren                                                     |
  | frontend-design                                                                | frontend-design                                                                             |
  | Plugin                                                                         | Plugin                                                                                      |
  | Distinctive UI design                                                          | Eigenständiges UI-Design                                                                    |
  | You can change everything later.                                               | Du kannst alles später ändern.                                                              |
  | Cancel                                                                         | Abbrechen                                                                                   |
  | Create bot                                                                     | Bot erstellen                                                                               |
  | Triage                                                                         | Triage                                                                                      |
  | Navigation                                                                     | Navigation                                                                                  |
  | pulk                                                                           | pulk                                                                                        |
  | Collapse navigation (⌘B)                                                       | Navigation einklappen (⌘B)                                                                  |
  | Search                                                                         | Suchen                                                                                      |
  | ⌘                                                                              | ⌘                                                                                           |
  | K                                                                              | K                                                                                           |
  | Needs you: 4 waiting                                                           | Braucht dich: 4 warten                                                                      |
  | Needs you, 4 waiting                                                           | Braucht dich, 4 warten                                                                      |
  | Needs you                                                                      | Braucht dich                                                                                |
  | 4                                                                              | 4                                                                                           |
  | Bots                                                                           | Bots                                                                                        |
  | Reviewer, needs approval                                                       | Reviewer, wartet auf Freigabe                                                               |
  | Reviewer                                                                       | Reviewer                                                                                    |
  | needs approval                                                                 | wartet auf Freigabe                                                                         |
  | Builder, working                                                               | Builder, arbeitet                                                                           |
  | Builder                                                                        | Builder                                                                                     |
  | working                                                                        | arbeitet                                                                                    |
  | Researcher, has a question                                                     | Researcher, hat eine Frage                                                                  |
  | Researcher                                                                     | Researcher                                                                                  |
  | has a question                                                                 | hat eine Frage                                                                              |
  | Inbox, ready                                                                   | Inbox, bereit                                                                               |
  | Inbox                                                                          | Inbox                                                                                       |
  | ready                                                                          | bereit                                                                                      |
  | Deploy, blocked                                                                | Deploy, blockiert                                                                           |
  | Deploy                                                                         | Deploy                                                                                      |
  | blocked                                                                        | blockiert                                                                                   |
  | +                                                                              | +                                                                                           |
  | Teams                                                                          | Teams                                                                                       |
  | Team release                                                                   | Team release                                                                                |
  | Re                                                                             | Re                                                                                          |
  | release                                                                        | release                                                                                     |
  | Team docs                                                                      | Team docs                                                                                   |
  | Do                                                                             | Do                                                                                          |
  | docs                                                                           | docs                                                                                        |
  | New team                                                                       | Neues Team                                                                                  |
  | Sam Example, account menu                                                      | Sam Example, Kontomenü                                                                      |
  | Sam Example                                                                    | Sam Example                                                                                 |
  | @sam                                                                           | @sam                                                                                        |

- **Markup:**

  ```html
  <div class="hx-shell-main">
    <header class="hx-shell-head">
      <div class="hx-shell-heading">
        <h1 class="hx-shell-title">New bot</h1>
      </div>
    </header>
    <div class="hx-page-scroll">
      <div class="hx-page-col">
        <section class="hx-page-section">
          <div>
            <h2>Identity</h2>
            <p>How the bot appears in chats and mentions.</p>
          </div>
          <div class="hx-fields">
            <div>
              <span class="hx-avatar hx-avatar--pg hx-avatar--xl" data-state="static" aria-hidden="true">
                <!-- penguin -->
              </span>
              <div>
                <button type="button" class="hx-btn hx-btn--outline">Edit avatar</button>
                <button type="button" class="hx-btn hx-btn--ghost">Shuffle</button>
              </div>
            </div>
            <div class="hx-fields hx-fields--tight">
              <label class="hx-field">
                <span class="hx-label">Name</span>
                <input class="hx-input" value="Triage" placeholder="For example Triage" autocomplete="off" aria-describedby="handle-msg" aria-invalid="false">
              </label>
              <div id="handle-msg" aria-live="polite">
                <div class="hx-handle"><svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="var(--state-done)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 6.5l2.3 2.3 4.7-5.3"></path></svg><code>@triage</code> is free</div>
              </div>
            </div>
            <label class="hx-field">
              <span class="hx-label">What should it do?</span>
              <textarea class="hx-textarea" rows="4" placeholder="For example: Sort new issues, label them and hand them to the right bot."></textarea>
              <span class="hx-hint">This becomes the start of its instructions. You can change it at any time.</span>
            </label>
          </div>
        </section>
        <section class="hx-page-section">
          <div>
            <h2>Where it runs</h2>
            <p>The bot works on one of your machines and only sees its own workspace there.</p>
          </div>
          <div class="hx-fields">
            <div class="hx-field">
              <span class="hx-label" id="mach-lbl">Machine</span>
              <div class="hx-options" role="radiogroup" aria-labelledby="mach-lbl">
                <button type="button" role="radio" class="hx-option" aria-checked="false">
                  <span class="hx-dot" data-on="true" aria-hidden="true"></span>
                  <span class="hx-option-text">
                    <b>studio-mac</b>
                    <span>macOS · 3 bots</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
                <button type="button" role="radio" class="hx-option" aria-checked="false">
                  <span class="hx-dot" data-on="true" aria-hidden="true"></span>
                  <span class="hx-option-text">
                    <b>build-box</b>
                    <span>Linux · 2 bots</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
                <button type="button" role="radio" class="hx-option" aria-checked="true">
                  <span class="hx-dot" data-on="false" aria-hidden="true"></span>
                  <span class="hx-option-text">
                    <b>laptop</b>
                    <span>macOS · offline since 09:40</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
              </div>
            </div>
            <div class="hx-field">
              <span class="hx-label" id="har-lbl">Harness</span>
              <div class="hx-options hx-grid-3" role="radiogroup" aria-labelledby="har-lbl">
                <button type="button" role="radio" class="hx-option" aria-checked="true" aria-disabled="false">
                  <span class="hx-option-text">
                    <b>Claude Code</b>
                    <span>Signed in</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
                <button type="button" role="radio" class="hx-option" aria-checked="false" aria-disabled="true">
                  <span class="hx-option-text">
                    <b>Codex</b>
                    <span>Not installed</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
                <button type="button" role="radio" class="hx-option" aria-checked="false" aria-disabled="true">
                  <span class="hx-option-text">
                    <b>Cursor</b>
                    <span>Not installed</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
              </div>
            </div>
            <div class="hx-callout hx-callout--warn" role="status">
              <div><b>laptop is offline since 09:40.</b> You can create the bot now. It starts as soon as the machine is back.</div>
            </div>
            <p class="hx-hint">Codex and Cursor are not installed on laptop. <a href="#" class="hx-link">How to install a harness</a></p>
            <p class="hx-hint">Workspace: <span>~/pulk/bots/triage</span> on laptop, a git repository of its own.</p>
          </div>
        </section>
        <section class="hx-page-section">
          <div>
            <h2>Defaults</h2>
            <p>What a new session starts with. You can switch these in the chat at any time.</p>
          </div>
          <div class="hx-fields">
            <div class="hx-grid-3">
              <div class="hx-field">
                <span class="hx-label" aria-hidden="true">Model</span>
                <select class="hx-select" value="Sonnet" aria-label="Model">
                  <option>Opus</option>
                  <option selected>Sonnet</option>
                  <option>Haiku</option>
                </select>
              </div>
              <div class="hx-field">
                <span class="hx-label" aria-hidden="true">Effort</span>
                <select class="hx-select" value="Medium" aria-label="Effort">
                  <option>Low</option>
                  <option selected>Medium</option>
                  <option>High</option>
                </select>
              </div>
              <div class="hx-field">
                <span class="hx-label" aria-hidden="true">Permissions</span>
                <select class="hx-select" value="Always ask" aria-label="Permissions">
                  <option selected>Always ask</option>
                  <option>Auto-accept edits</option>
                  <option>Plan only</option>
                  <option>Allow everything</option>
                </select>
              </div>
            </div>
          </div>
        </section>
        <section class="hx-page-section">
          <div>
            <h2>Skills</h2>
            <p>Skills the bot may use. They come from the machine and from installed plugins.</p>
          </div>
          <div class="hx-fields">
            <div class="hx-items">
              <button type="button" role="checkbox" aria-checked="false" class="hx-item hx-check-row">
                <span class="hx-checkbox" aria-hidden="true"></span>
                <span>
                  <span>reviewing-changes</span>
                  <span>Review a diff and write one report with proof</span>
                </span>
              </button>
              <button type="button" role="checkbox" aria-checked="false" class="hx-item hx-check-row">
                <span class="hx-checkbox" aria-hidden="true"></span>
                <span>
                  <span>cutting-releases</span>
                  <span>Release workflow from version bump to install</span>
                </span>
              </button>
              <button type="button" role="checkbox" aria-checked="false" class="hx-item hx-check-row">
                <span class="hx-checkbox" aria-hidden="true"></span>
                <span>
                  <span>triaging-issues</span>
                  <span>Triage open issues against the code</span>
                </span>
              </button>
              <button type="button" role="checkbox" aria-checked="false" class="hx-item hx-check-row">
                <span class="hx-checkbox" aria-hidden="true"></span>
                <span>
                  <span>frontend-design <span class="hx-badge hx-badge--outline">Plugin</span></span>
                  <span>Distinctive UI design</span>
                </span>
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
    <div class="hx-page-foot">
      <div class="hx-page-col">
        <span class="hx-page-foot-note">You can change everything later.</span>
        <button type="button" class="hx-btn hx-btn--outline">Cancel</button>
        <button type="button" class="hx-btn">Create bot</button>
      </div>
    </div>
  </div>
  ```

## New bot – creating

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** As "New bot – filled in", after "Create bot": the footer note is a status, "Setting up the workspace on studio-mac …"; "Cancel" is disabled and the primary button is busy and disabled, with the `thinking` mark and "Creating …".
- **Transitions:**
  - Created → the chat of the new bot ("Bot chat – new bot" in `chat.md`)
  - No answer in time → "New bot – could not create"

- **Copy:**

  | English                                                                        | German                                                                                      |
  | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
  | New bot                                                                        | Neuer Bot                                                                                   |
  | Identity                                                                       | Identität                                                                                   |
  | How the bot appears in chats and mentions.                                     | Wie der Bot in Chats und Erwähnungen erscheint.                                             |
  | Edit avatar                                                                    | Avatar bearbeiten                                                                           |
  | Shuffle                                                                        | Mischen                                                                                     |
  | Name                                                                           | Name                                                                                        |
  | For example Triage                                                             | Zum Beispiel Triage                                                                         |
  | @triage                                                                        | @triage                                                                                     |
  | is free                                                                        | ist frei                                                                                    |
  | What should it do?                                                             | Was soll er tun?                                                                            |
  | For example: Sort new issues, label them and hand them to the right bot.       | Zum Beispiel: Neue Issues sortieren, labeln und an den richtigen Bot geben.                 |
  | Sort new issues, label them and hand them to the right bot.                    | Neue Issues sortieren, labeln und an den richtigen Bot geben.                               |
  | This becomes the start of its instructions. You can change it at any time.     | Das wird der Anfang seiner Anweisungen. Du kannst es jederzeit ändern.                      |
  | Where it runs                                                                  | Wo er läuft                                                                                 |
  | The bot works on one of your machines and only sees its own workspace there.   | Der Bot arbeitet auf einer deiner Maschinen und sieht dort nur seinen eigenen Workspace.    |
  | Machine                                                                        | Maschine                                                                                    |
  | studio-mac                                                                     | studio-mac                                                                                  |
  | macOS · 3 bots                                                                 | macOS · 3 Bots                                                                              |
  | build-box                                                                      | build-box                                                                                   |
  | Linux · 2 bots                                                                 | Linux · 2 Bots                                                                              |
  | laptop                                                                         | laptop                                                                                      |
  | macOS · offline since 09:40                                                    | macOS · offline seit 09:40                                                                  |
  | Harness                                                                        | Harness                                                                                     |
  | Claude Code                                                                    | Claude Code                                                                                 |
  | Signed in                                                                      | Angemeldet                                                                                  |
  | Codex                                                                          | Codex                                                                                       |
  | Cursor                                                                         | Cursor                                                                                      |
  | Not installed                                                                  | Nicht installiert                                                                           |
  | Cursor is not installed on studio-mac.                                         | Cursor ist auf studio-mac nicht installiert.                                                |
  | How to install a harness                                                       | So installierst du einen Harness                                                            |
  | Workspace:                                                                     | Workspace:                                                                                  |
  | ~/pulk/bots/triage                                                             | ~/pulk/bots/triage                                                                          |
  | on studio-mac, a git repository of its own.                                    | auf studio-mac, ein eigenes Git-Repository.                                                 |
  | Defaults                                                                       | Standards                                                                                   |
  | What a new session starts with. You can switch these in the chat at any time.  | Womit eine neue Session startet. Du kannst das jederzeit im Chat umstellen.                 |
  | Model                                                                          | Modell                                                                                      |
  | Opus                                                                           | Opus                                                                                        |
  | Sonnet                                                                         | Sonnet                                                                                      |
  | Haiku                                                                          | Haiku                                                                                       |
  | Effort                                                                         | Effort                                                                                      |
  | Low                                                                            | Niedrig                                                                                     |
  | Medium                                                                         | Mittel                                                                                      |
  | High                                                                           | Hoch                                                                                        |
  | Permissions                                                                    | Rechte                                                                                      |
  | Always ask                                                                     | Immer fragen                                                                                |
  | Auto-accept edits                                                              | Änderungen automatisch annehmen                                                             |
  | Plan only                                                                      | Nur planen                                                                                  |
  | Allow everything                                                               | Alles erlauben                                                                              |
  | Skills                                                                         | Skills                                                                                      |
  | Skills the bot may use. They come from the machine and from installed plugins. | Skills, die der Bot nutzen darf. Sie kommen von der Maschine und aus installierten Plugins. |
  | reviewing-changes                                                              | reviewing-changes                                                                           |
  | Review a diff and write one report with proof                                  | Diff prüfen und einen Bericht mit Belegen schreiben                                         |
  | cutting-releases                                                               | cutting-releases                                                                            |
  | Release workflow from version bump to install                                  | Release-Ablauf von der Versionsanhebung bis zur Installation                                |
  | triaging-issues                                                                | triaging-issues                                                                             |
  | Triage open issues against the code                                            | Offene Issues gegen den Code triagieren                                                     |
  | frontend-design                                                                | frontend-design                                                                             |
  | Plugin                                                                         | Plugin                                                                                      |
  | Distinctive UI design                                                          | Eigenständiges UI-Design                                                                    |
  | Setting up the workspace on studio-mac …                                       | Workspace auf studio-mac wird eingerichtet …                                                |
  | Cancel                                                                         | Abbrechen                                                                                   |
  | Creating …                                                                     | Wird erstellt …                                                                             |
  | Triage                                                                         | Triage                                                                                      |
  | Navigation                                                                     | Navigation                                                                                  |
  | pulk                                                                           | pulk                                                                                        |
  | Collapse navigation (⌘B)                                                       | Navigation einklappen (⌘B)                                                                  |
  | Search                                                                         | Suchen                                                                                      |
  | ⌘                                                                              | ⌘                                                                                           |
  | K                                                                              | K                                                                                           |
  | Needs you: 4 waiting                                                           | Braucht dich: 4 warten                                                                      |
  | Needs you, 4 waiting                                                           | Braucht dich, 4 warten                                                                      |
  | Needs you                                                                      | Braucht dich                                                                                |
  | 4                                                                              | 4                                                                                           |
  | Bots                                                                           | Bots                                                                                        |
  | Reviewer, needs approval                                                       | Reviewer, wartet auf Freigabe                                                               |
  | Reviewer                                                                       | Reviewer                                                                                    |
  | needs approval                                                                 | wartet auf Freigabe                                                                         |
  | Builder, working                                                               | Builder, arbeitet                                                                           |
  | Builder                                                                        | Builder                                                                                     |
  | working                                                                        | arbeitet                                                                                    |
  | Researcher, has a question                                                     | Researcher, hat eine Frage                                                                  |
  | Researcher                                                                     | Researcher                                                                                  |
  | has a question                                                                 | hat eine Frage                                                                              |
  | Inbox, ready                                                                   | Inbox, bereit                                                                               |
  | Inbox                                                                          | Inbox                                                                                       |
  | ready                                                                          | bereit                                                                                      |
  | Deploy, blocked                                                                | Deploy, blockiert                                                                           |
  | Deploy                                                                         | Deploy                                                                                      |
  | blocked                                                                        | blockiert                                                                                   |
  | +                                                                              | +                                                                                           |
  | Teams                                                                          | Teams                                                                                       |
  | Team release                                                                   | Team release                                                                                |
  | Re                                                                             | Re                                                                                          |
  | release                                                                        | release                                                                                     |
  | Team docs                                                                      | Team docs                                                                                   |
  | Do                                                                             | Do                                                                                          |
  | docs                                                                           | docs                                                                                        |
  | New team                                                                       | Neues Team                                                                                  |
  | Sam Example, account menu                                                      | Sam Example, Kontomenü                                                                      |
  | Sam Example                                                                    | Sam Example                                                                                 |
  | @sam                                                                           | @sam                                                                                        |

- **Markup:**

  ```html
  <div class="hx-shell-main">
    <header class="hx-shell-head">
      <div class="hx-shell-heading">
        <h1 class="hx-shell-title">New bot</h1>
      </div>
    </header>
    <div class="hx-page-scroll">
      <div class="hx-page-col">
        <section class="hx-page-section">
          <div>
            <h2>Identity</h2>
            <p>How the bot appears in chats and mentions.</p>
          </div>
          <div class="hx-fields">
            <div>
              <span class="hx-avatar hx-avatar--pg hx-avatar--xl" data-state="static" aria-hidden="true">
                <!-- penguin -->
              </span>
              <div>
                <button type="button" class="hx-btn hx-btn--outline">Edit avatar</button>
                <button type="button" class="hx-btn hx-btn--ghost">Shuffle</button>
              </div>
            </div>
            <div class="hx-fields hx-fields--tight">
              <label class="hx-field">
                <span class="hx-label">Name</span>
                <input class="hx-input" value="Triage" placeholder="For example Triage" autocomplete="off" aria-describedby="handle-msg" aria-invalid="false">
              </label>
              <div id="handle-msg" aria-live="polite">
                <div class="hx-handle"><svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="var(--state-done)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 6.5l2.3 2.3 4.7-5.3"></path></svg><code>@triage</code> is free</div>
              </div>
            </div>
            <label class="hx-field">
              <span class="hx-label">What should it do?</span>
              <textarea class="hx-textarea" rows="4" placeholder="For example: Sort new issues, label them and hand them to the right bot.">Sort new issues, label them and hand them to the right bot.</textarea>
              <span class="hx-hint">This becomes the start of its instructions. You can change it at any time.</span>
            </label>
          </div>
        </section>
        <section class="hx-page-section">
          <div>
            <h2>Where it runs</h2>
            <p>The bot works on one of your machines and only sees its own workspace there.</p>
          </div>
          <div class="hx-fields">
            <div class="hx-field">
              <span class="hx-label" id="mach-lbl">Machine</span>
              <div class="hx-options" role="radiogroup" aria-labelledby="mach-lbl">
                <button type="button" role="radio" class="hx-option" aria-checked="true">
                  <span class="hx-dot" data-on="true" aria-hidden="true"></span>
                  <span class="hx-option-text">
                    <b>studio-mac</b>
                    <span>macOS · 3 bots</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
                <button type="button" role="radio" class="hx-option" aria-checked="false">
                  <span class="hx-dot" data-on="true" aria-hidden="true"></span>
                  <span class="hx-option-text">
                    <b>build-box</b>
                    <span>Linux · 2 bots</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
                <button type="button" role="radio" class="hx-option" aria-checked="false">
                  <span class="hx-dot" data-on="false" aria-hidden="true"></span>
                  <span class="hx-option-text">
                    <b>laptop</b>
                    <span>macOS · offline since 09:40</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
              </div>
            </div>
            <div class="hx-field">
              <span class="hx-label" id="har-lbl">Harness</span>
              <div class="hx-options hx-grid-3" role="radiogroup" aria-labelledby="har-lbl">
                <button type="button" role="radio" class="hx-option" aria-checked="true" aria-disabled="false">
                  <span class="hx-option-text">
                    <b>Claude Code</b>
                    <span>Signed in</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
                <button type="button" role="radio" class="hx-option" aria-checked="false" aria-disabled="false">
                  <span class="hx-option-text">
                    <b>Codex</b>
                    <span>Signed in</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
                <button type="button" role="radio" class="hx-option" aria-checked="false" aria-disabled="true">
                  <span class="hx-option-text">
                    <b>Cursor</b>
                    <span>Not installed</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
              </div>
            </div>
            <p class="hx-hint">Cursor is not installed on studio-mac. <a href="#" class="hx-link">How to install a harness</a></p>
            <p class="hx-hint">Workspace: <span>~/pulk/bots/triage</span> on studio-mac, a git repository of its own.</p>
          </div>
        </section>
        <section class="hx-page-section">
          <div>
            <h2>Defaults</h2>
            <p>What a new session starts with. You can switch these in the chat at any time.</p>
          </div>
          <div class="hx-fields">
            <div class="hx-grid-3">
              <div class="hx-field">
                <span class="hx-label" aria-hidden="true">Model</span>
                <select class="hx-select" value="Sonnet" aria-label="Model">
                  <option>Opus</option>
                  <option selected>Sonnet</option>
                  <option>Haiku</option>
                </select>
              </div>
              <div class="hx-field">
                <span class="hx-label" aria-hidden="true">Effort</span>
                <select class="hx-select" value="Medium" aria-label="Effort">
                  <option>Low</option>
                  <option selected>Medium</option>
                  <option>High</option>
                </select>
              </div>
              <div class="hx-field">
                <span class="hx-label" aria-hidden="true">Permissions</span>
                <select class="hx-select" value="Always ask" aria-label="Permissions">
                  <option selected>Always ask</option>
                  <option>Auto-accept edits</option>
                  <option>Plan only</option>
                  <option>Allow everything</option>
                </select>
              </div>
            </div>
          </div>
        </section>
        <section class="hx-page-section">
          <div>
            <h2>Skills</h2>
            <p>Skills the bot may use. They come from the machine and from installed plugins.</p>
          </div>
          <div class="hx-fields">
            <div class="hx-items">
              <button type="button" role="checkbox" aria-checked="false" class="hx-item hx-check-row">
                <span class="hx-checkbox" aria-hidden="true"></span>
                <span>
                  <span>reviewing-changes</span>
                  <span>Review a diff and write one report with proof</span>
                </span>
              </button>
              <button type="button" role="checkbox" aria-checked="false" class="hx-item hx-check-row">
                <span class="hx-checkbox" aria-hidden="true"></span>
                <span>
                  <span>cutting-releases</span>
                  <span>Release workflow from version bump to install</span>
                </span>
              </button>
              <button type="button" role="checkbox" aria-checked="false" class="hx-item hx-check-row">
                <span class="hx-checkbox" aria-hidden="true"></span>
                <span>
                  <span>triaging-issues</span>
                  <span>Triage open issues against the code</span>
                </span>
              </button>
              <button type="button" role="checkbox" aria-checked="false" class="hx-item hx-check-row">
                <span class="hx-checkbox" aria-hidden="true"></span>
                <span>
                  <span>frontend-design <span class="hx-badge hx-badge--outline">Plugin</span></span>
                  <span>Distinctive UI design</span>
                </span>
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
    <div class="hx-page-foot">
      <div class="hx-page-col">
        <span class="hx-page-foot-note" role="status">Setting up the workspace on studio-mac …</span>
        <button type="button" class="hx-btn hx-btn--outline" disabled>Cancel</button>
        <button type="button" class="hx-btn hx-btn--busy" disabled aria-busy="true"><span class="hx-mark" data-state="thinking" aria-hidden="true"></span>Creating …</button>
      </div>
    </div>
  </div>
  ```

## New bot – could not create

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** As "New bot – filled in", with an alert box (`hx-alert`) at the top of the page column: "The bot was not created." in bold, then the cause and that the entries are kept. The footer keeps the note and "Cancel"; the primary button reads "Try again".
- **Transitions:**
  - "Try again" → "New bot – creating"
  - "Cancel" → back to the page you came from

- **Copy:**

  | English                                                                                   | German                                                                                                     |
  | ----------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
  | New bot                                                                                   | Neuer Bot                                                                                                  |
  | The bot was not created.                                                                  | Der Bot wurde nicht erstellt.                                                                              |
  | studio-mac did not answer in time. Nothing was set up there. Your entries are still here. | studio-mac hat nicht rechtzeitig geantwortet. Dort wurde nichts eingerichtet. Deine Eingaben sind noch da. |
  | Identity                                                                                  | Identität                                                                                                  |
  | How the bot appears in chats and mentions.                                                | Wie der Bot in Chats und Erwähnungen erscheint.                                                            |
  | Edit avatar                                                                               | Avatar bearbeiten                                                                                          |
  | Shuffle                                                                                   | Mischen                                                                                                    |
  | Name                                                                                      | Name                                                                                                       |
  | For example Triage                                                                        | Zum Beispiel Triage                                                                                        |
  | @triage                                                                                   | @triage                                                                                                    |
  | is free                                                                                   | ist frei                                                                                                   |
  | What should it do?                                                                        | Was soll er tun?                                                                                           |
  | For example: Sort new issues, label them and hand them to the right bot.                  | Zum Beispiel: Neue Issues sortieren, labeln und an den richtigen Bot geben.                                |
  | Sort new issues, label them and hand them to the right bot.                               | Neue Issues sortieren, labeln und an den richtigen Bot geben.                                              |
  | This becomes the start of its instructions. You can change it at any time.                | Das wird der Anfang seiner Anweisungen. Du kannst es jederzeit ändern.                                     |
  | Where it runs                                                                             | Wo er läuft                                                                                                |
  | The bot works on one of your machines and only sees its own workspace there.              | Der Bot arbeitet auf einer deiner Maschinen und sieht dort nur seinen eigenen Workspace.                   |
  | Machine                                                                                   | Maschine                                                                                                   |
  | studio-mac                                                                                | studio-mac                                                                                                 |
  | macOS · 3 bots                                                                            | macOS · 3 Bots                                                                                             |
  | build-box                                                                                 | build-box                                                                                                  |
  | Linux · 2 bots                                                                            | Linux · 2 Bots                                                                                             |
  | laptop                                                                                    | laptop                                                                                                     |
  | macOS · offline since 09:40                                                               | macOS · offline seit 09:40                                                                                 |
  | Harness                                                                                   | Harness                                                                                                    |
  | Claude Code                                                                               | Claude Code                                                                                                |
  | Signed in                                                                                 | Angemeldet                                                                                                 |
  | Codex                                                                                     | Codex                                                                                                      |
  | Cursor                                                                                    | Cursor                                                                                                     |
  | Not installed                                                                             | Nicht installiert                                                                                          |
  | Cursor is not installed on studio-mac.                                                    | Cursor ist auf studio-mac nicht installiert.                                                               |
  | How to install a harness                                                                  | So installierst du einen Harness                                                                           |
  | Workspace:                                                                                | Workspace:                                                                                                 |
  | ~/pulk/bots/triage                                                                        | ~/pulk/bots/triage                                                                                         |
  | on studio-mac, a git repository of its own.                                               | auf studio-mac, ein eigenes Git-Repository.                                                                |
  | Defaults                                                                                  | Standards                                                                                                  |
  | What a new session starts with. You can switch these in the chat at any time.             | Womit eine neue Session startet. Du kannst das jederzeit im Chat umstellen.                                |
  | Model                                                                                     | Modell                                                                                                     |
  | Opus                                                                                      | Opus                                                                                                       |
  | Sonnet                                                                                    | Sonnet                                                                                                     |
  | Haiku                                                                                     | Haiku                                                                                                      |
  | Effort                                                                                    | Effort                                                                                                     |
  | Low                                                                                       | Niedrig                                                                                                    |
  | Medium                                                                                    | Mittel                                                                                                     |
  | High                                                                                      | Hoch                                                                                                       |
  | Permissions                                                                               | Rechte                                                                                                     |
  | Always ask                                                                                | Immer fragen                                                                                               |
  | Auto-accept edits                                                                         | Änderungen automatisch annehmen                                                                            |
  | Plan only                                                                                 | Nur planen                                                                                                 |
  | Allow everything                                                                          | Alles erlauben                                                                                             |
  | Skills                                                                                    | Skills                                                                                                     |
  | Skills the bot may use. They come from the machine and from installed plugins.            | Skills, die der Bot nutzen darf. Sie kommen von der Maschine und aus installierten Plugins.                |
  | reviewing-changes                                                                         | reviewing-changes                                                                                          |
  | Review a diff and write one report with proof                                             | Diff prüfen und einen Bericht mit Belegen schreiben                                                        |
  | cutting-releases                                                                          | cutting-releases                                                                                           |
  | Release workflow from version bump to install                                             | Release-Ablauf von der Versionsanhebung bis zur Installation                                               |
  | triaging-issues                                                                           | triaging-issues                                                                                            |
  | Triage open issues against the code                                                       | Offene Issues gegen den Code triagieren                                                                    |
  | frontend-design                                                                           | frontend-design                                                                                            |
  | Plugin                                                                                    | Plugin                                                                                                     |
  | Distinctive UI design                                                                     | Eigenständiges UI-Design                                                                                   |
  | Cancel                                                                                    | Abbrechen                                                                                                  |
  | Try again                                                                                 | Erneut versuchen                                                                                           |
  | Triage                                                                                    | Triage                                                                                                     |
  | Navigation                                                                                | Navigation                                                                                                 |
  | pulk                                                                                      | pulk                                                                                                       |
  | Collapse navigation (⌘B)                                                                  | Navigation einklappen (⌘B)                                                                                 |
  | Search                                                                                    | Suchen                                                                                                     |
  | ⌘                                                                                         | ⌘                                                                                                          |
  | K                                                                                         | K                                                                                                          |
  | Needs you: 4 waiting                                                                      | Braucht dich: 4 warten                                                                                     |
  | Needs you, 4 waiting                                                                      | Braucht dich, 4 warten                                                                                     |
  | Needs you                                                                                 | Braucht dich                                                                                               |
  | 4                                                                                         | 4                                                                                                          |
  | Bots                                                                                      | Bots                                                                                                       |
  | Reviewer, needs approval                                                                  | Reviewer, wartet auf Freigabe                                                                              |
  | Reviewer                                                                                  | Reviewer                                                                                                   |
  | needs approval                                                                            | wartet auf Freigabe                                                                                        |
  | Builder, working                                                                          | Builder, arbeitet                                                                                          |
  | Builder                                                                                   | Builder                                                                                                    |
  | working                                                                                   | arbeitet                                                                                                   |
  | Researcher, has a question                                                                | Researcher, hat eine Frage                                                                                 |
  | Researcher                                                                                | Researcher                                                                                                 |
  | has a question                                                                            | hat eine Frage                                                                                             |
  | Inbox, ready                                                                              | Inbox, bereit                                                                                              |
  | Inbox                                                                                     | Inbox                                                                                                      |
  | ready                                                                                     | bereit                                                                                                     |
  | Deploy, blocked                                                                           | Deploy, blockiert                                                                                          |
  | Deploy                                                                                    | Deploy                                                                                                     |
  | blocked                                                                                   | blockiert                                                                                                  |
  | +                                                                                         | +                                                                                                          |
  | Teams                                                                                     | Teams                                                                                                      |
  | Team release                                                                              | Team release                                                                                               |
  | Re                                                                                        | Re                                                                                                         |
  | release                                                                                   | release                                                                                                    |
  | Team docs                                                                                 | Team docs                                                                                                  |
  | Do                                                                                        | Do                                                                                                         |
  | docs                                                                                      | docs                                                                                                       |
  | New team                                                                                  | Neues Team                                                                                                 |
  | Sam Example, account menu                                                                 | Sam Example, Kontomenü                                                                                     |
  | Sam Example                                                                               | Sam Example                                                                                                |
  | @sam                                                                                      | @sam                                                                                                       |

- **Markup:**

  ```html
  <div class="hx-shell-main">
    <header class="hx-shell-head">
      <div class="hx-shell-heading">
        <h1 class="hx-shell-title">New bot</h1>
      </div>
    </header>
    <div class="hx-page-scroll">
      <div class="hx-page-col">
        <div class="hx-alert" role="alert">
          <div><b>The bot was not created.</b> studio-mac did not answer in time. Nothing was set up there. Your entries are still here.</div>
        </div>
        <section class="hx-page-section">
          <div>
            <h2>Identity</h2>
            <p>How the bot appears in chats and mentions.</p>
          </div>
          <div class="hx-fields">
            <div>
              <span class="hx-avatar hx-avatar--pg hx-avatar--xl" data-state="static" aria-hidden="true">
                <!-- penguin -->
              </span>
              <div>
                <button type="button" class="hx-btn hx-btn--outline">Edit avatar</button>
                <button type="button" class="hx-btn hx-btn--ghost">Shuffle</button>
              </div>
            </div>
            <div class="hx-fields hx-fields--tight">
              <label class="hx-field">
                <span class="hx-label">Name</span>
                <input class="hx-input" value="Triage" placeholder="For example Triage" autocomplete="off" aria-describedby="handle-msg" aria-invalid="false">
              </label>
              <div id="handle-msg" aria-live="polite">
                <div class="hx-handle"><svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="var(--state-done)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 6.5l2.3 2.3 4.7-5.3"></path></svg><code>@triage</code> is free</div>
              </div>
            </div>
            <label class="hx-field">
              <span class="hx-label">What should it do?</span>
              <textarea class="hx-textarea" rows="4" placeholder="For example: Sort new issues, label them and hand them to the right bot.">Sort new issues, label them and hand them to the right bot.</textarea>
              <span class="hx-hint">This becomes the start of its instructions. You can change it at any time.</span>
            </label>
          </div>
        </section>
        <section class="hx-page-section">
          <div>
            <h2>Where it runs</h2>
            <p>The bot works on one of your machines and only sees its own workspace there.</p>
          </div>
          <div class="hx-fields">
            <div class="hx-field">
              <span class="hx-label" id="mach-lbl">Machine</span>
              <div class="hx-options" role="radiogroup" aria-labelledby="mach-lbl">
                <button type="button" role="radio" class="hx-option" aria-checked="true">
                  <span class="hx-dot" data-on="true" aria-hidden="true"></span>
                  <span class="hx-option-text">
                    <b>studio-mac</b>
                    <span>macOS · 3 bots</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
                <button type="button" role="radio" class="hx-option" aria-checked="false">
                  <span class="hx-dot" data-on="true" aria-hidden="true"></span>
                  <span class="hx-option-text">
                    <b>build-box</b>
                    <span>Linux · 2 bots</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
                <button type="button" role="radio" class="hx-option" aria-checked="false">
                  <span class="hx-dot" data-on="false" aria-hidden="true"></span>
                  <span class="hx-option-text">
                    <b>laptop</b>
                    <span>macOS · offline since 09:40</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
              </div>
            </div>
            <div class="hx-field">
              <span class="hx-label" id="har-lbl">Harness</span>
              <div class="hx-options hx-grid-3" role="radiogroup" aria-labelledby="har-lbl">
                <button type="button" role="radio" class="hx-option" aria-checked="true" aria-disabled="false">
                  <span class="hx-option-text">
                    <b>Claude Code</b>
                    <span>Signed in</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
                <button type="button" role="radio" class="hx-option" aria-checked="false" aria-disabled="false">
                  <span class="hx-option-text">
                    <b>Codex</b>
                    <span>Signed in</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
                <button type="button" role="radio" class="hx-option" aria-checked="false" aria-disabled="true">
                  <span class="hx-option-text">
                    <b>Cursor</b>
                    <span>Not installed</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
              </div>
            </div>
            <p class="hx-hint">Cursor is not installed on studio-mac. <a href="#" class="hx-link">How to install a harness</a></p>
            <p class="hx-hint">Workspace: <span>~/pulk/bots/triage</span> on studio-mac, a git repository of its own.</p>
          </div>
        </section>
        <section class="hx-page-section">
          <div>
            <h2>Defaults</h2>
            <p>What a new session starts with. You can switch these in the chat at any time.</p>
          </div>
          <div class="hx-fields">
            <div class="hx-grid-3">
              <div class="hx-field">
                <span class="hx-label" aria-hidden="true">Model</span>
                <select class="hx-select" value="Sonnet" aria-label="Model">
                  <option>Opus</option>
                  <option selected>Sonnet</option>
                  <option>Haiku</option>
                </select>
              </div>
              <div class="hx-field">
                <span class="hx-label" aria-hidden="true">Effort</span>
                <select class="hx-select" value="Medium" aria-label="Effort">
                  <option>Low</option>
                  <option selected>Medium</option>
                  <option>High</option>
                </select>
              </div>
              <div class="hx-field">
                <span class="hx-label" aria-hidden="true">Permissions</span>
                <select class="hx-select" value="Always ask" aria-label="Permissions">
                  <option selected>Always ask</option>
                  <option>Auto-accept edits</option>
                  <option>Plan only</option>
                  <option>Allow everything</option>
                </select>
              </div>
            </div>
          </div>
        </section>
        <section class="hx-page-section">
          <div>
            <h2>Skills</h2>
            <p>Skills the bot may use. They come from the machine and from installed plugins.</p>
          </div>
          <div class="hx-fields">
            <div class="hx-items">
              <button type="button" role="checkbox" aria-checked="false" class="hx-item hx-check-row">
                <span class="hx-checkbox" aria-hidden="true"></span>
                <span>
                  <span>reviewing-changes</span>
                  <span>Review a diff and write one report with proof</span>
                </span>
              </button>
              <button type="button" role="checkbox" aria-checked="false" class="hx-item hx-check-row">
                <span class="hx-checkbox" aria-hidden="true"></span>
                <span>
                  <span>cutting-releases</span>
                  <span>Release workflow from version bump to install</span>
                </span>
              </button>
              <button type="button" role="checkbox" aria-checked="false" class="hx-item hx-check-row">
                <span class="hx-checkbox" aria-hidden="true"></span>
                <span>
                  <span>triaging-issues</span>
                  <span>Triage open issues against the code</span>
                </span>
              </button>
              <button type="button" role="checkbox" aria-checked="false" class="hx-item hx-check-row">
                <span class="hx-checkbox" aria-hidden="true"></span>
                <span>
                  <span>frontend-design <span class="hx-badge hx-badge--outline">Plugin</span></span>
                  <span>Distinctive UI design</span>
                </span>
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
    <div class="hx-page-foot">
      <div class="hx-page-col">
        <button type="button" class="hx-btn hx-btn--outline">Cancel</button>
        <button type="button" class="hx-btn">Try again</button>
      </div>
    </div>
  </div>
  ```

## Bot settings – loading

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** The head holds a breadcrumb (`hx-crumb`): the link "Builder", a chevron and the title "Settings". The page column shows three skeleton sections (`hx-skel-section`, four bars each) as a status named "Loading". The footer has "Discard" and "Save changes", both disabled, and no note.
- **Transitions:**
  - Loaded → "Bot settings"
  - "Builder" in the breadcrumb → the bot chat

- **Copy:**

  | English                    | German                        |
  | -------------------------- | ----------------------------- |
  | Breadcrumb                 | Brotkrumen                    |
  | Builder                    | Builder                       |
  | Settings                   | Einstellungen                 |
  | Loading                    | Lädt                          |
  | Discard                    | Verwerfen                     |
  | Save changes               | Änderungen speichern          |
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
        <nav aria-label="Breadcrumb" class="hx-crumb">
          <a href="#">Builder</a>
          <span class="hx-icon" aria-hidden="true">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M4.5 3l3 3-3 3"></path>
            </svg>
          </span>
          <h1>Settings</h1>
        </nav>
      </div>
    </header>
    <div class="hx-page-scroll">
      <div class="hx-page-col">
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
          <div class="hx-skel-section" aria-hidden="true">
            <span class="hx-skel"></span>
            <span class="hx-skel"></span>
            <span class="hx-skel"></span>
            <span class="hx-skel"></span>
          </div>
        </div>
      </div>
    </div>
    <div class="hx-page-foot">
      <div class="hx-page-col">
        <button type="button" class="hx-btn hx-btn--outline" disabled>Discard</button>
        <button type="button" class="hx-btn" disabled>Save changes</button>
      </div>
    </div>
  </div>
  ```

## Bot settings

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** The head as in "Bot settings – loading". The form as in "New bot", filled with the bot "Builder": the identity section has only "Edit avatar"; the handle line reads "`@builder` · the handle cannot be changed later"; three skills are checked. A fifth section "Danger zone" holds two rows (`hx-danger`), each with a bold title and a sentence on the left and a button on the right: "Pause bot" (outline) and "Delete bot" (destructive). The footer note reads "Nothing changes until you save.", the buttons are "Discard" (outline) and "Save changes" (primary).
- **Transitions:**
  - "Builder" in the breadcrumb → the bot chat
  - Another machine → "Bot settings – other machine"
  - "Pause bot" → the bot pauses until you resume it
  - "Delete bot" → "Bot settings – delete"
  - "Save changes" → saves; "Discard" → restores the saved values

- **Copy:**

  | English                                                                           | German                                                                                      |
  | --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
  | Breadcrumb                                                                        | Brotkrumen                                                                                  |
  | Builder                                                                           | Builder                                                                                     |
  | Settings                                                                          | Einstellungen                                                                               |
  | Identity                                                                          | Identität                                                                                   |
  | How the bot appears in chats and mentions.                                        | Wie der Bot in Chats und Erwähnungen erscheint.                                             |
  | Edit avatar                                                                       | Avatar bearbeiten                                                                           |
  | Name                                                                              | Name                                                                                        |
  | For example Triage                                                                | Zum Beispiel Triage                                                                         |
  | @builder                                                                          | @builder                                                                                    |
  | · the handle cannot be changed later                                              | · das Handle lässt sich später nicht ändern                                                 |
  | What should it do?                                                                | Was soll er tun?                                                                            |
  | For example: Sort new issues, label them and hand them to the right bot.          | Zum Beispiel: Neue Issues sortieren, labeln und an den richtigen Bot geben.                 |
  | Implement changes in the pulk repositories, run the tests and open pull requests. | Änderungen in den pulk-Repositories umsetzen, die Tests ausführen und Pull Requests öffnen. |
  | This becomes the start of its instructions. You can change it at any time.        | Das wird der Anfang seiner Anweisungen. Du kannst es jederzeit ändern.                      |
  | Where it runs                                                                     | Wo er läuft                                                                                 |
  | The bot works on one of your machines and only sees its own workspace there.      | Der Bot arbeitet auf einer deiner Maschinen und sieht dort nur seinen eigenen Workspace.    |
  | Machine                                                                           | Maschine                                                                                    |
  | studio-mac                                                                        | studio-mac                                                                                  |
  | macOS · 3 bots                                                                    | macOS · 3 Bots                                                                              |
  | build-box                                                                         | build-box                                                                                   |
  | Linux · 2 bots                                                                    | Linux · 2 Bots                                                                              |
  | laptop                                                                            | laptop                                                                                      |
  | macOS · offline since 09:40                                                       | macOS · offline seit 09:40                                                                  |
  | Harness                                                                           | Harness                                                                                     |
  | Claude Code                                                                       | Claude Code                                                                                 |
  | Signed in                                                                         | Angemeldet                                                                                  |
  | Codex                                                                             | Codex                                                                                       |
  | Cursor                                                                            | Cursor                                                                                      |
  | Not installed                                                                     | Nicht installiert                                                                           |
  | Cursor is not installed on studio-mac.                                            | Cursor ist auf studio-mac nicht installiert.                                                |
  | How to install a harness                                                          | So installierst du einen Harness                                                            |
  | Workspace:                                                                        | Workspace:                                                                                  |
  | ~/pulk/bots/builder                                                               | ~/pulk/bots/builder                                                                         |
  | on studio-mac, a git repository of its own.                                       | auf studio-mac, ein eigenes Git-Repository.                                                 |
  | Defaults                                                                          | Standards                                                                                   |
  | What a new session starts with. You can switch these in the chat at any time.     | Womit eine neue Session startet. Du kannst das jederzeit im Chat umstellen.                 |
  | Model                                                                             | Modell                                                                                      |
  | Opus                                                                              | Opus                                                                                        |
  | Sonnet                                                                            | Sonnet                                                                                      |
  | Haiku                                                                             | Haiku                                                                                       |
  | Effort                                                                            | Effort                                                                                      |
  | Low                                                                               | Niedrig                                                                                     |
  | Medium                                                                            | Mittel                                                                                      |
  | High                                                                              | Hoch                                                                                        |
  | Permissions                                                                       | Rechte                                                                                      |
  | Always ask                                                                        | Immer fragen                                                                                |
  | Auto-accept edits                                                                 | Änderungen automatisch annehmen                                                             |
  | Plan only                                                                         | Nur planen                                                                                  |
  | Allow everything                                                                  | Alles erlauben                                                                              |
  | Skills                                                                            | Skills                                                                                      |
  | Skills the bot may use. They come from the machine and from installed plugins.    | Skills, die der Bot nutzen darf. Sie kommen von der Maschine und aus installierten Plugins. |
  | reviewing-changes                                                                 | reviewing-changes                                                                           |
  | Review a diff and write one report with proof                                     | Diff prüfen und einen Bericht mit Belegen schreiben                                         |
  | cutting-releases                                                                  | cutting-releases                                                                            |
  | Release workflow from version bump to install                                     | Release-Ablauf von der Versionsanhebung bis zur Installation                                |
  | triaging-issues                                                                   | triaging-issues                                                                             |
  | Triage open issues against the code                                               | Offene Issues gegen den Code triagieren                                                     |
  | frontend-design                                                                   | frontend-design                                                                             |
  | Plugin                                                                            | Plugin                                                                                      |
  | Distinctive UI design                                                             | Eigenständiges UI-Design                                                                    |
  | Danger zone                                                                       | Gefahrenbereich                                                                             |
  | Pause Builder                                                                     | Builder pausieren                                                                           |
  | It finishes nothing new and ignores mentions until you resume it.                 | Er beginnt nichts Neues und ignoriert Erwähnungen, bis du ihn fortsetzt.                    |
  | Pause bot                                                                         | Bot pausieren                                                                               |
  | Delete Builder                                                                    | Builder löschen                                                                             |
  | Removes the bot, its workspace and its memory from studio-mac.                    | Entfernt den Bot, seinen Workspace und seine Memory von studio-mac.                         |
  | Delete bot                                                                        | Bot löschen                                                                                 |
  | Nothing changes until you save.                                                   | Nichts ändert sich, bis du speicherst.                                                      |
  | Discard                                                                           | Verwerfen                                                                                   |
  | Save changes                                                                      | Änderungen speichern                                                                        |
  | Navigation                                                                        | Navigation                                                                                  |
  | pulk                                                                              | pulk                                                                                        |
  | Collapse navigation (⌘B)                                                          | Navigation einklappen (⌘B)                                                                  |
  | Search                                                                            | Suchen                                                                                      |
  | ⌘                                                                                 | ⌘                                                                                           |
  | K                                                                                 | K                                                                                           |
  | Needs you: 4 waiting                                                              | Braucht dich: 4 warten                                                                      |
  | Needs you, 4 waiting                                                              | Braucht dich, 4 warten                                                                      |
  | Needs you                                                                         | Braucht dich                                                                                |
  | 4                                                                                 | 4                                                                                           |
  | Bots                                                                              | Bots                                                                                        |
  | Reviewer, needs approval                                                          | Reviewer, wartet auf Freigabe                                                               |
  | Reviewer                                                                          | Reviewer                                                                                    |
  | needs approval                                                                    | wartet auf Freigabe                                                                         |
  | Builder, working                                                                  | Builder, arbeitet                                                                           |
  | working                                                                           | arbeitet                                                                                    |
  | Researcher, has a question                                                        | Researcher, hat eine Frage                                                                  |
  | Researcher                                                                        | Researcher                                                                                  |
  | has a question                                                                    | hat eine Frage                                                                              |
  | Inbox, ready                                                                      | Inbox, bereit                                                                               |
  | Inbox                                                                             | Inbox                                                                                       |
  | ready                                                                             | bereit                                                                                      |
  | Deploy, blocked                                                                   | Deploy, blockiert                                                                           |
  | Deploy                                                                            | Deploy                                                                                      |
  | blocked                                                                           | blockiert                                                                                   |
  | New bot                                                                           | Neuer Bot                                                                                   |
  | +                                                                                 | +                                                                                           |
  | Teams                                                                             | Teams                                                                                       |
  | Team release                                                                      | Team release                                                                                |
  | Re                                                                                | Re                                                                                          |
  | release                                                                           | release                                                                                     |
  | Team docs                                                                         | Team docs                                                                                   |
  | Do                                                                                | Do                                                                                          |
  | docs                                                                              | docs                                                                                        |
  | New team                                                                          | Neues Team                                                                                  |
  | Sam Example, account menu                                                         | Sam Example, Kontomenü                                                                      |
  | Sam Example                                                                       | Sam Example                                                                                 |
  | @sam                                                                              | @sam                                                                                        |

- **Markup:**

  ```html
  <div class="hx-shell-main">
    <header class="hx-shell-head">
      <div class="hx-shell-heading">
        <nav aria-label="Breadcrumb" class="hx-crumb">
          <a href="#">Builder</a>
          <span class="hx-icon" aria-hidden="true">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M4.5 3l3 3-3 3"></path>
            </svg>
          </span>
          <h1>Settings</h1>
        </nav>
      </div>
    </header>
    <div class="hx-page-scroll">
      <div class="hx-page-col">
        <section class="hx-page-section">
          <div>
            <h2>Identity</h2>
            <p>How the bot appears in chats and mentions.</p>
          </div>
          <div class="hx-fields">
            <div>
              <span class="hx-avatar hx-avatar--pg hx-avatar--xl" data-state="static" aria-hidden="true">
                <!-- penguin -->
              </span>
              <div>
                <button type="button" class="hx-btn hx-btn--outline">Edit avatar</button>
              </div>
            </div>
            <div class="hx-fields hx-fields--tight">
              <label class="hx-field">
                <span class="hx-label">Name</span>
                <input class="hx-input" value="Builder" placeholder="For example Triage" autocomplete="off" aria-describedby="handle-msg" aria-invalid="false">
              </label>
              <div id="handle-msg" aria-live="polite">
                <div class="hx-handle"><svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="var(--state-done)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 6.5l2.3 2.3 4.7-5.3"></path></svg><code>@builder</code> · the handle cannot be changed later</div>
              </div>
            </div>
            <label class="hx-field">
              <span class="hx-label">What should it do?</span>
              <textarea class="hx-textarea" rows="4" placeholder="For example: Sort new issues, label them and hand them to the right bot.">Implement changes in the pulk repositories, run the tests and open pull requests.</textarea>
              <span class="hx-hint">This becomes the start of its instructions. You can change it at any time.</span>
            </label>
          </div>
        </section>
        <section class="hx-page-section">
          <div>
            <h2>Where it runs</h2>
            <p>The bot works on one of your machines and only sees its own workspace there.</p>
          </div>
          <div class="hx-fields">
            <div class="hx-field">
              <span class="hx-label" id="mach-lbl">Machine</span>
              <div class="hx-options" role="radiogroup" aria-labelledby="mach-lbl">
                <button type="button" role="radio" class="hx-option" aria-checked="true">
                  <span class="hx-dot" data-on="true" aria-hidden="true"></span>
                  <span class="hx-option-text">
                    <b>studio-mac</b>
                    <span>macOS · 3 bots</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
                <button type="button" role="radio" class="hx-option" aria-checked="false">
                  <span class="hx-dot" data-on="true" aria-hidden="true"></span>
                  <span class="hx-option-text">
                    <b>build-box</b>
                    <span>Linux · 2 bots</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
                <button type="button" role="radio" class="hx-option" aria-checked="false">
                  <span class="hx-dot" data-on="false" aria-hidden="true"></span>
                  <span class="hx-option-text">
                    <b>laptop</b>
                    <span>macOS · offline since 09:40</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
              </div>
            </div>
            <div class="hx-field">
              <span class="hx-label" id="har-lbl">Harness</span>
              <div class="hx-options hx-grid-3" role="radiogroup" aria-labelledby="har-lbl">
                <button type="button" role="radio" class="hx-option" aria-checked="true" aria-disabled="false">
                  <span class="hx-option-text">
                    <b>Claude Code</b>
                    <span>Signed in</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
                <button type="button" role="radio" class="hx-option" aria-checked="false" aria-disabled="false">
                  <span class="hx-option-text">
                    <b>Codex</b>
                    <span>Signed in</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
                <button type="button" role="radio" class="hx-option" aria-checked="false" aria-disabled="true">
                  <span class="hx-option-text">
                    <b>Cursor</b>
                    <span>Not installed</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
              </div>
            </div>
            <p class="hx-hint">Cursor is not installed on studio-mac. <a href="#" class="hx-link">How to install a harness</a></p>
            <p class="hx-hint">Workspace: <span>~/pulk/bots/builder</span> on studio-mac, a git repository of its own.</p>
          </div>
        </section>
        <section class="hx-page-section">
          <div>
            <h2>Defaults</h2>
            <p>What a new session starts with. You can switch these in the chat at any time.</p>
          </div>
          <div class="hx-fields">
            <div class="hx-grid-3">
              <div class="hx-field">
                <span class="hx-label" aria-hidden="true">Model</span>
                <select class="hx-select" value="Sonnet" aria-label="Model">
                  <option>Opus</option>
                  <option selected>Sonnet</option>
                  <option>Haiku</option>
                </select>
              </div>
              <div class="hx-field">
                <span class="hx-label" aria-hidden="true">Effort</span>
                <select class="hx-select" value="Medium" aria-label="Effort">
                  <option>Low</option>
                  <option selected>Medium</option>
                  <option>High</option>
                </select>
              </div>
              <div class="hx-field">
                <span class="hx-label" aria-hidden="true">Permissions</span>
                <select class="hx-select" value="Always ask" aria-label="Permissions">
                  <option selected>Always ask</option>
                  <option>Auto-accept edits</option>
                  <option>Plan only</option>
                  <option>Allow everything</option>
                </select>
              </div>
            </div>
          </div>
        </section>
        <section class="hx-page-section">
          <div>
            <h2>Skills</h2>
            <p>Skills the bot may use. They come from the machine and from installed plugins.</p>
          </div>
          <div class="hx-fields">
            <div class="hx-items">
              <button type="button" role="checkbox" aria-checked="true" class="hx-item hx-check-row">
                <span class="hx-checkbox" aria-hidden="true"></span>
                <span>
                  <span>reviewing-changes</span>
                  <span>Review a diff and write one report with proof</span>
                </span>
              </button>
              <button type="button" role="checkbox" aria-checked="true" class="hx-item hx-check-row">
                <span class="hx-checkbox" aria-hidden="true"></span>
                <span>
                  <span>cutting-releases</span>
                  <span>Release workflow from version bump to install</span>
                </span>
              </button>
              <button type="button" role="checkbox" aria-checked="false" class="hx-item hx-check-row">
                <span class="hx-checkbox" aria-hidden="true"></span>
                <span>
                  <span>triaging-issues</span>
                  <span>Triage open issues against the code</span>
                </span>
              </button>
              <button type="button" role="checkbox" aria-checked="true" class="hx-item hx-check-row">
                <span class="hx-checkbox" aria-hidden="true"></span>
                <span>
                  <span>frontend-design <span class="hx-badge hx-badge--outline">Plugin</span></span>
                  <span>Distinctive UI design</span>
                </span>
              </button>
            </div>
          </div>
        </section>
        <section class="hx-page-section">
          <div>
            <h2>Danger zone</h2>
          </div>
          <div class="hx-fields">
            <div class="hx-danger">
              <div>
                <b>Pause Builder</b>
                <span>It finishes nothing new and ignores mentions until you resume it.</span>
              </div>
              <button type="button" class="hx-btn hx-btn--outline">Pause bot</button>
            </div>
            <div class="hx-danger">
              <div>
                <b>Delete Builder</b>
                <span>Removes the bot, its workspace and its memory from studio-mac.</span>
              </div>
              <button type="button" class="hx-btn hx-btn--destructive">Delete bot</button>
            </div>
          </div>
        </section>
      </div>
    </div>
    <div class="hx-page-foot">
      <div class="hx-page-col">
        <span class="hx-page-foot-note">Nothing changes until you save.</span>
        <button type="button" class="hx-btn hx-btn--outline">Discard</button>
        <button type="button" class="hx-btn">Save changes</button>
      </div>
    </div>
  </div>
  ```

## Bot settings – other machine

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** As "Bot settings", with build-box selected (Codex there "Not signed in"). Below the harness cards a warning callout: "The bot moves from studio-mac to build-box." in bold and what happens: the session restarts, the workspace is copied, running work stops. The hints name build-box.
- **Transitions:**
  - "Save changes" → moves the bot
  - "Discard" or studio-mac → "Bot settings"

- **Copy:**

  | English                                                                           | German                                                                                      |
  | --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
  | Breadcrumb                                                                        | Brotkrumen                                                                                  |
  | Builder                                                                           | Builder                                                                                     |
  | Settings                                                                          | Einstellungen                                                                               |
  | Identity                                                                          | Identität                                                                                   |
  | How the bot appears in chats and mentions.                                        | Wie der Bot in Chats und Erwähnungen erscheint.                                             |
  | Edit avatar                                                                       | Avatar bearbeiten                                                                           |
  | Name                                                                              | Name                                                                                        |
  | For example Triage                                                                | Zum Beispiel Triage                                                                         |
  | @builder                                                                          | @builder                                                                                    |
  | · the handle cannot be changed later                                              | · das Handle lässt sich später nicht ändern                                                 |
  | What should it do?                                                                | Was soll er tun?                                                                            |
  | For example: Sort new issues, label them and hand them to the right bot.          | Zum Beispiel: Neue Issues sortieren, labeln und an den richtigen Bot geben.                 |
  | Implement changes in the pulk repositories, run the tests and open pull requests. | Änderungen in den pulk-Repositories umsetzen, die Tests ausführen und Pull Requests öffnen. |
  | This becomes the start of its instructions. You can change it at any time.        | Das wird der Anfang seiner Anweisungen. Du kannst es jederzeit ändern.                      |
  | Where it runs                                                                     | Wo er läuft                                                                                 |
  | The bot works on one of your machines and only sees its own workspace there.      | Der Bot arbeitet auf einer deiner Maschinen und sieht dort nur seinen eigenen Workspace.    |
  | Machine                                                                           | Maschine                                                                                    |
  | studio-mac                                                                        | studio-mac                                                                                  |
  | macOS · 3 bots                                                                    | macOS · 3 Bots                                                                              |
  | build-box                                                                         | build-box                                                                                   |
  | Linux · 2 bots                                                                    | Linux · 2 Bots                                                                              |
  | laptop                                                                            | laptop                                                                                      |
  | macOS · offline since 09:40                                                       | macOS · offline seit 09:40                                                                  |
  | Harness                                                                           | Harness                                                                                     |
  | Claude Code                                                                       | Claude Code                                                                                 |
  | Signed in                                                                         | Angemeldet                                                                                  |
  | Codex                                                                             | Codex                                                                                       |
  | Not signed in                                                                     | Nicht angemeldet                                                                            |
  | Cursor                                                                            | Cursor                                                                                      |
  | Not installed                                                                     | Nicht installiert                                                                           |
  | The bot moves from studio-mac to build-box.                                       | Der Bot zieht von studio-mac auf build-box um.                                              |
  | Its session restarts there and its workspace is copied over. Running work stops.  | Seine Session startet dort neu, und sein Workspace wird kopiert. Laufende Arbeit stoppt.    |
  | Cursor is not installed on build-box.                                             | Cursor ist auf build-box nicht installiert.                                                 |
  | How to install a harness                                                          | So installierst du einen Harness                                                            |
  | Workspace:                                                                        | Workspace:                                                                                  |
  | ~/pulk/bots/builder                                                               | ~/pulk/bots/builder                                                                         |
  | on build-box, a git repository of its own.                                        | auf build-box, ein eigenes Git-Repository.                                                  |
  | Defaults                                                                          | Standards                                                                                   |
  | What a new session starts with. You can switch these in the chat at any time.     | Womit eine neue Session startet. Du kannst das jederzeit im Chat umstellen.                 |
  | Model                                                                             | Modell                                                                                      |
  | Opus                                                                              | Opus                                                                                        |
  | Sonnet                                                                            | Sonnet                                                                                      |
  | Haiku                                                                             | Haiku                                                                                       |
  | Effort                                                                            | Effort                                                                                      |
  | Low                                                                               | Niedrig                                                                                     |
  | Medium                                                                            | Mittel                                                                                      |
  | High                                                                              | Hoch                                                                                        |
  | Permissions                                                                       | Rechte                                                                                      |
  | Always ask                                                                        | Immer fragen                                                                                |
  | Auto-accept edits                                                                 | Änderungen automatisch annehmen                                                             |
  | Plan only                                                                         | Nur planen                                                                                  |
  | Allow everything                                                                  | Alles erlauben                                                                              |
  | Skills                                                                            | Skills                                                                                      |
  | Skills the bot may use. They come from the machine and from installed plugins.    | Skills, die der Bot nutzen darf. Sie kommen von der Maschine und aus installierten Plugins. |
  | reviewing-changes                                                                 | reviewing-changes                                                                           |
  | Review a diff and write one report with proof                                     | Diff prüfen und einen Bericht mit Belegen schreiben                                         |
  | cutting-releases                                                                  | cutting-releases                                                                            |
  | Release workflow from version bump to install                                     | Release-Ablauf von der Versionsanhebung bis zur Installation                                |
  | triaging-issues                                                                   | triaging-issues                                                                             |
  | Triage open issues against the code                                               | Offene Issues gegen den Code triagieren                                                     |
  | frontend-design                                                                   | frontend-design                                                                             |
  | Plugin                                                                            | Plugin                                                                                      |
  | Distinctive UI design                                                             | Eigenständiges UI-Design                                                                    |
  | Danger zone                                                                       | Gefahrenbereich                                                                             |
  | Pause Builder                                                                     | Builder pausieren                                                                           |
  | It finishes nothing new and ignores mentions until you resume it.                 | Er beginnt nichts Neues und ignoriert Erwähnungen, bis du ihn fortsetzt.                    |
  | Pause bot                                                                         | Bot pausieren                                                                               |
  | Delete Builder                                                                    | Builder löschen                                                                             |
  | Removes the bot, its workspace and its memory from studio-mac.                    | Entfernt den Bot, seinen Workspace und seine Memory von studio-mac.                         |
  | Delete bot                                                                        | Bot löschen                                                                                 |
  | Nothing changes until you save.                                                   | Nichts ändert sich, bis du speicherst.                                                      |
  | Discard                                                                           | Verwerfen                                                                                   |
  | Save changes                                                                      | Änderungen speichern                                                                        |
  | Navigation                                                                        | Navigation                                                                                  |
  | pulk                                                                              | pulk                                                                                        |
  | Collapse navigation (⌘B)                                                          | Navigation einklappen (⌘B)                                                                  |
  | Search                                                                            | Suchen                                                                                      |
  | ⌘                                                                                 | ⌘                                                                                           |
  | K                                                                                 | K                                                                                           |
  | Needs you: 4 waiting                                                              | Braucht dich: 4 warten                                                                      |
  | Needs you, 4 waiting                                                              | Braucht dich, 4 warten                                                                      |
  | Needs you                                                                         | Braucht dich                                                                                |
  | 4                                                                                 | 4                                                                                           |
  | Bots                                                                              | Bots                                                                                        |
  | Reviewer, needs approval                                                          | Reviewer, wartet auf Freigabe                                                               |
  | Reviewer                                                                          | Reviewer                                                                                    |
  | needs approval                                                                    | wartet auf Freigabe                                                                         |
  | Builder, working                                                                  | Builder, arbeitet                                                                           |
  | working                                                                           | arbeitet                                                                                    |
  | Researcher, has a question                                                        | Researcher, hat eine Frage                                                                  |
  | Researcher                                                                        | Researcher                                                                                  |
  | has a question                                                                    | hat eine Frage                                                                              |
  | Inbox, ready                                                                      | Inbox, bereit                                                                               |
  | Inbox                                                                             | Inbox                                                                                       |
  | ready                                                                             | bereit                                                                                      |
  | Deploy, blocked                                                                   | Deploy, blockiert                                                                           |
  | Deploy                                                                            | Deploy                                                                                      |
  | blocked                                                                           | blockiert                                                                                   |
  | New bot                                                                           | Neuer Bot                                                                                   |
  | +                                                                                 | +                                                                                           |
  | Teams                                                                             | Teams                                                                                       |
  | Team release                                                                      | Team release                                                                                |
  | Re                                                                                | Re                                                                                          |
  | release                                                                           | release                                                                                     |
  | Team docs                                                                         | Team docs                                                                                   |
  | Do                                                                                | Do                                                                                          |
  | docs                                                                              | docs                                                                                        |
  | New team                                                                          | Neues Team                                                                                  |
  | Sam Example, account menu                                                         | Sam Example, Kontomenü                                                                      |
  | Sam Example                                                                       | Sam Example                                                                                 |
  | @sam                                                                              | @sam                                                                                        |

- **Markup:**

  ```html
  <div class="hx-shell-main">
    <header class="hx-shell-head">
      <div class="hx-shell-heading">
        <nav aria-label="Breadcrumb" class="hx-crumb">
          <a href="#">Builder</a>
          <span class="hx-icon" aria-hidden="true">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M4.5 3l3 3-3 3"></path>
            </svg>
          </span>
          <h1>Settings</h1>
        </nav>
      </div>
    </header>
    <div class="hx-page-scroll">
      <div class="hx-page-col">
        <section class="hx-page-section">
          <div>
            <h2>Identity</h2>
            <p>How the bot appears in chats and mentions.</p>
          </div>
          <div class="hx-fields">
            <div>
              <span class="hx-avatar hx-avatar--pg hx-avatar--xl" data-state="static" aria-hidden="true">
                <!-- penguin -->
              </span>
              <div>
                <button type="button" class="hx-btn hx-btn--outline">Edit avatar</button>
              </div>
            </div>
            <div class="hx-fields hx-fields--tight">
              <label class="hx-field">
                <span class="hx-label">Name</span>
                <input class="hx-input" value="Builder" placeholder="For example Triage" autocomplete="off" aria-describedby="handle-msg" aria-invalid="false">
              </label>
              <div id="handle-msg" aria-live="polite">
                <div class="hx-handle"><svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="var(--state-done)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 6.5l2.3 2.3 4.7-5.3"></path></svg><code>@builder</code> · the handle cannot be changed later</div>
              </div>
            </div>
            <label class="hx-field">
              <span class="hx-label">What should it do?</span>
              <textarea class="hx-textarea" rows="4" placeholder="For example: Sort new issues, label them and hand them to the right bot.">Implement changes in the pulk repositories, run the tests and open pull requests.</textarea>
              <span class="hx-hint">This becomes the start of its instructions. You can change it at any time.</span>
            </label>
          </div>
        </section>
        <section class="hx-page-section">
          <div>
            <h2>Where it runs</h2>
            <p>The bot works on one of your machines and only sees its own workspace there.</p>
          </div>
          <div class="hx-fields">
            <div class="hx-field">
              <span class="hx-label" id="mach-lbl">Machine</span>
              <div class="hx-options" role="radiogroup" aria-labelledby="mach-lbl">
                <button type="button" role="radio" class="hx-option" aria-checked="false">
                  <span class="hx-dot" data-on="true" aria-hidden="true"></span>
                  <span class="hx-option-text">
                    <b>studio-mac</b>
                    <span>macOS · 3 bots</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
                <button type="button" role="radio" class="hx-option" aria-checked="true">
                  <span class="hx-dot" data-on="true" aria-hidden="true"></span>
                  <span class="hx-option-text">
                    <b>build-box</b>
                    <span>Linux · 2 bots</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
                <button type="button" role="radio" class="hx-option" aria-checked="false">
                  <span class="hx-dot" data-on="false" aria-hidden="true"></span>
                  <span class="hx-option-text">
                    <b>laptop</b>
                    <span>macOS · offline since 09:40</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
              </div>
            </div>
            <div class="hx-field">
              <span class="hx-label" id="har-lbl">Harness</span>
              <div class="hx-options hx-grid-3" role="radiogroup" aria-labelledby="har-lbl">
                <button type="button" role="radio" class="hx-option" aria-checked="true" aria-disabled="false">
                  <span class="hx-option-text">
                    <b>Claude Code</b>
                    <span>Signed in</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
                <button type="button" role="radio" class="hx-option" aria-checked="false" aria-disabled="false">
                  <span class="hx-option-text">
                    <b>Codex</b>
                    <span>Not signed in</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
                <button type="button" role="radio" class="hx-option" aria-checked="false" aria-disabled="true">
                  <span class="hx-option-text">
                    <b>Cursor</b>
                    <span>Not installed</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
              </div>
            </div>
            <div class="hx-callout hx-callout--warn" role="status">
              <div><b>The bot moves from studio-mac to build-box.</b> Its session restarts there and its workspace is copied over. Running work stops.</div>
            </div>
            <p class="hx-hint">Cursor is not installed on build-box. <a href="#" class="hx-link">How to install a harness</a></p>
            <p class="hx-hint">Workspace: <span>~/pulk/bots/builder</span> on build-box, a git repository of its own.</p>
          </div>
        </section>
        <section class="hx-page-section">
          <div>
            <h2>Defaults</h2>
            <p>What a new session starts with. You can switch these in the chat at any time.</p>
          </div>
          <div class="hx-fields">
            <div class="hx-grid-3">
              <div class="hx-field">
                <span class="hx-label" aria-hidden="true">Model</span>
                <select class="hx-select" value="Sonnet" aria-label="Model">
                  <option>Opus</option>
                  <option selected>Sonnet</option>
                  <option>Haiku</option>
                </select>
              </div>
              <div class="hx-field">
                <span class="hx-label" aria-hidden="true">Effort</span>
                <select class="hx-select" value="Medium" aria-label="Effort">
                  <option>Low</option>
                  <option selected>Medium</option>
                  <option>High</option>
                </select>
              </div>
              <div class="hx-field">
                <span class="hx-label" aria-hidden="true">Permissions</span>
                <select class="hx-select" value="Always ask" aria-label="Permissions">
                  <option selected>Always ask</option>
                  <option>Auto-accept edits</option>
                  <option>Plan only</option>
                  <option>Allow everything</option>
                </select>
              </div>
            </div>
          </div>
        </section>
        <section class="hx-page-section">
          <div>
            <h2>Skills</h2>
            <p>Skills the bot may use. They come from the machine and from installed plugins.</p>
          </div>
          <div class="hx-fields">
            <div class="hx-items">
              <button type="button" role="checkbox" aria-checked="true" class="hx-item hx-check-row">
                <span class="hx-checkbox" aria-hidden="true"></span>
                <span>
                  <span>reviewing-changes</span>
                  <span>Review a diff and write one report with proof</span>
                </span>
              </button>
              <button type="button" role="checkbox" aria-checked="true" class="hx-item hx-check-row">
                <span class="hx-checkbox" aria-hidden="true"></span>
                <span>
                  <span>cutting-releases</span>
                  <span>Release workflow from version bump to install</span>
                </span>
              </button>
              <button type="button" role="checkbox" aria-checked="false" class="hx-item hx-check-row">
                <span class="hx-checkbox" aria-hidden="true"></span>
                <span>
                  <span>triaging-issues</span>
                  <span>Triage open issues against the code</span>
                </span>
              </button>
              <button type="button" role="checkbox" aria-checked="true" class="hx-item hx-check-row">
                <span class="hx-checkbox" aria-hidden="true"></span>
                <span>
                  <span>frontend-design <span class="hx-badge hx-badge--outline">Plugin</span></span>
                  <span>Distinctive UI design</span>
                </span>
              </button>
            </div>
          </div>
        </section>
        <section class="hx-page-section">
          <div>
            <h2>Danger zone</h2>
          </div>
          <div class="hx-fields">
            <div class="hx-danger">
              <div>
                <b>Pause Builder</b>
                <span>It finishes nothing new and ignores mentions until you resume it.</span>
              </div>
              <button type="button" class="hx-btn hx-btn--outline">Pause bot</button>
            </div>
            <div class="hx-danger">
              <div>
                <b>Delete Builder</b>
                <span>Removes the bot, its workspace and its memory from studio-mac.</span>
              </div>
              <button type="button" class="hx-btn hx-btn--destructive">Delete bot</button>
            </div>
          </div>
        </section>
      </div>
    </div>
    <div class="hx-page-foot">
      <div class="hx-page-col">
        <span class="hx-page-foot-note">Nothing changes until you save.</span>
        <button type="button" class="hx-btn hx-btn--outline">Discard</button>
        <button type="button" class="hx-btn">Save changes</button>
      </div>
    </div>
  </div>
  ```

## Bot settings – delete

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** "Bot settings" under a dimmed layer with a centred alert dialog (`hx-dialog`, `role=alertdialog`): the title "Delete Builder?", a description of what is removed and what stays, a field "Type `builder` to confirm" (mono input, here "build" typed), and a footer with "Cancel" (outline) and "Delete bot" (destructive), disabled until the handle is typed exactly.
- **Transitions:**
  - Typing `builder` → enables "Delete bot"
  - "Delete bot" → deletes the bot and leaves the page
  - "Cancel" or `Esc` → "Bot settings"

- **Copy:**

  | English                                                                                                                             | German                                                                                                                                                       |
  | ----------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
  | Breadcrumb                                                                                                                          | Brotkrumen                                                                                                                                                   |
  | Builder                                                                                                                             | Builder                                                                                                                                                      |
  | Settings                                                                                                                            | Einstellungen                                                                                                                                                |
  | Identity                                                                                                                            | Identität                                                                                                                                                    |
  | How the bot appears in chats and mentions.                                                                                          | Wie der Bot in Chats und Erwähnungen erscheint.                                                                                                              |
  | Edit avatar                                                                                                                         | Avatar bearbeiten                                                                                                                                            |
  | Name                                                                                                                                | Name                                                                                                                                                         |
  | For example Triage                                                                                                                  | Zum Beispiel Triage                                                                                                                                          |
  | @builder                                                                                                                            | @builder                                                                                                                                                     |
  | · the handle cannot be changed later                                                                                                | · das Handle lässt sich später nicht ändern                                                                                                                  |
  | What should it do?                                                                                                                  | Was soll er tun?                                                                                                                                             |
  | For example: Sort new issues, label them and hand them to the right bot.                                                            | Zum Beispiel: Neue Issues sortieren, labeln und an den richtigen Bot geben.                                                                                  |
  | Implement changes in the pulk repositories, run the tests and open pull requests.                                                   | Änderungen in den pulk-Repositories umsetzen, die Tests ausführen und Pull Requests öffnen.                                                                  |
  | This becomes the start of its instructions. You can change it at any time.                                                          | Das wird der Anfang seiner Anweisungen. Du kannst es jederzeit ändern.                                                                                       |
  | Where it runs                                                                                                                       | Wo er läuft                                                                                                                                                  |
  | The bot works on one of your machines and only sees its own workspace there.                                                        | Der Bot arbeitet auf einer deiner Maschinen und sieht dort nur seinen eigenen Workspace.                                                                     |
  | Machine                                                                                                                             | Maschine                                                                                                                                                     |
  | studio-mac                                                                                                                          | studio-mac                                                                                                                                                   |
  | macOS · 3 bots                                                                                                                      | macOS · 3 Bots                                                                                                                                               |
  | build-box                                                                                                                           | build-box                                                                                                                                                    |
  | Linux · 2 bots                                                                                                                      | Linux · 2 Bots                                                                                                                                               |
  | laptop                                                                                                                              | laptop                                                                                                                                                       |
  | macOS · offline since 09:40                                                                                                         | macOS · offline seit 09:40                                                                                                                                   |
  | Harness                                                                                                                             | Harness                                                                                                                                                      |
  | Claude Code                                                                                                                         | Claude Code                                                                                                                                                  |
  | Signed in                                                                                                                           | Angemeldet                                                                                                                                                   |
  | Codex                                                                                                                               | Codex                                                                                                                                                        |
  | Cursor                                                                                                                              | Cursor                                                                                                                                                       |
  | Not installed                                                                                                                       | Nicht installiert                                                                                                                                            |
  | Cursor is not installed on studio-mac.                                                                                              | Cursor ist auf studio-mac nicht installiert.                                                                                                                 |
  | How to install a harness                                                                                                            | So installierst du einen Harness                                                                                                                             |
  | Workspace:                                                                                                                          | Workspace:                                                                                                                                                   |
  | ~/pulk/bots/builder                                                                                                                 | ~/pulk/bots/builder                                                                                                                                          |
  | on studio-mac, a git repository of its own.                                                                                         | auf studio-mac, ein eigenes Git-Repository.                                                                                                                  |
  | Defaults                                                                                                                            | Standards                                                                                                                                                    |
  | What a new session starts with. You can switch these in the chat at any time.                                                       | Womit eine neue Session startet. Du kannst das jederzeit im Chat umstellen.                                                                                  |
  | Model                                                                                                                               | Modell                                                                                                                                                       |
  | Opus                                                                                                                                | Opus                                                                                                                                                         |
  | Sonnet                                                                                                                              | Sonnet                                                                                                                                                       |
  | Haiku                                                                                                                               | Haiku                                                                                                                                                        |
  | Effort                                                                                                                              | Effort                                                                                                                                                       |
  | Low                                                                                                                                 | Niedrig                                                                                                                                                      |
  | Medium                                                                                                                              | Mittel                                                                                                                                                       |
  | High                                                                                                                                | Hoch                                                                                                                                                         |
  | Permissions                                                                                                                         | Rechte                                                                                                                                                       |
  | Always ask                                                                                                                          | Immer fragen                                                                                                                                                 |
  | Auto-accept edits                                                                                                                   | Änderungen automatisch annehmen                                                                                                                              |
  | Plan only                                                                                                                           | Nur planen                                                                                                                                                   |
  | Allow everything                                                                                                                    | Alles erlauben                                                                                                                                               |
  | Skills                                                                                                                              | Skills                                                                                                                                                       |
  | Skills the bot may use. They come from the machine and from installed plugins.                                                      | Skills, die der Bot nutzen darf. Sie kommen von der Maschine und aus installierten Plugins.                                                                  |
  | reviewing-changes                                                                                                                   | reviewing-changes                                                                                                                                            |
  | Review a diff and write one report with proof                                                                                       | Diff prüfen und einen Bericht mit Belegen schreiben                                                                                                          |
  | cutting-releases                                                                                                                    | cutting-releases                                                                                                                                             |
  | Release workflow from version bump to install                                                                                       | Release-Ablauf von der Versionsanhebung bis zur Installation                                                                                                 |
  | triaging-issues                                                                                                                     | triaging-issues                                                                                                                                              |
  | Triage open issues against the code                                                                                                 | Offene Issues gegen den Code triagieren                                                                                                                      |
  | frontend-design                                                                                                                     | frontend-design                                                                                                                                              |
  | Plugin                                                                                                                              | Plugin                                                                                                                                                       |
  | Distinctive UI design                                                                                                               | Eigenständiges UI-Design                                                                                                                                     |
  | Danger zone                                                                                                                         | Gefahrenbereich                                                                                                                                              |
  | Pause Builder                                                                                                                       | Builder pausieren                                                                                                                                            |
  | It finishes nothing new and ignores mentions until you resume it.                                                                   | Er beginnt nichts Neues und ignoriert Erwähnungen, bis du ihn fortsetzt.                                                                                     |
  | Pause bot                                                                                                                           | Bot pausieren                                                                                                                                                |
  | Delete Builder                                                                                                                      | Builder löschen                                                                                                                                              |
  | Removes the bot, its workspace and its memory from studio-mac.                                                                      | Entfernt den Bot, seinen Workspace und seine Memory von studio-mac.                                                                                          |
  | Delete bot                                                                                                                          | Bot löschen                                                                                                                                                  |
  | Nothing changes until you save.                                                                                                     | Nichts ändert sich, bis du speicherst.                                                                                                                       |
  | Discard                                                                                                                             | Verwerfen                                                                                                                                                    |
  | Save changes                                                                                                                        | Änderungen speichern                                                                                                                                         |
  | build                                                                                                                               | build                                                                                                                                                        |
  | Delete Builder?                                                                                                                     | Builder löschen?                                                                                                                                             |
  | This removes the bot, its workspace and its memory from studio-mac. Chats with Builder stay in your history. This cannot be undone. | Das entfernt den Bot, seinen Workspace und seine Memory von studio-mac. Chats mit Builder bleiben in deinem Verlauf. Das lässt sich nicht rückgängig machen. |
  | Type                                                                                                                                | Gib                                                                                                                                                          |
  | builder                                                                                                                             | builder                                                                                                                                                      |
  | to confirm                                                                                                                          | ein, um zu bestätigen                                                                                                                                        |
  | Cancel                                                                                                                              | Abbrechen                                                                                                                                                    |
  | Navigation                                                                                                                          | Navigation                                                                                                                                                   |
  | pulk                                                                                                                                | pulk                                                                                                                                                         |
  | Collapse navigation (⌘B)                                                                                                            | Navigation einklappen (⌘B)                                                                                                                                   |
  | Search                                                                                                                              | Suchen                                                                                                                                                       |
  | ⌘                                                                                                                                   | ⌘                                                                                                                                                            |
  | K                                                                                                                                   | K                                                                                                                                                            |
  | Needs you: 4 waiting                                                                                                                | Braucht dich: 4 warten                                                                                                                                       |
  | Needs you, 4 waiting                                                                                                                | Braucht dich, 4 warten                                                                                                                                       |
  | Needs you                                                                                                                           | Braucht dich                                                                                                                                                 |
  | 4                                                                                                                                   | 4                                                                                                                                                            |
  | Bots                                                                                                                                | Bots                                                                                                                                                         |
  | Reviewer, needs approval                                                                                                            | Reviewer, wartet auf Freigabe                                                                                                                                |
  | Reviewer                                                                                                                            | Reviewer                                                                                                                                                     |
  | needs approval                                                                                                                      | wartet auf Freigabe                                                                                                                                          |
  | Builder, working                                                                                                                    | Builder, arbeitet                                                                                                                                            |
  | working                                                                                                                             | arbeitet                                                                                                                                                     |
  | Researcher, has a question                                                                                                          | Researcher, hat eine Frage                                                                                                                                   |
  | Researcher                                                                                                                          | Researcher                                                                                                                                                   |
  | has a question                                                                                                                      | hat eine Frage                                                                                                                                               |
  | Inbox, ready                                                                                                                        | Inbox, bereit                                                                                                                                                |
  | Inbox                                                                                                                               | Inbox                                                                                                                                                        |
  | ready                                                                                                                               | bereit                                                                                                                                                       |
  | Deploy, blocked                                                                                                                     | Deploy, blockiert                                                                                                                                            |
  | Deploy                                                                                                                              | Deploy                                                                                                                                                       |
  | blocked                                                                                                                             | blockiert                                                                                                                                                    |
  | New bot                                                                                                                             | Neuer Bot                                                                                                                                                    |
  | +                                                                                                                                   | +                                                                                                                                                            |
  | Teams                                                                                                                               | Teams                                                                                                                                                        |
  | Team release                                                                                                                        | Team release                                                                                                                                                 |
  | Re                                                                                                                                  | Re                                                                                                                                                           |
  | release                                                                                                                             | release                                                                                                                                                      |
  | Team docs                                                                                                                           | Team docs                                                                                                                                                    |
  | Do                                                                                                                                  | Do                                                                                                                                                           |
  | docs                                                                                                                                | docs                                                                                                                                                         |
  | New team                                                                                                                            | Neues Team                                                                                                                                                   |
  | Sam Example, account menu                                                                                                           | Sam Example, Kontomenü                                                                                                                                       |
  | Sam Example                                                                                                                         | Sam Example                                                                                                                                                  |
  | @sam                                                                                                                                | @sam                                                                                                                                                         |

- **Markup:**

  ```html
  <div class="hx-shell-main">
    <header class="hx-shell-head">
      <div class="hx-shell-heading">
        <nav aria-label="Breadcrumb" class="hx-crumb">
          <a href="#">Builder</a>
          <span class="hx-icon" aria-hidden="true">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M4.5 3l3 3-3 3"></path>
            </svg>
          </span>
          <h1>Settings</h1>
        </nav>
      </div>
    </header>
    <div class="hx-page-scroll">
      <div class="hx-page-col">
        <section class="hx-page-section">
          <div>
            <h2>Identity</h2>
            <p>How the bot appears in chats and mentions.</p>
          </div>
          <div class="hx-fields">
            <div>
              <span class="hx-avatar hx-avatar--pg hx-avatar--xl" data-state="static" aria-hidden="true">
                <!-- penguin -->
              </span>
              <div>
                <button type="button" class="hx-btn hx-btn--outline">Edit avatar</button>
              </div>
            </div>
            <div class="hx-fields hx-fields--tight">
              <label class="hx-field">
                <span class="hx-label">Name</span>
                <input class="hx-input" value="Builder" placeholder="For example Triage" autocomplete="off" aria-describedby="handle-msg" aria-invalid="false">
              </label>
              <div id="handle-msg" aria-live="polite">
                <div class="hx-handle"><svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="var(--state-done)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 6.5l2.3 2.3 4.7-5.3"></path></svg><code>@builder</code> · the handle cannot be changed later</div>
              </div>
            </div>
            <label class="hx-field">
              <span class="hx-label">What should it do?</span>
              <textarea class="hx-textarea" rows="4" placeholder="For example: Sort new issues, label them and hand them to the right bot.">Implement changes in the pulk repositories, run the tests and open pull requests.</textarea>
              <span class="hx-hint">This becomes the start of its instructions. You can change it at any time.</span>
            </label>
          </div>
        </section>
        <section class="hx-page-section">
          <div>
            <h2>Where it runs</h2>
            <p>The bot works on one of your machines and only sees its own workspace there.</p>
          </div>
          <div class="hx-fields">
            <div class="hx-field">
              <span class="hx-label" id="mach-lbl">Machine</span>
              <div class="hx-options" role="radiogroup" aria-labelledby="mach-lbl">
                <button type="button" role="radio" class="hx-option" aria-checked="true">
                  <span class="hx-dot" data-on="true" aria-hidden="true"></span>
                  <span class="hx-option-text">
                    <b>studio-mac</b>
                    <span>macOS · 3 bots</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
                <button type="button" role="radio" class="hx-option" aria-checked="false">
                  <span class="hx-dot" data-on="true" aria-hidden="true"></span>
                  <span class="hx-option-text">
                    <b>build-box</b>
                    <span>Linux · 2 bots</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
                <button type="button" role="radio" class="hx-option" aria-checked="false">
                  <span class="hx-dot" data-on="false" aria-hidden="true"></span>
                  <span class="hx-option-text">
                    <b>laptop</b>
                    <span>macOS · offline since 09:40</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
              </div>
            </div>
            <div class="hx-field">
              <span class="hx-label" id="har-lbl">Harness</span>
              <div class="hx-options hx-grid-3" role="radiogroup" aria-labelledby="har-lbl">
                <button type="button" role="radio" class="hx-option" aria-checked="true" aria-disabled="false">
                  <span class="hx-option-text">
                    <b>Claude Code</b>
                    <span>Signed in</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
                <button type="button" role="radio" class="hx-option" aria-checked="false" aria-disabled="false">
                  <span class="hx-option-text">
                    <b>Codex</b>
                    <span>Signed in</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
                <button type="button" role="radio" class="hx-option" aria-checked="false" aria-disabled="true">
                  <span class="hx-option-text">
                    <b>Cursor</b>
                    <span>Not installed</span>
                  </span>
                  <span class="hx-radio" aria-hidden="true"></span>
                </button>
              </div>
            </div>
            <p class="hx-hint">Cursor is not installed on studio-mac. <a href="#" class="hx-link">How to install a harness</a></p>
            <p class="hx-hint">Workspace: <span>~/pulk/bots/builder</span> on studio-mac, a git repository of its own.</p>
          </div>
        </section>
        <section class="hx-page-section">
          <div>
            <h2>Defaults</h2>
            <p>What a new session starts with. You can switch these in the chat at any time.</p>
          </div>
          <div class="hx-fields">
            <div class="hx-grid-3">
              <div class="hx-field">
                <span class="hx-label" aria-hidden="true">Model</span>
                <select class="hx-select" value="Sonnet" aria-label="Model">
                  <option>Opus</option>
                  <option selected>Sonnet</option>
                  <option>Haiku</option>
                </select>
              </div>
              <div class="hx-field">
                <span class="hx-label" aria-hidden="true">Effort</span>
                <select class="hx-select" value="Medium" aria-label="Effort">
                  <option>Low</option>
                  <option selected>Medium</option>
                  <option>High</option>
                </select>
              </div>
              <div class="hx-field">
                <span class="hx-label" aria-hidden="true">Permissions</span>
                <select class="hx-select" value="Always ask" aria-label="Permissions">
                  <option selected>Always ask</option>
                  <option>Auto-accept edits</option>
                  <option>Plan only</option>
                  <option>Allow everything</option>
                </select>
              </div>
            </div>
          </div>
        </section>
        <section class="hx-page-section">
          <div>
            <h2>Skills</h2>
            <p>Skills the bot may use. They come from the machine and from installed plugins.</p>
          </div>
          <div class="hx-fields">
            <div class="hx-items">
              <button type="button" role="checkbox" aria-checked="true" class="hx-item hx-check-row">
                <span class="hx-checkbox" aria-hidden="true"></span>
                <span>
                  <span>reviewing-changes</span>
                  <span>Review a diff and write one report with proof</span>
                </span>
              </button>
              <button type="button" role="checkbox" aria-checked="true" class="hx-item hx-check-row">
                <span class="hx-checkbox" aria-hidden="true"></span>
                <span>
                  <span>cutting-releases</span>
                  <span>Release workflow from version bump to install</span>
                </span>
              </button>
              <button type="button" role="checkbox" aria-checked="false" class="hx-item hx-check-row">
                <span class="hx-checkbox" aria-hidden="true"></span>
                <span>
                  <span>triaging-issues</span>
                  <span>Triage open issues against the code</span>
                </span>
              </button>
              <button type="button" role="checkbox" aria-checked="true" class="hx-item hx-check-row">
                <span class="hx-checkbox" aria-hidden="true"></span>
                <span>
                  <span>frontend-design <span class="hx-badge hx-badge--outline">Plugin</span></span>
                  <span>Distinctive UI design</span>
                </span>
              </button>
            </div>
          </div>
        </section>
        <section class="hx-page-section">
          <div>
            <h2>Danger zone</h2>
          </div>
          <div class="hx-fields">
            <div class="hx-danger">
              <div>
                <b>Pause Builder</b>
                <span>It finishes nothing new and ignores mentions until you resume it.</span>
              </div>
              <button type="button" class="hx-btn hx-btn--outline">Pause bot</button>
            </div>
            <div class="hx-danger">
              <div>
                <b>Delete Builder</b>
                <span>Removes the bot, its workspace and its memory from studio-mac.</span>
              </div>
              <button type="button" class="hx-btn hx-btn--destructive">Delete bot</button>
            </div>
          </div>
        </section>
      </div>
    </div>
    <div class="hx-page-foot">
      <div class="hx-page-col">
        <span class="hx-page-foot-note">Nothing changes until you save.</span>
        <button type="button" class="hx-btn hx-btn--outline">Discard</button>
        <button type="button" class="hx-btn">Save changes</button>
      </div>
    </div>
  </div>
  ```

  The dialog:

  ```html
  <div class="hx-shell-layer">
    <div class="hx-dialog" role="alertdialog" aria-modal="true" aria-labelledby="del-t" aria-describedby="del-d">
      <div class="hx-dialog-header">
        <h2 class="hx-dialog-title" id="del-t">Delete Builder?</h2>
        <p class="hx-dialog-desc" id="del-d">This removes the bot, its workspace and its memory from studio-mac. Chats with Builder stay in your history. This cannot be undone.</p>
      </div>
      <div class="hx-dialog-body">
        <label class="hx-field">
          <span class="hx-label">Type <span>builder</span> to confirm</span>
          <input class="hx-input hx-input--mono" value="build" autocomplete="off">
        </label>
      </div>
      <div class="hx-dialog-footer">
        <button type="button" class="hx-btn hx-btn--outline">Cancel</button>
        <button type="button" class="hx-btn hx-btn--destructive" disabled>Delete bot</button>
      </div>
    </div>
  </div>
  ```

## Memory

- **Artifact version:** `1796075448-d896`
- **Issue:** #60
- **What shows:** The memory of the bot "Builder", shared by the bots of the space. The head shows the breadcrumb "Builder › Memory" (the bot name as a link, the page as title). The page column (as on the bot settings, without the save footer) starts with a muted hint sentence, then the entries (`hx-memory`) below each other without cards, separated by a fine line. Each entry has a head line with the key in mono (`hx-memory-key`), an optional state, and on the right its actions as small buttons; below it the text with inline code. The first entry `repo/test-command` is new from a bot: state `waiting` ("needs approval") and the actions "Approve" (primary), "Discard" (ghost) and "History" (ghost). The entries `api/rate-limit` and `deploy/key-rotation` are approved and have no state, only "History"; the history of `api/rate-limit` is open and lists its lines (`hx-memory-log`, small and muted): date and time · who · what (created, approved, changed).
- **Transitions:**
  - "Approve" → the entry loses its state; from now on all bots read it
  - "Discard" → the entry is removed
  - "History" → opens or closes the history lines of that entry
  - "Builder" in the breadcrumb → the chat with Builder (area `chat`)
  - Entry point: the command `/memory` in the composer of a bot chat

- **Copy:**

  | English                                                                                                                                             | German                                                                                                                                                    |
  | --------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | Breadcrumb                                                                                                                                          | Brotkrumen                                                                                                                                                |
  | Builder                                                                                                                                             | Builder                                                                                                                                                   |
  | Memory                                                                                                                                              | Memory                                                                                                                                                    |
  | Builder reads these entries at the start of every session. A new entry of a bot waits for your approval; after that all bots of this space read it. | Builder liest diese Einträge zu Beginn jeder Session. Ein neuer Eintrag eines Bots wartet auf deine Freigabe; danach lesen ihn alle Bots dieses Bereichs. |
  | repo/test-command                                                                                                                                   | repo/test-command                                                                                                                                         |
  | needs approval                                                                                                                                      | wartet auf Freigabe                                                                                                                                       |
  | Approve                                                                                                                                             | Erlauben                                                                                                                                                  |
  | Discard                                                                                                                                             | Verwerfen                                                                                                                                                 |
  | History                                                                                                                                             | Verlauf                                                                                                                                                   |
  | Tests run with                                                                                                                                      | Tests laufen mit                                                                                                                                          |
  | npm test                                                                                                                                            | npm test                                                                                                                                                  |
  | ; the header tests need                                                                                                                             | ; die Header-Tests brauchen                                                                                                                               |
  | --filter limits                                                                                                                                     | --filter limits                                                                                                                                           |
  | .                                                                                                                                                   | .                                                                                                                                                         |
  | api/rate-limit                                                                                                                                      | api/rate-limit                                                                                                                                            |
  | The public API allows 60 requests per minute per key. Internal services are exempt. Over the limit it answers                                       | Die öffentliche API erlaubt 60 Anfragen pro Minute und Key. Interne Dienste sind ausgenommen. Über dem Limit antwortet sie mit                            |
  | 429                                                                                                                                                 | 429                                                                                                                                                       |
  | with                                                                                                                                                | und                                                                                                                                                       |
  | Retry-After                                                                                                                                         | Retry-After                                                                                                                                               |
  | 28.11. 14:02 · Builder · created                                                                                                                    | 28.11. 14:02 · Builder · erstellt                                                                                                                         |
  | 28.11. 14:10 · Sam Example · approved                                                                                                               | 28.11. 14:10 · Sam Example · freigegeben                                                                                                                  |
  | 29.11. 10:31 · Reviewer · changed                                                                                                                   | 29.11. 10:31 · Reviewer · geändert                                                                                                                        |
  | 29.11. 10:40 · Sam Example · approved                                                                                                               | 29.11. 10:40 · Sam Example · freigegeben                                                                                                                  |
  | deploy/key-rotation                                                                                                                                 | deploy/key-rotation                                                                                                                                       |
  | The production deploy key is rotated every 90 days. Deploy asks for the new key in its chat.                                                        | Der Deploy-Key für Produktion wird alle 90 Tage gewechselt. Deploy fragt in seinem Chat nach dem neuen Key.                                               |
  | Navigation                                                                                                                                          | Navigation                                                                                                                                                |
  | pulk                                                                                                                                                | pulk                                                                                                                                                      |
  | Collapse navigation (⌘B)                                                                                                                            | Navigation einklappen (⌘B)                                                                                                                                |
  | Search                                                                                                                                              | Suchen                                                                                                                                                    |
  | ⌘                                                                                                                                                   | ⌘                                                                                                                                                         |
  | K                                                                                                                                                   | K                                                                                                                                                         |
  | Needs you: 4 waiting                                                                                                                                | Braucht dich: 4 warten                                                                                                                                    |
  | Needs you, 4 waiting                                                                                                                                | Braucht dich, 4 warten                                                                                                                                    |
  | Needs you                                                                                                                                           | Braucht dich                                                                                                                                              |
  | 4                                                                                                                                                   | 4                                                                                                                                                         |
  | Bots                                                                                                                                                | Bots                                                                                                                                                      |
  | Reviewer, needs approval                                                                                                                            | Reviewer, wartet auf Freigabe                                                                                                                             |
  | Reviewer                                                                                                                                            | Reviewer                                                                                                                                                  |
  | Builder, working                                                                                                                                    | Builder, arbeitet                                                                                                                                         |
  | working                                                                                                                                             | arbeitet                                                                                                                                                  |
  | Researcher, has a question                                                                                                                          | Researcher, hat eine Frage                                                                                                                                |
  | Researcher                                                                                                                                          | Researcher                                                                                                                                                |
  | has a question                                                                                                                                      | hat eine Frage                                                                                                                                            |
  | Inbox, ready                                                                                                                                        | Inbox, bereit                                                                                                                                             |
  | Inbox                                                                                                                                               | Inbox                                                                                                                                                     |
  | ready                                                                                                                                               | bereit                                                                                                                                                    |
  | Deploy, blocked                                                                                                                                     | Deploy, blockiert                                                                                                                                         |
  | Deploy                                                                                                                                              | Deploy                                                                                                                                                    |
  | blocked                                                                                                                                             | blockiert                                                                                                                                                 |
  | New bot                                                                                                                                             | Neuer Bot                                                                                                                                                 |
  | +                                                                                                                                                   | +                                                                                                                                                         |
  | Teams                                                                                                                                               | Teams                                                                                                                                                     |
  | Team release                                                                                                                                        | Team release                                                                                                                                              |
  | Re                                                                                                                                                  | Re                                                                                                                                                        |
  | release                                                                                                                                             | release                                                                                                                                                   |
  | Team docs                                                                                                                                           | Team docs                                                                                                                                                 |
  | Do                                                                                                                                                  | Do                                                                                                                                                        |
  | docs                                                                                                                                                | docs                                                                                                                                                      |
  | New team                                                                                                                                            | Neues Team                                                                                                                                                |
  | Sam Example, account menu                                                                                                                           | Sam Example, Kontomenü                                                                                                                                    |
  | Sam Example                                                                                                                                         | Sam Example                                                                                                                                               |
  | @sam                                                                                                                                                | @sam                                                                                                                                                      |

- **Markup:**

  ```html
  <div class="hx-shell-main">
    <header class="hx-shell-head">
      <div class="hx-shell-heading">
        <nav aria-label="Breadcrumb" class="hx-crumb">
          <a href="#">Builder</a>
          <span class="hx-icon" aria-hidden="true">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M4.5 3l3 3-3 3"></path>
            </svg>
          </span>
          <h1>Memory</h1>
        </nav>
      </div>
    </header>
    <div class="hx-page-scroll">
      <div class="hx-page-col">
        <p class="hx-hint">Builder reads these entries at the start of every session. A new entry of a bot waits for your approval; after that all bots of this space read it.</p>
        <div>
          <article class="hx-memory">
            <div class="hx-memory-head">
              <span class="hx-memory-key">repo/test-command</span>
              <span class="hx-state" data-state="waiting"><span class="hx-mark" data-state="waiting" aria-hidden="true"></span>needs approval</span>
              <span class="hx-grow"></span>
              <button type="button" class="hx-btn hx-btn--sm">Approve</button>
              <button type="button" class="hx-btn hx-btn--ghost hx-btn--sm">Discard</button>
              <button type="button" class="hx-btn hx-btn--ghost hx-btn--sm" aria-expanded="false" aria-controls="log-m1">History</button>
            </div>
            <p class="hx-memory-text">Tests run with <code class="hx-code-inline">npm test</code>; the header tests need <code class="hx-code-inline">--filter limits</code>.</p>
          </article>
          <article class="hx-memory">
            <div class="hx-memory-head">
              <span class="hx-memory-key">api/rate-limit</span>
              <span class="hx-grow"></span>
              <button type="button" class="hx-btn hx-btn--ghost hx-btn--sm" aria-expanded="true" aria-controls="log-m2">History</button>
            </div>
            <p class="hx-memory-text">The public API allows 60 requests per minute per key. Internal services are exempt. Over the limit it answers <code class="hx-code-inline">429</code> with <code class="hx-code-inline">Retry-After</code>.</p>
            <ul class="hx-memory-log" id="log-m2">
              <li>28.11. 14:02 · Builder · created</li>
              <li>28.11. 14:10 · Sam Example · approved</li>
              <li>29.11. 10:31 · Reviewer · changed</li>
              <li>29.11. 10:40 · Sam Example · approved</li>
            </ul>
          </article>
          <article class="hx-memory">
            <div class="hx-memory-head">
              <span class="hx-memory-key">deploy/key-rotation</span>
              <span class="hx-grow"></span>
              <button type="button" class="hx-btn hx-btn--ghost hx-btn--sm" aria-expanded="false" aria-controls="log-m3">History</button>
            </div>
            <p class="hx-memory-text">The production deploy key is rotated every 90 days. Deploy asks for the new key in its chat.</p>
          </article>
        </div>
      </div>
    </div>
  </div>
  ```

## Devices

- **Desktop** (`data-device="desktop"`): as the states above.
- **Tablet** (`data-device="tablet"`): the navigation is a rail of 56px. The page and its sections are as on the desktop; margins shrink, fields are 44px high in 16px, buttons (footer and danger zone too) at least 44px and option cards at least 56px (touch rules G1 and X6 of the design system).
- **Phone** (`data-device="mobile"`): the head of "New bot" has a menu button on the left ("Open navigation, 4 waiting for you") that opens the navigation as a drawer. The head of the bot settings has a back button ("Back to Builder") and the title "Settings" in place of the breadcrumb. Margins shrink and fields are 44px high in 16px. In the page footer the two buttons share the width; the phone screen still shows the note, although the section Page of the design system drops it on the phone (open question for the Spec approver).
- **Memory on tablet and phone** (boards "Bots · Tablet · Memory" and "Bots · Phone · Memory"): the same entries in the page column; buttons follow the touch rule G1 of the design system. On the phone a back button "Back to Builder" and the title "Memory" replace the breadcrumb.
