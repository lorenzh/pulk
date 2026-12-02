---

title: App shell screens
description: The screens of the app shell, exported from the Screens artifact: navigation, page frame, side panel, account menu, loading, connection lost, the command menu and the keyboard shortcuts, with layout, transitions, copy in English and German, and markup per state.
tags: [screens, ui, shell, design-system]
keywords: [app shell, navigation, sidebar, side panel, account menu, command menu, keyboard shortcuts, loading, connection lost]
---

# App shell

Status: current

The app shell frames every page after sign-in: the navigation on the left, the page in the middle, an optional side panel on the right, and the layers above them. Issue #61 added the shell itself (navigation, page frame, side panel, account menu, first start, loading, connection lost); issue #60 added the two layers command menu (`⌘K`) and keyboard shortcuts (`?`).

Entry points: every page after sign-in. The command menu opens with `⌘K` (Ctrl+K on Windows and Linux) or the row "Search" of the navigation; the keyboard shortcuts open with `?` or from the account menu.

The states of #61 show the whole shell (`hx-shell` with navigation, main region and, where open, side panel), because the shell is the subject; the main region holds an example page with the placeholders "Page title", "Page actions" and "Page content". The states of #60 show the layer (`hx-cmd` for the command menu, `hx-shell-layer` for the dialog) over that example page; their copy tables list the layer's rows first, then the frame's. Template values (names, counts) are the screens' examples.

The German copy was translated by the exporter and is confirmed at Spec approval.

## Default

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** The navigation (`hx-shell-side hx-sidebar`, 280px, on `sidebar` ground) on the left: a head with the logo and "pulk" and a small ghost button "Collapse navigation (⌘B)" on the right; the row "Search" (muted) with the key caps ⌘ K on the right; the row "Needs you" with a `waiting` mark and the count 4 on the right; the group "Bots" (a small label, then one row per bot: small avatar with a state mark, name, and on the right the state as word plus mark; the current bot "Reviewer" is marked as the current page; a muted row "+ New bot" at the end); the group "Teams" (team tiles "Re", "Do" with the name; a muted row "+ New team"); at the bottom the account row (avatar, "Sam Example" and "@sam" below it, a chevron icon on the right). Next to it the main region (`hx-shell-main`): the page head (56px, a fine line below) with the title on the left and the actions on the right, and the page content below.
- **Transitions:**
  - "Collapse navigation" or `⌘B` → "Navigation collapsed"
  - "Search" or `⌘K` → "Command menu"
  - "Needs you" → the page "Needs you" (area `needs`)
  - A bot or a team → its chat (area `chat`)
  - "+ New bot" → the form "New bot" (area `bots`); "+ New team" → creates a team
  - The account row → "Account menu"
  - `?` → "Keyboard shortcuts"

- **Copy:**

  | English                    | German                        |
  | -------------------------- | ----------------------------- |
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
  | Page title                 | Seitentitel                   |
  | Page actions               | Seitenaktionen                |
  | Page content               | Seiteninhalt                  |

- **Markup:**

  ```html
  <div class="hx-root hx-shell" data-theme="light" data-device="desktop" data-nav="open">
    <aside class="hx-shell-side hx-sidebar" aria-label="Navigation">
      <div class="hx-sidebar-header">
        <span class="hx-shell-x hx-sidebar-brand">
          <!-- penguin -->
          <span class="hx-sidebar-brand-name">pulk</span>
        </span>
        <span class="hx-shell-x hx-grow"></span>
        <button type="button" class="hx-btn hx-btn--ghost hx-btn--icon hx-btn--sm" aria-label="Collapse navigation (⌘B)" title="Collapse navigation (⌘B)" aria-expanded="true">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
            <rect x="2" y="3" width="12" height="10" rx="2"></rect>
            <path d="M6 3v10"></path>
          </svg>
        </button>
      </div>
      <div class="hx-scroll">
        <div class="hx-sidebar-group">
          <button type="button" class="hx-sidebar-item hx-sidebar-item--muted" title="Search" aria-haspopup="dialog">
            <span class="hx-sidebar-glyph" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
                <circle cx="7" cy="7" r="4.5"></circle>
                <path d="M10.5 10.5L14 14"></path>
              </svg>
            </span>
            <span class="hx-sidebar-item-name hx-shell-x">Search</span>
            <span class="hx-keys hx-shell-x">
              <kbd class="hx-kbd">⌘</kbd>
              <kbd class="hx-kbd">K</kbd>
            </span>
          </button>
        </div>
        <div class="hx-sidebar-group hx-sidebar-group--flush">
          <button type="button" class="hx-sidebar-item" title="Needs you: 4 waiting" aria-label="Needs you, 4 waiting">
            <span class="hx-sidebar-glyph" aria-hidden="true">
              <span class="hx-mark" data-state="waiting"></span>
            </span>
            <span class="hx-sidebar-item-name hx-shell-x">Needs you</span>
            <span class="hx-count" aria-hidden="true">4</span>
          </button>
        </div>
        <nav aria-label="Bots" class="hx-sidebar-group">
          <div class="hx-sidebar-label hx-shell-x">Bots</div>
          <button type="button" class="hx-sidebar-item" title="Reviewer, needs approval" aria-current="page">
            <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
              <!-- penguin -->
              <span class="hx-mark" data-state="waiting" aria-hidden="true"></span>
            </span>
            <span class="hx-sidebar-item-name hx-shell-x">Reviewer</span>
            <span class="hx-state hx-shell-x" data-state="waiting">needs approval<span class="hx-mark" data-state="waiting" aria-hidden="true"></span></span>
          </button>
          <button type="button" class="hx-sidebar-item" title="Builder, working">
            <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
              <!-- penguin -->
              <span class="hx-mark" data-state="working" aria-hidden="true"></span>
            </span>
            <span class="hx-sidebar-item-name hx-shell-x">Builder</span>
            <span class="hx-state hx-shell-x" data-state="working">working<span class="hx-mark" data-state="working" aria-hidden="true"></span></span>
          </button>
          <button type="button" class="hx-sidebar-item" title="Researcher, has a question">
            <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
              <!-- penguin -->
              <span class="hx-mark" data-state="waiting" aria-hidden="true"></span>
            </span>
            <span class="hx-sidebar-item-name hx-shell-x">Researcher</span>
            <span class="hx-state hx-shell-x" data-state="waiting">has a question<span class="hx-mark" data-state="waiting" aria-hidden="true"></span></span>
          </button>
          <button type="button" class="hx-sidebar-item" title="Inbox, ready">
            <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
              <!-- penguin -->
              <span class="hx-mark" data-state="idle" aria-hidden="true"></span>
            </span>
            <span class="hx-sidebar-item-name hx-shell-x">Inbox</span>
            <span class="hx-state hx-shell-x" data-state="idle">ready<span class="hx-mark" data-state="idle" aria-hidden="true"></span></span>
          </button>
          <button type="button" class="hx-sidebar-item" title="Deploy, blocked">
            <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
              <!-- penguin -->
              <span class="hx-mark" data-state="blocked" aria-hidden="true"></span>
            </span>
            <span class="hx-sidebar-item-name hx-shell-x">Deploy</span>
            <span class="hx-state hx-shell-x" data-state="blocked">blocked<span class="hx-mark" data-state="blocked" aria-hidden="true"></span></span>
          </button>
          <button type="button" class="hx-sidebar-item hx-sidebar-item--muted" title="New bot">
            <span class="hx-sidebar-glyph" aria-hidden="true">+</span>
            <span class="hx-sidebar-item-name hx-shell-x">New bot</span>
          </button>
        </nav>
        <nav aria-label="Teams" class="hx-sidebar-group">
          <div class="hx-sidebar-label hx-shell-x">Teams</div>
          <button type="button" class="hx-sidebar-item" title="Team release">
            <span class="hx-team-tile" aria-hidden="true">Re</span>
            <span class="hx-sidebar-item-name hx-shell-x">release</span>
          </button>
          <button type="button" class="hx-sidebar-item" title="Team docs">
            <span class="hx-team-tile" aria-hidden="true">Do</span>
            <span class="hx-sidebar-item-name hx-shell-x">docs</span>
          </button>
          <button type="button" class="hx-sidebar-item hx-sidebar-item--muted" title="New team">
            <span class="hx-sidebar-glyph" aria-hidden="true">+</span>
            <span class="hx-sidebar-item-name hx-shell-x">New team</span>
          </button>
        </nav>
      </div>
      <div class="hx-sidebar-foot">
        <button type="button" class="hx-sidebar-item hx-sidebar-account" aria-haspopup="menu" aria-expanded="false" title="Sam Example, account menu">
          <span class="hx-avatar hx-avatar--pg" data-state="static" aria-hidden="true">
            <!-- penguin -->
          </span>
          <span class="hx-shell-x hx-sidebar-account-text">
            <span class="hx-sidebar-item-name">Sam Example</span>
            <span class="hx-sidebar-item-sub">@sam</span>
          </span>
          <span class="hx-shell-x hx-icon">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M3 7.5l3-3 3 3"></path>
            </svg>
          </span>
        </button>
      </div>
    </aside>
    <div class="hx-shell-main">
      <header class="hx-shell-head">
        <span>Page title</span>
        <span></span>
        <span>Page actions</span>
      </header>
      <div>
        <div>Page content</div>
      </div>
    </div>
  </div>
  ```

## Empty space

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** The first start of a new space. The navigation as in "Default", but "Needs you" has an `idle` mark and no count, and the groups hold a muted line each: "No bots yet." and "No teams yet." (plus the rows "+ New bot" and "+ New team"). The page head reads "Welcome". The page content, centred: the heading "Connect your first machine", one sentence, a code block with the head "Terminal" and a ghost "Copy" button and two commands (install, then `pulkd pair` with the code), a status line with the `thinking` mark ("Waiting for your machine …" and, muted, "Code valid for 10 minutes"), and a numbered progress line of three steps separated by arrows (1 Connect a machine → 2 Sign in to a harness → 3 Create your first bot).
- **Transitions:**
  - "Copy" → copies the commands
  - The machine answers → continues with step 2 (area `machines`, "Connect – machine answered")

- **Copy:**

  | English                                                                                                          | German                                                                                                                               |
  | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
  | Navigation                                                                                                       | Navigation                                                                                                                           |
  | pulk                                                                                                             | pulk                                                                                                                                 |
  | Collapse navigation (⌘B)                                                                                         | Navigation einklappen (⌘B)                                                                                                           |
  | Search                                                                                                           | Suchen                                                                                                                               |
  | ⌘                                                                                                                | ⌘                                                                                                                                    |
  | K                                                                                                                | K                                                                                                                                    |
  | Needs you                                                                                                        | Braucht dich                                                                                                                         |
  | Needs you, nothing waiting                                                                                       | Braucht dich, nichts wartet                                                                                                          |
  | Bots                                                                                                             | Bots                                                                                                                                 |
  | No bots yet.                                                                                                     | Noch keine Bots.                                                                                                                     |
  | New bot                                                                                                          | Neuer Bot                                                                                                                            |
  | +                                                                                                                | +                                                                                                                                    |
  | Teams                                                                                                            | Teams                                                                                                                                |
  | No teams yet.                                                                                                    | Noch keine Teams.                                                                                                                    |
  | New team                                                                                                         | Neues Team                                                                                                                           |
  | Sam Example, account menu                                                                                        | Sam Example, Kontomenü                                                                                                               |
  | Sam Example                                                                                                      | Sam Example                                                                                                                          |
  | @sam                                                                                                             | @sam                                                                                                                                 |
  | Welcome                                                                                                          | Willkommen                                                                                                                           |
  | Connect your first machine                                                                                       | Verbinde deine erste Maschine                                                                                                        |
  | Run this on the computer your bots should work on. This page continues by itself as soon as the machine answers. | Führ das auf dem Rechner aus, auf dem deine Bots arbeiten sollen. Diese Seite geht von selbst weiter, sobald die Maschine antwortet. |
  | Terminal                                                                                                         | Terminal                                                                                                                             |
  | Copy                                                                                                             | Kopieren                                                                                                                             |
  | $                                                                                                                | $                                                                                                                                    |
  | curl -fsSL https://get.pulk.example \| sh                                                                        | curl -fsSL https://get.pulk.example \| sh                                                                                            |
  | pulkd pair --hub https://hub.example --code 7KQ2-M9XD                                                            | pulkd pair --hub https://hub.example --code 7KQ2-M9XD                                                                                |
  | Waiting for your machine …                                                                                       | Warte auf deine Maschine …                                                                                                           |
  | Code valid for 10 minutes                                                                                        | Code 10 Minuten gültig                                                                                                               |
  | 1 Connect a machine                                                                                              | 1 Maschine verbinden                                                                                                                 |
  | →                                                                                                                | →                                                                                                                                    |
  | 2 Sign in to a harness                                                                                           | 2 Bei einem Harness anmelden                                                                                                         |
  | 3 Create your first bot                                                                                          | 3 Ersten Bot erstellen                                                                                                               |

- **Markup:**

  ```html
  <div class="hx-root hx-shell" data-theme="light" data-device="desktop" data-nav="open">
    <aside class="hx-shell-side hx-sidebar" aria-label="Navigation">
      <div class="hx-sidebar-header">
        <span class="hx-shell-x hx-sidebar-brand">
          <!-- penguin -->
          <span class="hx-sidebar-brand-name">pulk</span>
        </span>
        <span class="hx-shell-x hx-grow"></span>
        <button type="button" class="hx-btn hx-btn--ghost hx-btn--icon hx-btn--sm" aria-label="Collapse navigation (⌘B)" title="Collapse navigation (⌘B)" aria-expanded="true">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
            <rect x="2" y="3" width="12" height="10" rx="2"></rect>
            <path d="M6 3v10"></path>
          </svg>
        </button>
      </div>
      <div class="hx-scroll">
        <div class="hx-sidebar-group">
          <button type="button" class="hx-sidebar-item hx-sidebar-item--muted" title="Search" aria-haspopup="dialog">
            <span class="hx-sidebar-glyph" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
                <circle cx="7" cy="7" r="4.5"></circle>
                <path d="M10.5 10.5L14 14"></path>
              </svg>
            </span>
            <span class="hx-sidebar-item-name hx-shell-x">Search</span>
            <span class="hx-keys hx-shell-x">
              <kbd class="hx-kbd">⌘</kbd>
              <kbd class="hx-kbd">K</kbd>
            </span>
          </button>
        </div>
        <div class="hx-sidebar-group hx-sidebar-group--flush">
          <button type="button" class="hx-sidebar-item" title="Needs you" aria-label="Needs you, nothing waiting">
            <span class="hx-sidebar-glyph" aria-hidden="true">
              <span class="hx-mark" data-state="idle"></span>
            </span>
            <span class="hx-sidebar-item-name hx-shell-x">Needs you</span>
          </button>
        </div>
        <nav aria-label="Bots" class="hx-sidebar-group">
          <div class="hx-sidebar-label hx-shell-x">Bots</div>
          <span class="hx-shell-x hx-sidebar-empty">No bots yet.</span>
          <button type="button" class="hx-sidebar-item hx-sidebar-item--muted" title="New bot">
            <span class="hx-sidebar-glyph" aria-hidden="true">+</span>
            <span class="hx-sidebar-item-name hx-shell-x">New bot</span>
          </button>
        </nav>
        <nav aria-label="Teams" class="hx-sidebar-group">
          <div class="hx-sidebar-label hx-shell-x">Teams</div>
          <span class="hx-shell-x hx-sidebar-empty">No teams yet.</span>
          <button type="button" class="hx-sidebar-item hx-sidebar-item--muted" title="New team">
            <span class="hx-sidebar-glyph" aria-hidden="true">+</span>
            <span class="hx-sidebar-item-name hx-shell-x">New team</span>
          </button>
        </nav>
      </div>
      <div class="hx-sidebar-foot">
        <button type="button" class="hx-sidebar-item hx-sidebar-account" aria-haspopup="menu" aria-expanded="false" title="Sam Example, account menu">
          <span class="hx-avatar hx-avatar--pg" data-state="static" aria-hidden="true">
            <!-- penguin -->
          </span>
          <span class="hx-shell-x hx-sidebar-account-text">
            <span class="hx-sidebar-item-name">Sam Example</span>
            <span class="hx-sidebar-item-sub">@sam</span>
          </span>
          <span class="hx-shell-x hx-icon">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M3 7.5l3-3 3 3"></path>
            </svg>
          </span>
        </button>
      </div>
    </aside>
    <div class="hx-shell-main">
      <header class="hx-shell-head">
        <span class="hx-shell-title">Welcome</span>
      </header>
      <div>
        <div>
          <h1>Connect your first machine</h1>
          <p>Run this on the computer your bots should work on. This page continues by itself as soon as the machine answers.</p>
          <div class="hx-code">
            <div class="hx-code-head">
              <span>Terminal</span>
              <button type="button" class="hx-btn hx-btn--ghost hx-btn--sm">Copy</button>
            </div>
            <pre><span class="t-prompt">$</span> curl -fsSL https://get.pulk.example | sh <span class="t-prompt">$</span> pulkd pair --hub https://hub.example --code 7KQ2-M9XD</pre>
          </div>
          <div role="status">
            <span class="hx-mark" data-state="thinking" aria-hidden="true"></span>
            <span>Waiting for your machine …</span>
            <span>Code valid for 10 minutes</span>
          </div>
          <ol>
            <li>1 Connect a machine</li>
            <li aria-hidden="true">→</li>
            <li>2 Sign in to a harness</li>
            <li aria-hidden="true">→</li>
            <li>3 Create your first bot</li>
          </ol>
        </div>
      </div>
    </div>
  </div>
  ```

## Navigation collapsed

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** As "Default" with `data-nav="rail"`: the navigation is a rail of 56px that shows only the logo, the icons, avatars, team tiles and the account avatar; names, labels, states and key caps are hidden (`hx-shell-x`). The button in the head reads "Expand navigation (⌘B)". The main region gets the freed width.
- **Transitions:**
  - "Expand navigation" or `⌘B` → "Default"
  - A row → as in "Default"; the name shows as a tooltip

- **Copy:**

  | English                    | German                        |
  | -------------------------- | ----------------------------- |
  | Navigation                 | Navigation                    |
  | pulk                       | pulk                          |
  | Expand navigation (⌘B)     | Navigation ausklappen (⌘B)    |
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
  | Page title                 | Seitentitel                   |
  | Page actions               | Seitenaktionen                |
  | Page content               | Seiteninhalt                  |

- **Markup:**

  ```html
  <div class="hx-root hx-shell" data-theme="light" data-device="desktop" data-nav="rail">
    <aside class="hx-shell-side hx-sidebar" aria-label="Navigation">
      <div class="hx-sidebar-header">
        <span class="hx-shell-x hx-sidebar-brand">
          <!-- penguin -->
          <span class="hx-sidebar-brand-name">pulk</span>
        </span>
        <span class="hx-shell-x hx-grow"></span>
        <button type="button" class="hx-btn hx-btn--ghost hx-btn--icon hx-btn--sm" aria-label="Expand navigation (⌘B)" title="Expand navigation (⌘B)" aria-expanded="false">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
            <rect x="2" y="3" width="12" height="10" rx="2"></rect>
            <path d="M6 3v10"></path>
          </svg>
        </button>
      </div>
      <div class="hx-scroll">
        <div class="hx-sidebar-group">
          <button type="button" class="hx-sidebar-item hx-sidebar-item--muted" title="Search" aria-haspopup="dialog">
            <span class="hx-sidebar-glyph" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
                <circle cx="7" cy="7" r="4.5"></circle>
                <path d="M10.5 10.5L14 14"></path>
              </svg>
            </span>
            <span class="hx-sidebar-item-name hx-shell-x">Search</span>
            <span class="hx-keys hx-shell-x">
              <kbd class="hx-kbd">⌘</kbd>
              <kbd class="hx-kbd">K</kbd>
            </span>
          </button>
        </div>
        <div class="hx-sidebar-group hx-sidebar-group--flush">
          <button type="button" class="hx-sidebar-item" title="Needs you: 4 waiting" aria-label="Needs you, 4 waiting">
            <span class="hx-sidebar-glyph" aria-hidden="true">
              <span class="hx-mark" data-state="waiting"></span>
            </span>
            <span class="hx-sidebar-item-name hx-shell-x">Needs you</span>
            <span class="hx-count" aria-hidden="true">4</span>
          </button>
        </div>
        <nav aria-label="Bots" class="hx-sidebar-group">
          <div class="hx-sidebar-label hx-shell-x">Bots</div>
          <button type="button" class="hx-sidebar-item" title="Reviewer, needs approval" aria-current="page">
            <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
              <!-- penguin -->
              <span class="hx-mark" data-state="waiting" aria-hidden="true"></span>
            </span>
            <span class="hx-sidebar-item-name hx-shell-x">Reviewer</span>
            <span class="hx-state hx-shell-x" data-state="waiting">needs approval<span class="hx-mark" data-state="waiting" aria-hidden="true"></span></span>
          </button>
          <button type="button" class="hx-sidebar-item" title="Builder, working">
            <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
              <!-- penguin -->
              <span class="hx-mark" data-state="working" aria-hidden="true"></span>
            </span>
            <span class="hx-sidebar-item-name hx-shell-x">Builder</span>
            <span class="hx-state hx-shell-x" data-state="working">working<span class="hx-mark" data-state="working" aria-hidden="true"></span></span>
          </button>
          <button type="button" class="hx-sidebar-item" title="Researcher, has a question">
            <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
              <!-- penguin -->
              <span class="hx-mark" data-state="waiting" aria-hidden="true"></span>
            </span>
            <span class="hx-sidebar-item-name hx-shell-x">Researcher</span>
            <span class="hx-state hx-shell-x" data-state="waiting">has a question<span class="hx-mark" data-state="waiting" aria-hidden="true"></span></span>
          </button>
          <button type="button" class="hx-sidebar-item" title="Inbox, ready">
            <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
              <!-- penguin -->
              <span class="hx-mark" data-state="idle" aria-hidden="true"></span>
            </span>
            <span class="hx-sidebar-item-name hx-shell-x">Inbox</span>
            <span class="hx-state hx-shell-x" data-state="idle">ready<span class="hx-mark" data-state="idle" aria-hidden="true"></span></span>
          </button>
          <button type="button" class="hx-sidebar-item" title="Deploy, blocked">
            <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
              <!-- penguin -->
              <span class="hx-mark" data-state="blocked" aria-hidden="true"></span>
            </span>
            <span class="hx-sidebar-item-name hx-shell-x">Deploy</span>
            <span class="hx-state hx-shell-x" data-state="blocked">blocked<span class="hx-mark" data-state="blocked" aria-hidden="true"></span></span>
          </button>
          <button type="button" class="hx-sidebar-item hx-sidebar-item--muted" title="New bot">
            <span class="hx-sidebar-glyph" aria-hidden="true">+</span>
            <span class="hx-sidebar-item-name hx-shell-x">New bot</span>
          </button>
        </nav>
        <nav aria-label="Teams" class="hx-sidebar-group">
          <div class="hx-sidebar-label hx-shell-x">Teams</div>
          <button type="button" class="hx-sidebar-item" title="Team release">
            <span class="hx-team-tile" aria-hidden="true">Re</span>
            <span class="hx-sidebar-item-name hx-shell-x">release</span>
          </button>
          <button type="button" class="hx-sidebar-item" title="Team docs">
            <span class="hx-team-tile" aria-hidden="true">Do</span>
            <span class="hx-sidebar-item-name hx-shell-x">docs</span>
          </button>
          <button type="button" class="hx-sidebar-item hx-sidebar-item--muted" title="New team">
            <span class="hx-sidebar-glyph" aria-hidden="true">+</span>
            <span class="hx-sidebar-item-name hx-shell-x">New team</span>
          </button>
        </nav>
      </div>
      <div class="hx-sidebar-foot">
        <button type="button" class="hx-sidebar-item hx-sidebar-account" aria-haspopup="menu" aria-expanded="false" title="Sam Example, account menu">
          <span class="hx-avatar hx-avatar--pg" data-state="static" aria-hidden="true">
            <!-- penguin -->
          </span>
          <span class="hx-shell-x hx-sidebar-account-text">
            <span class="hx-sidebar-item-name">Sam Example</span>
            <span class="hx-sidebar-item-sub">@sam</span>
          </span>
          <span class="hx-shell-x hx-icon">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M3 7.5l3-3 3 3"></path>
            </svg>
          </span>
        </button>
      </div>
    </aside>
    <div class="hx-shell-main">
      <header class="hx-shell-head">
        <span>Page title</span>
        <span></span>
        <span>Page actions</span>
      </header>
      <div>
        <div>Page content</div>
      </div>
    </div>
  </div>
  ```

## Page with side panel

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** As "Default", with the side panel (`hx-shell-panel`, from 320px, here 360px) open on the right of the main region. The page head carries a pressed ghost icon button "Close side panel (⌘.)". The panel has a grip on its left edge, its own head with "Panel title" and a close button, and "Panel content" below.
- **Transitions:**
  - Close button, the head button or `⌘.` → "Default"
  - Grip (drag, or arrow keys) → changes the panel width (320–560px)

- **Copy:**

  | English                    | German                            |
  | -------------------------- | --------------------------------- |
  | Navigation                 | Navigation                        |
  | pulk                       | pulk                              |
  | Collapse navigation (⌘B)   | Navigation einklappen (⌘B)        |
  | Search                     | Suchen                            |
  | ⌘                          | ⌘                                 |
  | K                          | K                                 |
  | Needs you: 4 waiting       | Braucht dich: 4 warten            |
  | Needs you, 4 waiting       | Braucht dich, 4 warten            |
  | Needs you                  | Braucht dich                      |
  | 4                          | 4                                 |
  | Bots                       | Bots                              |
  | Reviewer, needs approval   | Reviewer, wartet auf Freigabe     |
  | Reviewer                   | Reviewer                          |
  | needs approval             | wartet auf Freigabe               |
  | Builder, working           | Builder, arbeitet                 |
  | Builder                    | Builder                           |
  | working                    | arbeitet                          |
  | Researcher, has a question | Researcher, hat eine Frage        |
  | Researcher                 | Researcher                        |
  | has a question             | hat eine Frage                    |
  | Inbox, ready               | Inbox, bereit                     |
  | Inbox                      | Inbox                             |
  | ready                      | bereit                            |
  | Deploy, blocked            | Deploy, blockiert                 |
  | Deploy                     | Deploy                            |
  | blocked                    | blockiert                         |
  | New bot                    | Neuer Bot                         |
  | +                          | +                                 |
  | Teams                      | Teams                             |
  | Team release               | Team release                      |
  | Re                         | Re                                |
  | release                    | release                           |
  | Team docs                  | Team docs                         |
  | Do                         | Do                                |
  | docs                       | docs                              |
  | New team                   | Neues Team                        |
  | Sam Example, account menu  | Sam Example, Kontomenü            |
  | Sam Example                | Sam Example                       |
  | @sam                       | @sam                              |
  | Page title                 | Seitentitel                       |
  | Page actions               | Seitenaktionen                    |
  | Close side panel (⌘.)      | Seitenleiste schließen (⌘.)       |
  | Page content               | Seiteninhalt                      |
  | Side panel                 | Seitenleiste                      |
  | Resize side panel          | Seitenleiste in der Breite ändern |
  | Panel title                | Titel der Seitenleiste            |
  | Close side panel           | Seitenleiste schließen            |
  | Panel content              | Inhalt der Seitenleiste           |

- **Markup:**

  ```html
  <div class="hx-root hx-shell" data-theme="light" data-device="desktop" data-nav="open">
    <aside class="hx-shell-side hx-sidebar" aria-label="Navigation">
      <div class="hx-sidebar-header">
        <span class="hx-shell-x hx-sidebar-brand">
          <!-- penguin -->
          <span class="hx-sidebar-brand-name">pulk</span>
        </span>
        <span class="hx-shell-x hx-grow"></span>
        <button type="button" class="hx-btn hx-btn--ghost hx-btn--icon hx-btn--sm" aria-label="Collapse navigation (⌘B)" title="Collapse navigation (⌘B)" aria-expanded="true">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
            <rect x="2" y="3" width="12" height="10" rx="2"></rect>
            <path d="M6 3v10"></path>
          </svg>
        </button>
      </div>
      <div class="hx-scroll">
        <div class="hx-sidebar-group">
          <button type="button" class="hx-sidebar-item hx-sidebar-item--muted" title="Search" aria-haspopup="dialog">
            <span class="hx-sidebar-glyph" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
                <circle cx="7" cy="7" r="4.5"></circle>
                <path d="M10.5 10.5L14 14"></path>
              </svg>
            </span>
            <span class="hx-sidebar-item-name hx-shell-x">Search</span>
            <span class="hx-keys hx-shell-x">
              <kbd class="hx-kbd">⌘</kbd>
              <kbd class="hx-kbd">K</kbd>
            </span>
          </button>
        </div>
        <div class="hx-sidebar-group hx-sidebar-group--flush">
          <button type="button" class="hx-sidebar-item" title="Needs you: 4 waiting" aria-label="Needs you, 4 waiting">
            <span class="hx-sidebar-glyph" aria-hidden="true">
              <span class="hx-mark" data-state="waiting"></span>
            </span>
            <span class="hx-sidebar-item-name hx-shell-x">Needs you</span>
            <span class="hx-count" aria-hidden="true">4</span>
          </button>
        </div>
        <nav aria-label="Bots" class="hx-sidebar-group">
          <div class="hx-sidebar-label hx-shell-x">Bots</div>
          <button type="button" class="hx-sidebar-item" title="Reviewer, needs approval" aria-current="page">
            <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
              <!-- penguin -->
              <span class="hx-mark" data-state="waiting" aria-hidden="true"></span>
            </span>
            <span class="hx-sidebar-item-name hx-shell-x">Reviewer</span>
            <span class="hx-state hx-shell-x" data-state="waiting">needs approval<span class="hx-mark" data-state="waiting" aria-hidden="true"></span></span>
          </button>
          <button type="button" class="hx-sidebar-item" title="Builder, working">
            <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
              <!-- penguin -->
              <span class="hx-mark" data-state="working" aria-hidden="true"></span>
            </span>
            <span class="hx-sidebar-item-name hx-shell-x">Builder</span>
            <span class="hx-state hx-shell-x" data-state="working">working<span class="hx-mark" data-state="working" aria-hidden="true"></span></span>
          </button>
          <button type="button" class="hx-sidebar-item" title="Researcher, has a question">
            <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
              <!-- penguin -->
              <span class="hx-mark" data-state="waiting" aria-hidden="true"></span>
            </span>
            <span class="hx-sidebar-item-name hx-shell-x">Researcher</span>
            <span class="hx-state hx-shell-x" data-state="waiting">has a question<span class="hx-mark" data-state="waiting" aria-hidden="true"></span></span>
          </button>
          <button type="button" class="hx-sidebar-item" title="Inbox, ready">
            <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
              <!-- penguin -->
              <span class="hx-mark" data-state="idle" aria-hidden="true"></span>
            </span>
            <span class="hx-sidebar-item-name hx-shell-x">Inbox</span>
            <span class="hx-state hx-shell-x" data-state="idle">ready<span class="hx-mark" data-state="idle" aria-hidden="true"></span></span>
          </button>
          <button type="button" class="hx-sidebar-item" title="Deploy, blocked">
            <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
              <!-- penguin -->
              <span class="hx-mark" data-state="blocked" aria-hidden="true"></span>
            </span>
            <span class="hx-sidebar-item-name hx-shell-x">Deploy</span>
            <span class="hx-state hx-shell-x" data-state="blocked">blocked<span class="hx-mark" data-state="blocked" aria-hidden="true"></span></span>
          </button>
          <button type="button" class="hx-sidebar-item hx-sidebar-item--muted" title="New bot">
            <span class="hx-sidebar-glyph" aria-hidden="true">+</span>
            <span class="hx-sidebar-item-name hx-shell-x">New bot</span>
          </button>
        </nav>
        <nav aria-label="Teams" class="hx-sidebar-group">
          <div class="hx-sidebar-label hx-shell-x">Teams</div>
          <button type="button" class="hx-sidebar-item" title="Team release">
            <span class="hx-team-tile" aria-hidden="true">Re</span>
            <span class="hx-sidebar-item-name hx-shell-x">release</span>
          </button>
          <button type="button" class="hx-sidebar-item" title="Team docs">
            <span class="hx-team-tile" aria-hidden="true">Do</span>
            <span class="hx-sidebar-item-name hx-shell-x">docs</span>
          </button>
          <button type="button" class="hx-sidebar-item hx-sidebar-item--muted" title="New team">
            <span class="hx-sidebar-glyph" aria-hidden="true">+</span>
            <span class="hx-sidebar-item-name hx-shell-x">New team</span>
          </button>
        </nav>
      </div>
      <div class="hx-sidebar-foot">
        <button type="button" class="hx-sidebar-item hx-sidebar-account" aria-haspopup="menu" aria-expanded="false" title="Sam Example, account menu">
          <span class="hx-avatar hx-avatar--pg" data-state="static" aria-hidden="true">
            <!-- penguin -->
          </span>
          <span class="hx-shell-x hx-sidebar-account-text">
            <span class="hx-sidebar-item-name">Sam Example</span>
            <span class="hx-sidebar-item-sub">@sam</span>
          </span>
          <span class="hx-shell-x hx-icon">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M3 7.5l3-3 3 3"></path>
            </svg>
          </span>
        </button>
      </div>
    </aside>
    <div class="hx-shell-main">
      <header class="hx-shell-head">
        <span>Page title</span>
        <span></span>
        <span>Page actions</span>
        <button type="button" class="hx-btn hx-btn--ghost hx-btn--icon" aria-label="Close side panel (⌘.)" title="Close side panel (⌘.)" aria-pressed="true">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
            <rect x="2" y="3" width="12" height="10" rx="2"></rect>
            <path d="M10 3v10"></path>
          </svg>
        </button>
      </header>
      <div>
        <div>Page content</div>
      </div>
    </div>
    <aside class="hx-shell-panel" aria-label="Side panel">
      <span class="hx-grip" role="separator" aria-orientation="vertical" aria-label="Resize side panel" aria-valuemin="320" aria-valuemax="560" aria-valuenow="360" tabindex="0"></span>
      <header class="hx-shell-head">
        <span>Panel title</span>
        <span></span>
        <button type="button" class="hx-btn hx-btn--ghost hx-btn--icon" aria-label="Close side panel">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
            <path d="M3 3l8 8M11 3l-8 8"></path>
          </svg>
        </button>
      </header>
      <div>
        <div>Panel content</div>
      </div>
    </aside>
  </div>
  ```

## Account menu

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** As "Default", with the account row pressed. A menu (`hx-menu--account`) opens above the account row, as wide as the navigation: a header with the name and the email address, then groups separated by lines: Settings, Security, API keys; Machines, Harnesses, MCP servers, Skills, Plugins; Hub administration; a field "Theme" with a segmented control (Light selected, Dark, System); "Language" with the current language "English" on the right; "Keyboard shortcuts" with the key cap `?`; and "Sign out".
- **Transitions:**
  - A row → that page (areas `settings`, `machines` and others)
  - "Light", "Dark", "System" → switches the theme at once
  - "Language" → a submenu with the languages
  - "Keyboard shortcuts" → "Keyboard shortcuts"
  - "Sign out" → the sign-in page (area `auth`)
  - `Esc` or click outside → closes the menu

- **Copy:**

  | English                    | German                        |
  | -------------------------- | ----------------------------- |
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
  | Account menu               | Kontomenü                     |
  | Sam Example                | Sam Example                   |
  | sam@example.com            | sam@example.com               |
  | Settings                   | Einstellungen                 |
  | Security                   | Sicherheit                    |
  | API keys                   | API-Keys                      |
  | Machines                   | Maschinen                     |
  | Harnesses                  | Harnesses                     |
  | MCP servers                | MCP-Server                    |
  | Skills                     | Skills                        |
  | Plugins                    | Plugins                       |
  | Hub administration         | Hub-Verwaltung                |
  | Theme                      | Design                        |
  | Light                      | Hell                          |
  | Dark                       | Dunkel                        |
  | System                     | System                        |
  | Language                   | Sprache                       |
  | English                    | Englisch                      |
  | Keyboard shortcuts         | Tastenkürzel                  |
  | ?                          | ?                             |
  | Sign out                   | Abmelden                      |
  | Sam Example, account menu  | Sam Example, Kontomenü        |
  | @sam                       | @sam                          |
  | Page title                 | Seitentitel                   |
  | Page actions               | Seitenaktionen                |
  | Page content               | Seiteninhalt                  |

- **Markup:**

  ```html
  <div class="hx-root hx-shell" data-theme="light" data-device="desktop" data-nav="open">
    <aside class="hx-shell-side hx-sidebar" aria-label="Navigation">
      <div class="hx-sidebar-header">
        <span class="hx-shell-x hx-sidebar-brand">
          <!-- penguin -->
          <span class="hx-sidebar-brand-name">pulk</span>
        </span>
        <span class="hx-shell-x hx-grow"></span>
        <button type="button" class="hx-btn hx-btn--ghost hx-btn--icon hx-btn--sm" aria-label="Collapse navigation (⌘B)" title="Collapse navigation (⌘B)" aria-expanded="true">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
            <rect x="2" y="3" width="12" height="10" rx="2"></rect>
            <path d="M6 3v10"></path>
          </svg>
        </button>
      </div>
      <div class="hx-scroll">
        <div class="hx-sidebar-group">
          <button type="button" class="hx-sidebar-item hx-sidebar-item--muted" title="Search" aria-haspopup="dialog">
            <span class="hx-sidebar-glyph" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
                <circle cx="7" cy="7" r="4.5"></circle>
                <path d="M10.5 10.5L14 14"></path>
              </svg>
            </span>
            <span class="hx-sidebar-item-name hx-shell-x">Search</span>
            <span class="hx-keys hx-shell-x">
              <kbd class="hx-kbd">⌘</kbd>
              <kbd class="hx-kbd">K</kbd>
            </span>
          </button>
        </div>
        <div class="hx-sidebar-group hx-sidebar-group--flush">
          <button type="button" class="hx-sidebar-item" title="Needs you: 4 waiting" aria-label="Needs you, 4 waiting">
            <span class="hx-sidebar-glyph" aria-hidden="true">
              <span class="hx-mark" data-state="waiting"></span>
            </span>
            <span class="hx-sidebar-item-name hx-shell-x">Needs you</span>
            <span class="hx-count" aria-hidden="true">4</span>
          </button>
        </div>
        <nav aria-label="Bots" class="hx-sidebar-group">
          <div class="hx-sidebar-label hx-shell-x">Bots</div>
          <button type="button" class="hx-sidebar-item" title="Reviewer, needs approval" aria-current="page">
            <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
              <!-- penguin -->
              <span class="hx-mark" data-state="waiting" aria-hidden="true"></span>
            </span>
            <span class="hx-sidebar-item-name hx-shell-x">Reviewer</span>
            <span class="hx-state hx-shell-x" data-state="waiting">needs approval<span class="hx-mark" data-state="waiting" aria-hidden="true"></span></span>
          </button>
          <button type="button" class="hx-sidebar-item" title="Builder, working">
            <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
              <!-- penguin -->
              <span class="hx-mark" data-state="working" aria-hidden="true"></span>
            </span>
            <span class="hx-sidebar-item-name hx-shell-x">Builder</span>
            <span class="hx-state hx-shell-x" data-state="working">working<span class="hx-mark" data-state="working" aria-hidden="true"></span></span>
          </button>
          <button type="button" class="hx-sidebar-item" title="Researcher, has a question">
            <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
              <!-- penguin -->
              <span class="hx-mark" data-state="waiting" aria-hidden="true"></span>
            </span>
            <span class="hx-sidebar-item-name hx-shell-x">Researcher</span>
            <span class="hx-state hx-shell-x" data-state="waiting">has a question<span class="hx-mark" data-state="waiting" aria-hidden="true"></span></span>
          </button>
          <button type="button" class="hx-sidebar-item" title="Inbox, ready">
            <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
              <!-- penguin -->
              <span class="hx-mark" data-state="idle" aria-hidden="true"></span>
            </span>
            <span class="hx-sidebar-item-name hx-shell-x">Inbox</span>
            <span class="hx-state hx-shell-x" data-state="idle">ready<span class="hx-mark" data-state="idle" aria-hidden="true"></span></span>
          </button>
          <button type="button" class="hx-sidebar-item" title="Deploy, blocked">
            <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
              <!-- penguin -->
              <span class="hx-mark" data-state="blocked" aria-hidden="true"></span>
            </span>
            <span class="hx-sidebar-item-name hx-shell-x">Deploy</span>
            <span class="hx-state hx-shell-x" data-state="blocked">blocked<span class="hx-mark" data-state="blocked" aria-hidden="true"></span></span>
          </button>
          <button type="button" class="hx-sidebar-item hx-sidebar-item--muted" title="New bot">
            <span class="hx-sidebar-glyph" aria-hidden="true">+</span>
            <span class="hx-sidebar-item-name hx-shell-x">New bot</span>
          </button>
        </nav>
        <nav aria-label="Teams" class="hx-sidebar-group">
          <div class="hx-sidebar-label hx-shell-x">Teams</div>
          <button type="button" class="hx-sidebar-item" title="Team release">
            <span class="hx-team-tile" aria-hidden="true">Re</span>
            <span class="hx-sidebar-item-name hx-shell-x">release</span>
          </button>
          <button type="button" class="hx-sidebar-item" title="Team docs">
            <span class="hx-team-tile" aria-hidden="true">Do</span>
            <span class="hx-sidebar-item-name hx-shell-x">docs</span>
          </button>
          <button type="button" class="hx-sidebar-item hx-sidebar-item--muted" title="New team">
            <span class="hx-sidebar-glyph" aria-hidden="true">+</span>
            <span class="hx-sidebar-item-name hx-shell-x">New team</span>
          </button>
        </nav>
      </div>
      <div class="hx-sidebar-foot">
        <div class="hx-popover hx-menu hx-menu--account" role="menu" aria-label="Account menu">
          <div class="hx-menu-header">
            <span class="hx-menu-name">Sam Example</span>
            <span class="hx-menu-meta">sam@example.com</span>
          </div>
          <div class="hx-menu-sep" role="separator"></div>
          <button type="button" role="menuitem" class="hx-sidebar-item">
            <span class="hx-sidebar-item-name">Settings</span>
          </button>
          <button type="button" role="menuitem" class="hx-sidebar-item">
            <span class="hx-sidebar-item-name">Security</span>
          </button>
          <button type="button" role="menuitem" class="hx-sidebar-item">
            <span class="hx-sidebar-item-name">API keys</span>
          </button>
          <div class="hx-menu-sep" role="separator"></div>
          <button type="button" role="menuitem" class="hx-sidebar-item">
            <span class="hx-sidebar-item-name">Machines</span>
          </button>
          <button type="button" role="menuitem" class="hx-sidebar-item">
            <span class="hx-sidebar-item-name">Harnesses</span>
          </button>
          <button type="button" role="menuitem" class="hx-sidebar-item">
            <span class="hx-sidebar-item-name">MCP servers</span>
          </button>
          <button type="button" role="menuitem" class="hx-sidebar-item">
            <span class="hx-sidebar-item-name">Skills</span>
          </button>
          <button type="button" role="menuitem" class="hx-sidebar-item">
            <span class="hx-sidebar-item-name">Plugins</span>
          </button>
          <div class="hx-menu-sep" role="separator"></div>
          <button type="button" role="menuitem" class="hx-sidebar-item">
            <span class="hx-sidebar-item-name">Hub administration</span>
          </button>
          <div class="hx-menu-sep" role="separator"></div>
          <div class="hx-menu-field">
            <span class="hx-menu-label" id="th-lbl">Theme</span>
            <div class="hx-seg hx-seg--fill" role="group" aria-labelledby="th-lbl">
              <button type="button" class="hx-btn hx-btn--sm hx-btn--secondary" aria-pressed="true">Light</button>
              <button type="button" class="hx-btn hx-btn--sm hx-btn--ghost" aria-pressed="false">Dark</button>
              <button type="button" class="hx-btn hx-btn--sm hx-btn--ghost" aria-pressed="false">System</button>
            </div>
          </div>
          <button type="button" role="menuitem" aria-haspopup="menu" class="hx-sidebar-item">
            <span class="hx-sidebar-item-name">Language</span>
            <span class="hx-sidebar-item-sub">English</span>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M4.5 3l3 3-3 3"></path>
            </svg>
          </button>
          <button type="button" role="menuitem" class="hx-sidebar-item">
            <span class="hx-sidebar-item-name">Keyboard shortcuts</span>
            <span class="hx-keys">
              <kbd class="hx-kbd">?</kbd>
            </span>
          </button>
          <div class="hx-menu-sep" role="separator"></div>
          <button type="button" role="menuitem" class="hx-sidebar-item">
            <span class="hx-sidebar-item-name">Sign out</span>
          </button>
        </div>
        <button type="button" class="hx-sidebar-item hx-sidebar-account" aria-haspopup="menu" aria-expanded="true" title="Sam Example, account menu">
          <span class="hx-avatar hx-avatar--pg" data-state="static" aria-hidden="true">
            <!-- penguin -->
          </span>
          <span class="hx-shell-x hx-sidebar-account-text">
            <span class="hx-sidebar-item-name">Sam Example</span>
            <span class="hx-sidebar-item-sub">@sam</span>
          </span>
          <span class="hx-shell-x hx-icon">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M3 7.5l3-3 3 3"></path>
            </svg>
          </span>
        </button>
      </div>
    </aside>
    <div class="hx-shell-main">
      <header class="hx-shell-head">
        <span>Page title</span>
        <span></span>
        <span>Page actions</span>
      </header>
      <div>
        <div>Page content</div>
      </div>
    </div>
  </div>
  ```

## Loading

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** The shell while the space loads. The navigation keeps its head and the account row; in place of its groups five skeleton bars (`hx-sidebar-group--loading`). The page head holds one skeleton bar. The main region shows, centred, the `thinking` mark and "Loading your space …".
- **Transitions:**
  - Loaded → "Default", or "Empty space" for a new space

- **Copy:**

  | English                   | German                     |
  | ------------------------- | -------------------------- |
  | Navigation                | Navigation                 |
  | pulk                      | pulk                       |
  | Collapse navigation (⌘B)  | Navigation einklappen (⌘B) |
  | Sam Example, account menu | Sam Example, Kontomenü     |
  | Sam Example               | Sam Example                |
  | @sam                      | @sam                       |
  | Loading your space …      | Lädt deinen Bereich …      |

- **Markup:**

  ```html
  <div class="hx-root hx-shell" data-theme="light" data-device="desktop" data-nav="open">
    <aside class="hx-shell-side hx-sidebar" aria-label="Navigation">
      <div class="hx-sidebar-header">
        <span class="hx-shell-x hx-sidebar-brand">
          <!-- penguin -->
          <span class="hx-sidebar-brand-name">pulk</span>
        </span>
        <span class="hx-shell-x hx-grow"></span>
        <button type="button" class="hx-btn hx-btn--ghost hx-btn--icon hx-btn--sm" aria-label="Collapse navigation (⌘B)" title="Collapse navigation (⌘B)" aria-expanded="true">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
            <rect x="2" y="3" width="12" height="10" rx="2"></rect>
            <path d="M6 3v10"></path>
          </svg>
        </button>
      </div>
      <div class="hx-scroll">
        <div class="hx-sidebar-group hx-sidebar-group--loading" aria-hidden="true">
          <span class="hx-skel"></span>
          <span class="hx-skel"></span>
          <span class="hx-skel"></span>
          <span class="hx-skel"></span>
          <span class="hx-skel"></span>
          <span class="hx-skel"></span>
        </div>
      </div>
      <div class="hx-sidebar-foot">
        <button type="button" class="hx-sidebar-item hx-sidebar-account" aria-haspopup="menu" aria-expanded="false" title="Sam Example, account menu">
          <span class="hx-avatar hx-avatar--pg" data-state="static" aria-hidden="true">
            <!-- penguin -->
          </span>
          <span class="hx-shell-x hx-sidebar-account-text">
            <span class="hx-sidebar-item-name">Sam Example</span>
            <span class="hx-sidebar-item-sub">@sam</span>
          </span>
          <span class="hx-shell-x hx-icon">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M3 7.5l3-3 3 3"></path>
            </svg>
          </span>
        </button>
      </div>
    </aside>
    <div class="hx-shell-main">
      <header class="hx-shell-head">
        <span class="hx-skel" aria-hidden="true"></span>
      </header>
      <div role="status">
        <div class="hx-empty-media">
          <span class="hx-mark" data-state="thinking" aria-hidden="true"></span>
        </div>
        <span>Loading your space …</span>
      </div>
    </div>
  </div>
  ```

## Connection lost

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** As "Default", with a status bar directly below the page head across the main region (a light bordered bar, styled in the screen only): the `thinking` mark, "Connection to the hub lost. Reconnecting …" and on the right a small outline button "Retry now". The page stays usable for reading.
- **Transitions:**
  - "Retry now" → tries to reconnect at once
  - Connection back → the bar disappears ("Default")

- **Copy:**

  | English                                    | German                                      |
  | ------------------------------------------ | ------------------------------------------- |
  | Navigation                                 | Navigation                                  |
  | pulk                                       | pulk                                        |
  | Collapse navigation (⌘B)                   | Navigation einklappen (⌘B)                  |
  | Search                                     | Suchen                                      |
  | ⌘                                          | ⌘                                           |
  | K                                          | K                                           |
  | Needs you: 4 waiting                       | Braucht dich: 4 warten                      |
  | Needs you, 4 waiting                       | Braucht dich, 4 warten                      |
  | Needs you                                  | Braucht dich                                |
  | 4                                          | 4                                           |
  | Bots                                       | Bots                                        |
  | Reviewer, needs approval                   | Reviewer, wartet auf Freigabe               |
  | Reviewer                                   | Reviewer                                    |
  | needs approval                             | wartet auf Freigabe                         |
  | Builder, working                           | Builder, arbeitet                           |
  | Builder                                    | Builder                                     |
  | working                                    | arbeitet                                    |
  | Researcher, has a question                 | Researcher, hat eine Frage                  |
  | Researcher                                 | Researcher                                  |
  | has a question                             | hat eine Frage                              |
  | Inbox, ready                               | Inbox, bereit                               |
  | Inbox                                      | Inbox                                       |
  | ready                                      | bereit                                      |
  | Deploy, blocked                            | Deploy, blockiert                           |
  | Deploy                                     | Deploy                                      |
  | blocked                                    | blockiert                                   |
  | New bot                                    | Neuer Bot                                   |
  | +                                          | +                                           |
  | Teams                                      | Teams                                       |
  | Team release                               | Team release                                |
  | Re                                         | Re                                          |
  | release                                    | release                                     |
  | Team docs                                  | Team docs                                   |
  | Do                                         | Do                                          |
  | docs                                       | docs                                        |
  | New team                                   | Neues Team                                  |
  | Sam Example, account menu                  | Sam Example, Kontomenü                      |
  | Sam Example                                | Sam Example                                 |
  | @sam                                       | @sam                                        |
  | Page title                                 | Seitentitel                                 |
  | Page actions                               | Seitenaktionen                              |
  | Connection to the hub lost. Reconnecting … | Verbindung zum Hub verloren. Verbinde neu … |
  | Retry now                                  | Jetzt erneut versuchen                      |
  | Page content                               | Seiteninhalt                                |

- **Markup:**

  ```html
  <div class="hx-root hx-shell" data-theme="light" data-device="desktop" data-nav="open">
    <aside class="hx-shell-side hx-sidebar" aria-label="Navigation">
      <div class="hx-sidebar-header">
        <span class="hx-shell-x hx-sidebar-brand">
          <!-- penguin -->
          <span class="hx-sidebar-brand-name">pulk</span>
        </span>
        <span class="hx-shell-x hx-grow"></span>
        <button type="button" class="hx-btn hx-btn--ghost hx-btn--icon hx-btn--sm" aria-label="Collapse navigation (⌘B)" title="Collapse navigation (⌘B)" aria-expanded="true">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
            <rect x="2" y="3" width="12" height="10" rx="2"></rect>
            <path d="M6 3v10"></path>
          </svg>
        </button>
      </div>
      <div class="hx-scroll">
        <div class="hx-sidebar-group">
          <button type="button" class="hx-sidebar-item hx-sidebar-item--muted" title="Search" aria-haspopup="dialog">
            <span class="hx-sidebar-glyph" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
                <circle cx="7" cy="7" r="4.5"></circle>
                <path d="M10.5 10.5L14 14"></path>
              </svg>
            </span>
            <span class="hx-sidebar-item-name hx-shell-x">Search</span>
            <span class="hx-keys hx-shell-x">
              <kbd class="hx-kbd">⌘</kbd>
              <kbd class="hx-kbd">K</kbd>
            </span>
          </button>
        </div>
        <div class="hx-sidebar-group hx-sidebar-group--flush">
          <button type="button" class="hx-sidebar-item" title="Needs you: 4 waiting" aria-label="Needs you, 4 waiting">
            <span class="hx-sidebar-glyph" aria-hidden="true">
              <span class="hx-mark" data-state="waiting"></span>
            </span>
            <span class="hx-sidebar-item-name hx-shell-x">Needs you</span>
            <span class="hx-count" aria-hidden="true">4</span>
          </button>
        </div>
        <nav aria-label="Bots" class="hx-sidebar-group">
          <div class="hx-sidebar-label hx-shell-x">Bots</div>
          <button type="button" class="hx-sidebar-item" title="Reviewer, needs approval" aria-current="page">
            <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
              <!-- penguin -->
              <span class="hx-mark" data-state="waiting" aria-hidden="true"></span>
            </span>
            <span class="hx-sidebar-item-name hx-shell-x">Reviewer</span>
            <span class="hx-state hx-shell-x" data-state="waiting">needs approval<span class="hx-mark" data-state="waiting" aria-hidden="true"></span></span>
          </button>
          <button type="button" class="hx-sidebar-item" title="Builder, working">
            <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
              <!-- penguin -->
              <span class="hx-mark" data-state="working" aria-hidden="true"></span>
            </span>
            <span class="hx-sidebar-item-name hx-shell-x">Builder</span>
            <span class="hx-state hx-shell-x" data-state="working">working<span class="hx-mark" data-state="working" aria-hidden="true"></span></span>
          </button>
          <button type="button" class="hx-sidebar-item" title="Researcher, has a question">
            <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
              <!-- penguin -->
              <span class="hx-mark" data-state="waiting" aria-hidden="true"></span>
            </span>
            <span class="hx-sidebar-item-name hx-shell-x">Researcher</span>
            <span class="hx-state hx-shell-x" data-state="waiting">has a question<span class="hx-mark" data-state="waiting" aria-hidden="true"></span></span>
          </button>
          <button type="button" class="hx-sidebar-item" title="Inbox, ready">
            <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
              <!-- penguin -->
              <span class="hx-mark" data-state="idle" aria-hidden="true"></span>
            </span>
            <span class="hx-sidebar-item-name hx-shell-x">Inbox</span>
            <span class="hx-state hx-shell-x" data-state="idle">ready<span class="hx-mark" data-state="idle" aria-hidden="true"></span></span>
          </button>
          <button type="button" class="hx-sidebar-item" title="Deploy, blocked">
            <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
              <!-- penguin -->
              <span class="hx-mark" data-state="blocked" aria-hidden="true"></span>
            </span>
            <span class="hx-sidebar-item-name hx-shell-x">Deploy</span>
            <span class="hx-state hx-shell-x" data-state="blocked">blocked<span class="hx-mark" data-state="blocked" aria-hidden="true"></span></span>
          </button>
          <button type="button" class="hx-sidebar-item hx-sidebar-item--muted" title="New bot">
            <span class="hx-sidebar-glyph" aria-hidden="true">+</span>
            <span class="hx-sidebar-item-name hx-shell-x">New bot</span>
          </button>
        </nav>
        <nav aria-label="Teams" class="hx-sidebar-group">
          <div class="hx-sidebar-label hx-shell-x">Teams</div>
          <button type="button" class="hx-sidebar-item" title="Team release">
            <span class="hx-team-tile" aria-hidden="true">Re</span>
            <span class="hx-sidebar-item-name hx-shell-x">release</span>
          </button>
          <button type="button" class="hx-sidebar-item" title="Team docs">
            <span class="hx-team-tile" aria-hidden="true">Do</span>
            <span class="hx-sidebar-item-name hx-shell-x">docs</span>
          </button>
          <button type="button" class="hx-sidebar-item hx-sidebar-item--muted" title="New team">
            <span class="hx-sidebar-glyph" aria-hidden="true">+</span>
            <span class="hx-sidebar-item-name hx-shell-x">New team</span>
          </button>
        </nav>
      </div>
      <div class="hx-sidebar-foot">
        <button type="button" class="hx-sidebar-item hx-sidebar-account" aria-haspopup="menu" aria-expanded="false" title="Sam Example, account menu">
          <span class="hx-avatar hx-avatar--pg" data-state="static" aria-hidden="true">
            <!-- penguin -->
          </span>
          <span class="hx-shell-x hx-sidebar-account-text">
            <span class="hx-sidebar-item-name">Sam Example</span>
            <span class="hx-sidebar-item-sub">@sam</span>
          </span>
          <span class="hx-shell-x hx-icon">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M3 7.5l3-3 3 3"></path>
            </svg>
          </span>
        </button>
      </div>
    </aside>
    <div class="hx-shell-main">
      <header class="hx-shell-head">
        <span>Page title</span>
        <span></span>
        <span>Page actions</span>
      </header>
      <div role="status">
        <span class="hx-mark" data-state="thinking" aria-hidden="true"></span>
        <span>Connection to the hub lost. Reconnecting …</span>
        <button type="button" class="hx-btn hx-btn--outline hx-btn--sm">Retry now</button>
      </div>
      <div>
        <div>Page content</div>
      </div>
    </div>
  </div>
  ```

## Command menu

- **Artifact version:** `1795984361-438f`
- **Issue:** #60
- **What shows:** A centred box near the top of the screen over a dimmed page (`hx-cmd` > `hx-cmd-box`, a modal dialog "Command menu"). Its head holds a search icon, the search field (a combobox, 15px) and an `Esc` key cap on the right. Below it the result list, in groups with a small group name each (`hx-cmd-group`); a hit is a row with an avatar, team tile or glyph, the name, and on the right the bot state as word plus mark or a muted detail. The selected hit lies on `accent`. At the bottom a footer line with key hints: "↑ ↓ Move", "Enter Open", "Esc Close". With an empty field ("Search or run a command …"): the groups Bots (all five bots with their state; "Reviewer" selected), Teams (release, docs), Actions (New bot, New team, Connect a machine, each with a `+` glyph) and Pages (Needs you, Settings, Machines, Harnesses, MCP servers, Skills, Plugins, each with its icon).
- **Transitions:**
  - `↑` `↓` → moves the selection
  - `Enter` or click → opens the hit (a bot or team chat, a page, or the action)
  - Typing → filters the hits ("Command menu – typed "re"", "… "add"", "… "mcp"")
  - `Esc` or click outside → closes the menu

- **Copy:**

  | English                                                                       | German                                                                                   |
  | ----------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
  | Command menu                                                                  | Befehlsmenü                                                                              |
  | Search bots, teams, settings, MCP servers, skills, plugins, pages and actions | Bots, Teams, Einstellungen, MCP-Server, Skills, Plugins, Seiten und Aktionen durchsuchen |
  | Search or run a command …                                                     | Suchen oder Befehl ausführen …                                                           |
  | Esc                                                                           | Esc                                                                                      |
  | Results                                                                       | Ergebnisse                                                                               |
  | Bots                                                                          | Bots                                                                                     |
  | Reviewer                                                                      | Reviewer                                                                                 |
  | needs approval                                                                | wartet auf Freigabe                                                                      |
  | Builder                                                                       | Builder                                                                                  |
  | working                                                                       | arbeitet                                                                                 |
  | Researcher                                                                    | Researcher                                                                               |
  | has a question                                                                | hat eine Frage                                                                           |
  | Inbox                                                                         | Inbox                                                                                    |
  | ready                                                                         | bereit                                                                                   |
  | Deploy                                                                        | Deploy                                                                                   |
  | blocked                                                                       | blockiert                                                                                |
  | Teams                                                                         | Teams                                                                                    |
  | Re                                                                            | Re                                                                                       |
  | release                                                                       | release                                                                                  |
  | Do                                                                            | Do                                                                                       |
  | docs                                                                          | docs                                                                                     |
  | Actions                                                                       | Aktionen                                                                                 |
  | +                                                                             | +                                                                                        |
  | New bot                                                                       | Neuer Bot                                                                                |
  | New team                                                                      | Neues Team                                                                               |
  | Connect a machine                                                             | Maschine verbinden                                                                       |
  | Pages                                                                         | Seiten                                                                                   |
  | Needs you                                                                     | Braucht dich                                                                             |
  | Settings                                                                      | Einstellungen                                                                            |
  | Machines                                                                      | Maschinen                                                                                |
  | Harnesses                                                                     | Harnesses                                                                                |
  | MCP servers                                                                   | MCP-Server                                                                               |
  | Skills                                                                        | Skills                                                                                   |
  | Plugins                                                                       | Plugins                                                                                  |
  | ↑                                                                             | ↑                                                                                        |
  | ↓                                                                             | ↓                                                                                        |
  | Move                                                                          | Bewegen                                                                                  |
  | Enter                                                                         | Enter                                                                                    |
  | Open                                                                          | Öffnen                                                                                   |
  | Close                                                                         | Schließen                                                                                |
  | Navigation                                                                    | Navigation                                                                               |
  | pulk                                                                          | pulk                                                                                     |
  | Collapse navigation (⌘B)                                                      | Navigation einklappen (⌘B)                                                               |
  | Search                                                                        | Suchen                                                                                   |
  | ⌘                                                                             | ⌘                                                                                        |
  | K                                                                             | K                                                                                        |
  | Needs you: 4 waiting                                                          | Braucht dich: 4 warten                                                                   |
  | Needs you, 4 waiting                                                          | Braucht dich, 4 warten                                                                   |
  | 4                                                                             | 4                                                                                        |
  | Reviewer, needs approval                                                      | Reviewer, wartet auf Freigabe                                                            |
  | Builder, working                                                              | Builder, arbeitet                                                                        |
  | Researcher, has a question                                                    | Researcher, hat eine Frage                                                               |
  | Inbox, ready                                                                  | Inbox, bereit                                                                            |
  | Deploy, blocked                                                               | Deploy, blockiert                                                                        |
  | Team release                                                                  | Team release                                                                             |
  | Team docs                                                                     | Team docs                                                                                |
  | Sam Example, account menu                                                     | Sam Example, Kontomenü                                                                   |
  | Sam Example                                                                   | Sam Example                                                                              |
  | @sam                                                                          | @sam                                                                                     |
  | Page title                                                                    | Seitentitel                                                                              |
  | Page actions                                                                  | Seitenaktionen                                                                           |
  | Page content                                                                  | Seiteninhalt                                                                             |

- **Markup:**

  ```html
  <div class="hx-cmd">
    <div class="hx-cmd-box" role="dialog" aria-modal="true" aria-label="Command menu">
      <div class="hx-cmd-head">
        <span class="hx-icon">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
            <circle cx="7" cy="7" r="4.5"></circle>
            <path d="M10.5 10.5L14 14"></path>
          </svg>
        </span>
        <input class="hx-cmd-input" type="text" role="combobox" aria-expanded="true" aria-controls="cmd-list" aria-label="Search bots, teams, settings, MCP servers, skills, plugins, pages and actions" placeholder="Search or run a command …" autoFocus value="">
        <span class="hx-keys">
          <kbd class="hx-kbd">Esc</kbd>
        </span>
      </div>
      <div class="hx-cmd-list" id="cmd-list" role="listbox" aria-label="Results">
        <div class="hx-menu-group" role="group" aria-label="Bots">
          <div class="hx-cmd-group">Bots</div>
          <button type="button" role="option" aria-selected="true" class="hx-sidebar-item">
            <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
              <!-- penguin -->
            </span>
            <span class="hx-sidebar-item-name">Reviewer</span>
            <span class="hx-state" data-state="waiting">needs approval<span class="hx-mark" data-state="waiting" aria-hidden="true"></span></span>
          </button>
          <button type="button" role="option" aria-selected="false" class="hx-sidebar-item">
            <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
              <!-- penguin -->
            </span>
            <span class="hx-sidebar-item-name">Builder</span>
            <span class="hx-state" data-state="working">working<span class="hx-mark" data-state="working" aria-hidden="true"></span></span>
          </button>
          <button type="button" role="option" aria-selected="false" class="hx-sidebar-item">
            <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
              <!-- penguin -->
            </span>
            <span class="hx-sidebar-item-name">Researcher</span>
            <span class="hx-state" data-state="waiting">has a question<span class="hx-mark" data-state="waiting" aria-hidden="true"></span></span>
          </button>
          <button type="button" role="option" aria-selected="false" class="hx-sidebar-item">
            <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
              <!-- penguin -->
            </span>
            <span class="hx-sidebar-item-name">Inbox</span>
            <span class="hx-state" data-state="idle">ready<span class="hx-mark" data-state="idle" aria-hidden="true"></span></span>
          </button>
          <button type="button" role="option" aria-selected="false" class="hx-sidebar-item">
            <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
              <!-- penguin -->
            </span>
            <span class="hx-sidebar-item-name">Deploy</span>
            <span class="hx-state" data-state="blocked">blocked<span class="hx-mark" data-state="blocked" aria-hidden="true"></span></span>
          </button>
        </div>
        <div class="hx-menu-group" role="group" aria-label="Teams">
          <div class="hx-cmd-group">Teams</div>
          <button type="button" role="option" aria-selected="false" class="hx-sidebar-item">
            <span class="hx-team-tile" aria-hidden="true">Re</span>
            <span class="hx-sidebar-item-name">release</span>
          </button>
          <button type="button" role="option" aria-selected="false" class="hx-sidebar-item">
            <span class="hx-team-tile" aria-hidden="true">Do</span>
            <span class="hx-sidebar-item-name">docs</span>
          </button>
        </div>
        <div class="hx-menu-group" role="group" aria-label="Actions">
          <div class="hx-cmd-group">Actions</div>
          <button type="button" role="option" aria-selected="false" class="hx-sidebar-item">
            <span class="hx-sidebar-glyph" aria-hidden="true">+</span>
            <span class="hx-sidebar-item-name">New bot</span>
          </button>
          <button type="button" role="option" aria-selected="false" class="hx-sidebar-item">
            <span class="hx-sidebar-glyph" aria-hidden="true">+</span>
            <span class="hx-sidebar-item-name">New team</span>
          </button>
          <button type="button" role="option" aria-selected="false" class="hx-sidebar-item">
            <span class="hx-sidebar-glyph" aria-hidden="true">+</span>
            <span class="hx-sidebar-item-name">Connect a machine</span>
          </button>
        </div>
        <div class="hx-menu-group" role="group" aria-label="Pages">
          <div class="hx-cmd-group">Pages</div>
          <button type="button" role="option" aria-selected="false" class="hx-sidebar-item">
            <span class="hx-sidebar-glyph" aria-hidden="true">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M4.5 3l3 3-3 3"></path>
              </svg>
            </span>
            <span class="hx-sidebar-item-name">Needs you</span>
          </button>
          <button type="button" role="option" aria-selected="false" class="hx-sidebar-item">
            <span class="hx-sidebar-glyph" aria-hidden="true">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M4.5 3l3 3-3 3"></path>
              </svg>
            </span>
            <span class="hx-sidebar-item-name">Settings</span>
          </button>
          <button type="button" role="option" aria-selected="false" class="hx-sidebar-item">
            <span class="hx-sidebar-glyph" aria-hidden="true">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M4.5 3l3 3-3 3"></path>
              </svg>
            </span>
            <span class="hx-sidebar-item-name">Machines</span>
          </button>
          <button type="button" role="option" aria-selected="false" class="hx-sidebar-item">
            <span class="hx-sidebar-glyph" aria-hidden="true">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M4.5 3l3 3-3 3"></path>
              </svg>
            </span>
            <span class="hx-sidebar-item-name">Harnesses</span>
          </button>
          <button type="button" role="option" aria-selected="false" class="hx-sidebar-item">
            <span class="hx-sidebar-glyph" aria-hidden="true">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M4.5 3l3 3-3 3"></path>
              </svg>
            </span>
            <span class="hx-sidebar-item-name">MCP servers</span>
          </button>
          <button type="button" role="option" aria-selected="false" class="hx-sidebar-item">
            <span class="hx-sidebar-glyph" aria-hidden="true">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M4.5 3l3 3-3 3"></path>
              </svg>
            </span>
            <span class="hx-sidebar-item-name">Skills</span>
          </button>
          <button type="button" role="option" aria-selected="false" class="hx-sidebar-item">
            <span class="hx-sidebar-glyph" aria-hidden="true">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M4.5 3l3 3-3 3"></path>
              </svg>
            </span>
            <span class="hx-sidebar-item-name">Plugins</span>
          </button>
        </div>
      </div>
      <div class="hx-cmd-foot">
        <span class="hx-cmd-hint"><span class="hx-keys"><kbd class="hx-kbd">↑</kbd><kbd class="hx-kbd">↓</kbd></span> Move</span>
        <span class="hx-cmd-hint"><span class="hx-keys"><kbd class="hx-kbd">Enter</kbd></span> Open</span>
        <span class="hx-cmd-hint"><span class="hx-keys"><kbd class="hx-kbd">Esc</kbd></span> Close</span>
      </div>
    </div>
  </div>
  ```

## Command menu – typed "re"

- **Artifact version:** `1795984361-438f`
- **Issue:** #60
- **What shows:** As "Command menu", with "re" typed. Only matching hits remain, in the groups Bots (Reviewer selected, Researcher), Teams (release), Actions (New bot, New team, Create an API key), MCP servers (azure-devops, "not connected") and Skills (reviewing-changes, "on for 2 bots").
- **Transitions:**
  - `↑` `↓` → moves the selection
  - `Enter` or click → opens the hit (a bot or team chat, a page, or the action)
  - Clearing the field → "Command menu"
  - `Esc` → closes the menu

- **Copy:**

  | English                                                                       | German                                                                                   |
  | ----------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
  | Command menu                                                                  | Befehlsmenü                                                                              |
  | Search bots, teams, settings, MCP servers, skills, plugins, pages and actions | Bots, Teams, Einstellungen, MCP-Server, Skills, Plugins, Seiten und Aktionen durchsuchen |
  | Search or run a command …                                                     | Suchen oder Befehl ausführen …                                                           |
  | Esc                                                                           | Esc                                                                                      |
  | Results                                                                       | Ergebnisse                                                                               |
  | Bots                                                                          | Bots                                                                                     |
  | Reviewer                                                                      | Reviewer                                                                                 |
  | needs approval                                                                | wartet auf Freigabe                                                                      |
  | Researcher                                                                    | Researcher                                                                               |
  | has a question                                                                | hat eine Frage                                                                           |
  | Teams                                                                         | Teams                                                                                    |
  | Re                                                                            | Re                                                                                       |
  | release                                                                       | release                                                                                  |
  | Actions                                                                       | Aktionen                                                                                 |
  | +                                                                             | +                                                                                        |
  | New bot                                                                       | Neuer Bot                                                                                |
  | New team                                                                      | Neues Team                                                                               |
  | Create an API key                                                             | API-Key erstellen                                                                        |
  | MCP servers                                                                   | MCP-Server                                                                               |
  | azure-devops                                                                  | azure-devops                                                                             |
  | not connected                                                                 | nicht verbunden                                                                          |
  | Skills                                                                        | Skills                                                                                   |
  | reviewing-changes                                                             | reviewing-changes                                                                        |
  | on for 2 bots                                                                 | an für 2 Bots                                                                            |
  | ↑                                                                             | ↑                                                                                        |
  | ↓                                                                             | ↓                                                                                        |
  | Move                                                                          | Bewegen                                                                                  |
  | Enter                                                                         | Enter                                                                                    |
  | Open                                                                          | Öffnen                                                                                   |
  | Close                                                                         | Schließen                                                                                |
  | re                                                                            | re                                                                                       |
  | Navigation                                                                    | Navigation                                                                               |
  | pulk                                                                          | pulk                                                                                     |
  | Collapse navigation (⌘B)                                                      | Navigation einklappen (⌘B)                                                               |
  | Search                                                                        | Suchen                                                                                   |
  | ⌘                                                                             | ⌘                                                                                        |
  | K                                                                             | K                                                                                        |
  | Needs you: 4 waiting                                                          | Braucht dich: 4 warten                                                                   |
  | Needs you, 4 waiting                                                          | Braucht dich, 4 warten                                                                   |
  | Needs you                                                                     | Braucht dich                                                                             |
  | 4                                                                             | 4                                                                                        |
  | Reviewer, needs approval                                                      | Reviewer, wartet auf Freigabe                                                            |
  | Builder, working                                                              | Builder, arbeitet                                                                        |
  | Builder                                                                       | Builder                                                                                  |
  | working                                                                       | arbeitet                                                                                 |
  | Researcher, has a question                                                    | Researcher, hat eine Frage                                                               |
  | Inbox, ready                                                                  | Inbox, bereit                                                                            |
  | Inbox                                                                         | Inbox                                                                                    |
  | ready                                                                         | bereit                                                                                   |
  | Deploy, blocked                                                               | Deploy, blockiert                                                                        |
  | Deploy                                                                        | Deploy                                                                                   |
  | blocked                                                                       | blockiert                                                                                |
  | Team release                                                                  | Team release                                                                             |
  | Team docs                                                                     | Team docs                                                                                |
  | Do                                                                            | Do                                                                                       |
  | docs                                                                          | docs                                                                                     |
  | Sam Example, account menu                                                     | Sam Example, Kontomenü                                                                   |
  | Sam Example                                                                   | Sam Example                                                                              |
  | @sam                                                                          | @sam                                                                                     |
  | Page title                                                                    | Seitentitel                                                                              |
  | Page actions                                                                  | Seitenaktionen                                                                           |
  | Page content                                                                  | Seiteninhalt                                                                             |

- **Markup:**

  ```html
  <div class="hx-cmd">
    <div class="hx-cmd-box" role="dialog" aria-modal="true" aria-label="Command menu">
      <div class="hx-cmd-head">
        <span class="hx-icon">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
            <circle cx="7" cy="7" r="4.5"></circle>
            <path d="M10.5 10.5L14 14"></path>
          </svg>
        </span>
        <input class="hx-cmd-input" type="text" role="combobox" aria-expanded="true" aria-controls="cmd-list" aria-label="Search bots, teams, settings, MCP servers, skills, plugins, pages and actions" placeholder="Search or run a command …" autoFocus value="re">
        <span class="hx-keys">
          <kbd class="hx-kbd">Esc</kbd>
        </span>
      </div>
      <div class="hx-cmd-list" id="cmd-list" role="listbox" aria-label="Results">
        <div class="hx-menu-group" role="group" aria-label="Bots">
          <div class="hx-cmd-group">Bots</div>
          <button type="button" role="option" aria-selected="true" class="hx-sidebar-item">
            <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
              <!-- penguin -->
            </span>
            <span class="hx-sidebar-item-name">Reviewer</span>
            <span class="hx-state" data-state="waiting">needs approval<span class="hx-mark" data-state="waiting" aria-hidden="true"></span></span>
          </button>
          <button type="button" role="option" aria-selected="false" class="hx-sidebar-item">
            <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
              <!-- penguin -->
            </span>
            <span class="hx-sidebar-item-name">Researcher</span>
            <span class="hx-state" data-state="waiting">has a question<span class="hx-mark" data-state="waiting" aria-hidden="true"></span></span>
          </button>
        </div>
        <div class="hx-menu-group" role="group" aria-label="Teams">
          <div class="hx-cmd-group">Teams</div>
          <button type="button" role="option" aria-selected="false" class="hx-sidebar-item">
            <span class="hx-team-tile" aria-hidden="true">Re</span>
            <span class="hx-sidebar-item-name">release</span>
          </button>
        </div>
        <div class="hx-menu-group" role="group" aria-label="Actions">
          <div class="hx-cmd-group">Actions</div>
          <button type="button" role="option" aria-selected="false" class="hx-sidebar-item">
            <span class="hx-sidebar-glyph" aria-hidden="true">+</span>
            <span class="hx-sidebar-item-name">New bot</span>
          </button>
          <button type="button" role="option" aria-selected="false" class="hx-sidebar-item">
            <span class="hx-sidebar-glyph" aria-hidden="true">+</span>
            <span class="hx-sidebar-item-name">New team</span>
          </button>
          <button type="button" role="option" aria-selected="false" class="hx-sidebar-item">
            <span class="hx-sidebar-glyph" aria-hidden="true">+</span>
            <span class="hx-sidebar-item-name">Create an API key</span>
          </button>
        </div>
        <div class="hx-menu-group" role="group" aria-label="MCP servers">
          <div class="hx-cmd-group">MCP servers</div>
          <button type="button" role="option" aria-selected="false" class="hx-sidebar-item">
            <span class="hx-sidebar-glyph" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M6 2v3M10 2v3M4.5 5h7v2.5a3.5 3.5 0 0 1-7 0zM8 11v3"></path>
              </svg>
            </span>
            <span class="hx-sidebar-item-name">azure-devops</span>
            <span class="hx-sidebar-item-sub">not connected</span>
          </button>
        </div>
        <div class="hx-menu-group" role="group" aria-label="Skills">
          <div class="hx-cmd-group">Skills</div>
          <button type="button" role="option" aria-selected="false" class="hx-sidebar-item">
            <span class="hx-sidebar-glyph" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M3 2.5h7.5a2 2 0 0 1 2 2v9H5a2 2 0 0 1-2-2zM3 11.5a2 2 0 0 1 2-2h7.5"></path>
              </svg>
            </span>
            <span class="hx-sidebar-item-name">reviewing-changes</span>
            <span class="hx-sidebar-item-sub">on for 2 bots</span>
          </button>
        </div>
      </div>
      <div class="hx-cmd-foot">
        <span class="hx-cmd-hint"><span class="hx-keys"><kbd class="hx-kbd">↑</kbd><kbd class="hx-kbd">↓</kbd></span> Move</span>
        <span class="hx-cmd-hint"><span class="hx-keys"><kbd class="hx-kbd">Enter</kbd></span> Open</span>
        <span class="hx-cmd-hint"><span class="hx-keys"><kbd class="hx-kbd">Esc</kbd></span> Close</span>
      </div>
    </div>
  </div>
  ```

## Command menu – typed "add"

- **Artifact version:** `1795984361-438f`
- **Issue:** #60
- **What shows:** As "Command menu", with "add" typed: the group Actions lists every add and create action (New bot selected, New team, Connect a machine, Add a harness, Add an MCP server, Add a skill, Add a plugin, Create an API key), the group Settings holds "Add a passkey".
- **Transitions:**
  - `↑` `↓` → moves the selection
  - `Enter` or click → opens the hit (a bot or team chat, a page, or the action)
  - Clearing the field → "Command menu"
  - `Esc` → closes the menu

- **Copy:**

  | English                                                                       | German                                                                                   |
  | ----------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
  | Command menu                                                                  | Befehlsmenü                                                                              |
  | Search bots, teams, settings, MCP servers, skills, plugins, pages and actions | Bots, Teams, Einstellungen, MCP-Server, Skills, Plugins, Seiten und Aktionen durchsuchen |
  | Search or run a command …                                                     | Suchen oder Befehl ausführen …                                                           |
  | Esc                                                                           | Esc                                                                                      |
  | Results                                                                       | Ergebnisse                                                                               |
  | Actions                                                                       | Aktionen                                                                                 |
  | +                                                                             | +                                                                                        |
  | New bot                                                                       | Neuer Bot                                                                                |
  | New team                                                                      | Neues Team                                                                               |
  | Connect a machine                                                             | Maschine verbinden                                                                       |
  | Add a harness                                                                 | Harness hinzufügen                                                                       |
  | Add an MCP server                                                             | MCP-Server hinzufügen                                                                    |
  | Add a skill                                                                   | Skill hinzufügen                                                                         |
  | Add a plugin                                                                  | Plugin hinzufügen                                                                        |
  | Create an API key                                                             | API-Key erstellen                                                                        |
  | Settings                                                                      | Einstellungen                                                                            |
  | Add a passkey                                                                 | Passkey hinzufügen                                                                       |
  | ↑                                                                             | ↑                                                                                        |
  | ↓                                                                             | ↓                                                                                        |
  | Move                                                                          | Bewegen                                                                                  |
  | Enter                                                                         | Enter                                                                                    |
  | Open                                                                          | Öffnen                                                                                   |
  | Close                                                                         | Schließen                                                                                |
  | add                                                                           | add                                                                                      |
  | Navigation                                                                    | Navigation                                                                               |
  | pulk                                                                          | pulk                                                                                     |
  | Collapse navigation (⌘B)                                                      | Navigation einklappen (⌘B)                                                               |
  | Search                                                                        | Suchen                                                                                   |
  | ⌘                                                                             | ⌘                                                                                        |
  | K                                                                             | K                                                                                        |
  | Needs you: 4 waiting                                                          | Braucht dich: 4 warten                                                                   |
  | Needs you, 4 waiting                                                          | Braucht dich, 4 warten                                                                   |
  | Needs you                                                                     | Braucht dich                                                                             |
  | 4                                                                             | 4                                                                                        |
  | Bots                                                                          | Bots                                                                                     |
  | Reviewer, needs approval                                                      | Reviewer, wartet auf Freigabe                                                            |
  | Reviewer                                                                      | Reviewer                                                                                 |
  | needs approval                                                                | wartet auf Freigabe                                                                      |
  | Builder, working                                                              | Builder, arbeitet                                                                        |
  | Builder                                                                       | Builder                                                                                  |
  | working                                                                       | arbeitet                                                                                 |
  | Researcher, has a question                                                    | Researcher, hat eine Frage                                                               |
  | Researcher                                                                    | Researcher                                                                               |
  | has a question                                                                | hat eine Frage                                                                           |
  | Inbox, ready                                                                  | Inbox, bereit                                                                            |
  | Inbox                                                                         | Inbox                                                                                    |
  | ready                                                                         | bereit                                                                                   |
  | Deploy, blocked                                                               | Deploy, blockiert                                                                        |
  | Deploy                                                                        | Deploy                                                                                   |
  | blocked                                                                       | blockiert                                                                                |
  | Teams                                                                         | Teams                                                                                    |
  | Team release                                                                  | Team release                                                                             |
  | Re                                                                            | Re                                                                                       |
  | release                                                                       | release                                                                                  |
  | Team docs                                                                     | Team docs                                                                                |
  | Do                                                                            | Do                                                                                       |
  | docs                                                                          | docs                                                                                     |
  | Sam Example, account menu                                                     | Sam Example, Kontomenü                                                                   |
  | Sam Example                                                                   | Sam Example                                                                              |
  | @sam                                                                          | @sam                                                                                     |
  | Page title                                                                    | Seitentitel                                                                              |
  | Page actions                                                                  | Seitenaktionen                                                                           |
  | Page content                                                                  | Seiteninhalt                                                                             |

- **Markup:**

  ```html
  <div class="hx-cmd">
    <div class="hx-cmd-box" role="dialog" aria-modal="true" aria-label="Command menu">
      <div class="hx-cmd-head">
        <span class="hx-icon">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
            <circle cx="7" cy="7" r="4.5"></circle>
            <path d="M10.5 10.5L14 14"></path>
          </svg>
        </span>
        <input class="hx-cmd-input" type="text" role="combobox" aria-expanded="true" aria-controls="cmd-list" aria-label="Search bots, teams, settings, MCP servers, skills, plugins, pages and actions" placeholder="Search or run a command …" autoFocus value="add">
        <span class="hx-keys">
          <kbd class="hx-kbd">Esc</kbd>
        </span>
      </div>
      <div class="hx-cmd-list" id="cmd-list" role="listbox" aria-label="Results">
        <div class="hx-menu-group" role="group" aria-label="Actions">
          <div class="hx-cmd-group">Actions</div>
          <button type="button" role="option" aria-selected="true" class="hx-sidebar-item">
            <span class="hx-sidebar-glyph" aria-hidden="true">+</span>
            <span class="hx-sidebar-item-name">New bot</span>
          </button>
          <button type="button" role="option" aria-selected="false" class="hx-sidebar-item">
            <span class="hx-sidebar-glyph" aria-hidden="true">+</span>
            <span class="hx-sidebar-item-name">New team</span>
          </button>
          <button type="button" role="option" aria-selected="false" class="hx-sidebar-item">
            <span class="hx-sidebar-glyph" aria-hidden="true">+</span>
            <span class="hx-sidebar-item-name">Connect a machine</span>
          </button>
          <button type="button" role="option" aria-selected="false" class="hx-sidebar-item">
            <span class="hx-sidebar-glyph" aria-hidden="true">+</span>
            <span class="hx-sidebar-item-name">Add a harness</span>
          </button>
          <button type="button" role="option" aria-selected="false" class="hx-sidebar-item">
            <span class="hx-sidebar-glyph" aria-hidden="true">+</span>
            <span class="hx-sidebar-item-name">Add an MCP server</span>
          </button>
          <button type="button" role="option" aria-selected="false" class="hx-sidebar-item">
            <span class="hx-sidebar-glyph" aria-hidden="true">+</span>
            <span class="hx-sidebar-item-name">Add a skill</span>
          </button>
          <button type="button" role="option" aria-selected="false" class="hx-sidebar-item">
            <span class="hx-sidebar-glyph" aria-hidden="true">+</span>
            <span class="hx-sidebar-item-name">Add a plugin</span>
          </button>
          <button type="button" role="option" aria-selected="false" class="hx-sidebar-item">
            <span class="hx-sidebar-glyph" aria-hidden="true">+</span>
            <span class="hx-sidebar-item-name">Create an API key</span>
          </button>
        </div>
        <div class="hx-menu-group" role="group" aria-label="Settings">
          <div class="hx-cmd-group">Settings</div>
          <button type="button" role="option" aria-selected="false" class="hx-sidebar-item">
            <span class="hx-sidebar-glyph" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="8" cy="8" r="2.2"></circle>
                <path d="M8 1.8v1.7M8 12.5v1.7M1.8 8h1.7M12.5 8h1.7M3.6 3.6l1.2 1.2M11.2 11.2l1.2 1.2M3.6 12.4l1.2-1.2M11.2 4.8l1.2-1.2"></path>
              </svg>
            </span>
            <span class="hx-sidebar-item-name">Add a passkey</span>
          </button>
        </div>
      </div>
      <div class="hx-cmd-foot">
        <span class="hx-cmd-hint"><span class="hx-keys"><kbd class="hx-kbd">↑</kbd><kbd class="hx-kbd">↓</kbd></span> Move</span>
        <span class="hx-cmd-hint"><span class="hx-keys"><kbd class="hx-kbd">Enter</kbd></span> Open</span>
        <span class="hx-cmd-hint"><span class="hx-keys"><kbd class="hx-kbd">Esc</kbd></span> Close</span>
      </div>
    </div>
  </div>
  ```

## Command menu – typed "mcp"

- **Artifact version:** `1795984361-438f`
- **Issue:** #60
- **What shows:** As "Command menu", with "mcp" typed: Actions ("Add an MCP server", selected), MCP servers (github "on for 3 bots", azure-devops "not connected", bus and memory "built in") and Pages ("MCP servers").
- **Transitions:**
  - `↑` `↓` → moves the selection
  - `Enter` or click → opens the hit (a bot or team chat, a page, or the action)
  - Clearing the field → "Command menu"
  - `Esc` → closes the menu

- **Copy:**

  | English                                                                       | German                                                                                   |
  | ----------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
  | Command menu                                                                  | Befehlsmenü                                                                              |
  | Search bots, teams, settings, MCP servers, skills, plugins, pages and actions | Bots, Teams, Einstellungen, MCP-Server, Skills, Plugins, Seiten und Aktionen durchsuchen |
  | Search or run a command …                                                     | Suchen oder Befehl ausführen …                                                           |
  | Esc                                                                           | Esc                                                                                      |
  | Results                                                                       | Ergebnisse                                                                               |
  | Actions                                                                       | Aktionen                                                                                 |
  | +                                                                             | +                                                                                        |
  | Add an MCP server                                                             | MCP-Server hinzufügen                                                                    |
  | MCP servers                                                                   | MCP-Server                                                                               |
  | github                                                                        | github                                                                                   |
  | on for 3 bots                                                                 | an für 3 Bots                                                                            |
  | azure-devops                                                                  | azure-devops                                                                             |
  | not connected                                                                 | nicht verbunden                                                                          |
  | bus                                                                           | bus                                                                                      |
  | built in                                                                      | eingebaut                                                                                |
  | memory                                                                        | memory                                                                                   |
  | Pages                                                                         | Seiten                                                                                   |
  | ↑                                                                             | ↑                                                                                        |
  | ↓                                                                             | ↓                                                                                        |
  | Move                                                                          | Bewegen                                                                                  |
  | Enter                                                                         | Enter                                                                                    |
  | Open                                                                          | Öffnen                                                                                   |
  | Close                                                                         | Schließen                                                                                |
  | mcp                                                                           | mcp                                                                                      |
  | Navigation                                                                    | Navigation                                                                               |
  | pulk                                                                          | pulk                                                                                     |
  | Collapse navigation (⌘B)                                                      | Navigation einklappen (⌘B)                                                               |
  | Search                                                                        | Suchen                                                                                   |
  | ⌘                                                                             | ⌘                                                                                        |
  | K                                                                             | K                                                                                        |
  | Needs you: 4 waiting                                                          | Braucht dich: 4 warten                                                                   |
  | Needs you, 4 waiting                                                          | Braucht dich, 4 warten                                                                   |
  | Needs you                                                                     | Braucht dich                                                                             |
  | 4                                                                             | 4                                                                                        |
  | Bots                                                                          | Bots                                                                                     |
  | Reviewer, needs approval                                                      | Reviewer, wartet auf Freigabe                                                            |
  | Reviewer                                                                      | Reviewer                                                                                 |
  | needs approval                                                                | wartet auf Freigabe                                                                      |
  | Builder, working                                                              | Builder, arbeitet                                                                        |
  | Builder                                                                       | Builder                                                                                  |
  | working                                                                       | arbeitet                                                                                 |
  | Researcher, has a question                                                    | Researcher, hat eine Frage                                                               |
  | Researcher                                                                    | Researcher                                                                               |
  | has a question                                                                | hat eine Frage                                                                           |
  | Inbox, ready                                                                  | Inbox, bereit                                                                            |
  | Inbox                                                                         | Inbox                                                                                    |
  | ready                                                                         | bereit                                                                                   |
  | Deploy, blocked                                                               | Deploy, blockiert                                                                        |
  | Deploy                                                                        | Deploy                                                                                   |
  | blocked                                                                       | blockiert                                                                                |
  | New bot                                                                       | Neuer Bot                                                                                |
  | Teams                                                                         | Teams                                                                                    |
  | Team release                                                                  | Team release                                                                             |
  | Re                                                                            | Re                                                                                       |
  | release                                                                       | release                                                                                  |
  | Team docs                                                                     | Team docs                                                                                |
  | Do                                                                            | Do                                                                                       |
  | docs                                                                          | docs                                                                                     |
  | New team                                                                      | Neues Team                                                                               |
  | Sam Example, account menu                                                     | Sam Example, Kontomenü                                                                   |
  | Sam Example                                                                   | Sam Example                                                                              |
  | @sam                                                                          | @sam                                                                                     |
  | Page title                                                                    | Seitentitel                                                                              |
  | Page actions                                                                  | Seitenaktionen                                                                           |
  | Page content                                                                  | Seiteninhalt                                                                             |

- **Markup:**

  ```html
  <div class="hx-cmd">
    <div class="hx-cmd-box" role="dialog" aria-modal="true" aria-label="Command menu">
      <div class="hx-cmd-head">
        <span class="hx-icon">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
            <circle cx="7" cy="7" r="4.5"></circle>
            <path d="M10.5 10.5L14 14"></path>
          </svg>
        </span>
        <input class="hx-cmd-input" type="text" role="combobox" aria-expanded="true" aria-controls="cmd-list" aria-label="Search bots, teams, settings, MCP servers, skills, plugins, pages and actions" placeholder="Search or run a command …" autoFocus value="mcp">
        <span class="hx-keys">
          <kbd class="hx-kbd">Esc</kbd>
        </span>
      </div>
      <div class="hx-cmd-list" id="cmd-list" role="listbox" aria-label="Results">
        <div class="hx-menu-group" role="group" aria-label="Actions">
          <div class="hx-cmd-group">Actions</div>
          <button type="button" role="option" aria-selected="true" class="hx-sidebar-item">
            <span class="hx-sidebar-glyph" aria-hidden="true">+</span>
            <span class="hx-sidebar-item-name">Add an MCP server</span>
          </button>
        </div>
        <div class="hx-menu-group" role="group" aria-label="MCP servers">
          <div class="hx-cmd-group">MCP servers</div>
          <button type="button" role="option" aria-selected="false" class="hx-sidebar-item">
            <span class="hx-sidebar-glyph" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M6 2v3M10 2v3M4.5 5h7v2.5a3.5 3.5 0 0 1-7 0zM8 11v3"></path>
              </svg>
            </span>
            <span class="hx-sidebar-item-name">github</span>
            <span class="hx-sidebar-item-sub">on for 3 bots</span>
          </button>
          <button type="button" role="option" aria-selected="false" class="hx-sidebar-item">
            <span class="hx-sidebar-glyph" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M6 2v3M10 2v3M4.5 5h7v2.5a3.5 3.5 0 0 1-7 0zM8 11v3"></path>
              </svg>
            </span>
            <span class="hx-sidebar-item-name">azure-devops</span>
            <span class="hx-sidebar-item-sub">not connected</span>
          </button>
          <button type="button" role="option" aria-selected="false" class="hx-sidebar-item">
            <span class="hx-sidebar-glyph" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M6 2v3M10 2v3M4.5 5h7v2.5a3.5 3.5 0 0 1-7 0zM8 11v3"></path>
              </svg>
            </span>
            <span class="hx-sidebar-item-name">bus</span>
            <span class="hx-sidebar-item-sub">built in</span>
          </button>
          <button type="button" role="option" aria-selected="false" class="hx-sidebar-item">
            <span class="hx-sidebar-glyph" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M6 2v3M10 2v3M4.5 5h7v2.5a3.5 3.5 0 0 1-7 0zM8 11v3"></path>
              </svg>
            </span>
            <span class="hx-sidebar-item-name">memory</span>
            <span class="hx-sidebar-item-sub">built in</span>
          </button>
        </div>
        <div class="hx-menu-group" role="group" aria-label="Pages">
          <div class="hx-cmd-group">Pages</div>
          <button type="button" role="option" aria-selected="false" class="hx-sidebar-item">
            <span class="hx-sidebar-glyph" aria-hidden="true">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M4.5 3l3 3-3 3"></path>
              </svg>
            </span>
            <span class="hx-sidebar-item-name">MCP servers</span>
          </button>
        </div>
      </div>
      <div class="hx-cmd-foot">
        <span class="hx-cmd-hint"><span class="hx-keys"><kbd class="hx-kbd">↑</kbd><kbd class="hx-kbd">↓</kbd></span> Move</span>
        <span class="hx-cmd-hint"><span class="hx-keys"><kbd class="hx-kbd">Enter</kbd></span> Open</span>
        <span class="hx-cmd-hint"><span class="hx-keys"><kbd class="hx-kbd">Esc</kbd></span> Close</span>
      </div>
    </div>
  </div>
  ```

## Command menu – nothing found

- **Artifact version:** `1795984361-438f`
- **Issue:** #60
- **What shows:** As "Command menu", with "xyz" typed: no groups; in place of the list one muted sentence, "Nothing found for “xyz”. Try a bot, a team, a setting, or words like “add” or “mcp”.". The footer stays.
- **Transitions:**
  - Changing the text → the matching state
  - `Esc` → closes the menu

- **Copy:**

  | English                                                                              | German                                                                                                     |
  | ------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------- |
  | Command menu                                                                         | Befehlsmenü                                                                                                |
  | Search bots, teams, settings, MCP servers, skills, plugins, pages and actions        | Bots, Teams, Einstellungen, MCP-Server, Skills, Plugins, Seiten und Aktionen durchsuchen                   |
  | Search or run a command …                                                            | Suchen oder Befehl ausführen …                                                                             |
  | Esc                                                                                  | Esc                                                                                                        |
  | Results                                                                              | Ergebnisse                                                                                                 |
  | Nothing found for “xyz”. Try a bot, a team, a setting, or words like “add” or “mcp”. | Nichts gefunden für „xyz“. Versuch einen Bot, ein Team, eine Einstellung oder Wörter wie „add“ oder „mcp“. |
  | ↑                                                                                    | ↑                                                                                                          |
  | ↓                                                                                    | ↓                                                                                                          |
  | Move                                                                                 | Bewegen                                                                                                    |
  | Enter                                                                                | Enter                                                                                                      |
  | Open                                                                                 | Öffnen                                                                                                     |
  | Close                                                                                | Schließen                                                                                                  |
  | xyz                                                                                  | xyz                                                                                                        |
  | Navigation                                                                           | Navigation                                                                                                 |
  | pulk                                                                                 | pulk                                                                                                       |
  | Collapse navigation (⌘B)                                                             | Navigation einklappen (⌘B)                                                                                 |
  | Search                                                                               | Suchen                                                                                                     |
  | ⌘                                                                                    | ⌘                                                                                                          |
  | K                                                                                    | K                                                                                                          |
  | Needs you: 4 waiting                                                                 | Braucht dich: 4 warten                                                                                     |
  | Needs you, 4 waiting                                                                 | Braucht dich, 4 warten                                                                                     |
  | Needs you                                                                            | Braucht dich                                                                                               |
  | 4                                                                                    | 4                                                                                                          |
  | Bots                                                                                 | Bots                                                                                                       |
  | Reviewer, needs approval                                                             | Reviewer, wartet auf Freigabe                                                                              |
  | Reviewer                                                                             | Reviewer                                                                                                   |
  | needs approval                                                                       | wartet auf Freigabe                                                                                        |
  | Builder, working                                                                     | Builder, arbeitet                                                                                          |
  | Builder                                                                              | Builder                                                                                                    |
  | working                                                                              | arbeitet                                                                                                   |
  | Researcher, has a question                                                           | Researcher, hat eine Frage                                                                                 |
  | Researcher                                                                           | Researcher                                                                                                 |
  | has a question                                                                       | hat eine Frage                                                                                             |
  | Inbox, ready                                                                         | Inbox, bereit                                                                                              |
  | Inbox                                                                                | Inbox                                                                                                      |
  | ready                                                                                | bereit                                                                                                     |
  | Deploy, blocked                                                                      | Deploy, blockiert                                                                                          |
  | Deploy                                                                               | Deploy                                                                                                     |
  | blocked                                                                              | blockiert                                                                                                  |
  | New bot                                                                              | Neuer Bot                                                                                                  |
  | +                                                                                    | +                                                                                                          |
  | Teams                                                                                | Teams                                                                                                      |
  | Team release                                                                         | Team release                                                                                               |
  | Re                                                                                   | Re                                                                                                         |
  | release                                                                              | release                                                                                                    |
  | Team docs                                                                            | Team docs                                                                                                  |
  | Do                                                                                   | Do                                                                                                         |
  | docs                                                                                 | docs                                                                                                       |
  | New team                                                                             | Neues Team                                                                                                 |
  | Sam Example, account menu                                                            | Sam Example, Kontomenü                                                                                     |
  | Sam Example                                                                          | Sam Example                                                                                                |
  | @sam                                                                                 | @sam                                                                                                       |
  | Page title                                                                           | Seitentitel                                                                                                |
  | Page actions                                                                         | Seitenaktionen                                                                                             |
  | Page content                                                                         | Seiteninhalt                                                                                               |

- **Markup:**

  ```html
  <div class="hx-cmd">
    <div class="hx-cmd-box" role="dialog" aria-modal="true" aria-label="Command menu">
      <div class="hx-cmd-head">
        <span class="hx-icon">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
            <circle cx="7" cy="7" r="4.5"></circle>
            <path d="M10.5 10.5L14 14"></path>
          </svg>
        </span>
        <input class="hx-cmd-input" type="text" role="combobox" aria-expanded="true" aria-controls="cmd-list" aria-label="Search bots, teams, settings, MCP servers, skills, plugins, pages and actions" placeholder="Search or run a command …" autoFocus value="xyz">
        <span class="hx-keys">
          <kbd class="hx-kbd">Esc</kbd>
        </span>
      </div>
      <div class="hx-cmd-list" id="cmd-list" role="listbox" aria-label="Results">
        <div class="hx-cmd-empty" role="status">Nothing found for “xyz”. Try a bot, a team, a setting, or words like “add” or “mcp”.</div>
      </div>
      <div class="hx-cmd-foot">
        <span class="hx-cmd-hint"><span class="hx-keys"><kbd class="hx-kbd">↑</kbd><kbd class="hx-kbd">↓</kbd></span> Move</span>
        <span class="hx-cmd-hint"><span class="hx-keys"><kbd class="hx-kbd">Enter</kbd></span> Open</span>
        <span class="hx-cmd-hint"><span class="hx-keys"><kbd class="hx-kbd">Esc</kbd></span> Close</span>
      </div>
    </div>
  </div>
  ```

## Keyboard shortcuts

- **Artifact version:** `1795984361-438f`
- **Issue:** #60
- **What shows:** A modal dialog (`hx-dialog`) centred over a dimmed page. Its head holds the title "Keyboard shortcuts", the description "On Windows and Linux, use Ctrl instead of ⌘." and a small ghost close button on the right. The body (`hx-shortcuts`) holds three groups with a small title each (Navigation, Chat, Help); each row has the action on the left and its key caps (`hx-kbd`) on the right.
- **Transitions:**
  - Close button or `Esc` → closes the dialog
  - Click outside → closes the dialog

- **Copy:**

  | English                                      | German                                     |
  | -------------------------------------------- | ------------------------------------------ |
  | Keyboard shortcuts                           | Tastenkürzel                               |
  | On Windows and Linux, use Ctrl instead of ⌘. | Unter Windows und Linux nimm Strg statt ⌘. |
  | Close                                        | Schließen                                  |
  | Navigation                                   | Navigation                                 |
  | Open the command menu                        | Befehlsmenü öffnen                         |
  | ⌘                                            | ⌘                                          |
  | K                                            | K                                          |
  | Show or hide the navigation                  | Navigation ein- oder ausblenden            |
  | B                                            | B                                          |
  | Show or hide the side panel                  | Seitenleiste ein- oder ausblenden          |
  | .                                            | .                                          |
  | Close a menu, a dialog or the side panel     | Menü, Dialog oder Seitenleiste schließen   |
  | Esc                                          | Esc                                        |
  | Chat                                         | Chat                                       |
  | Send the message                             | Nachricht senden                           |
  | Enter                                        | Enter                                      |
  | Start a new line                             | Neue Zeile beginnen                        |
  | Shift                                        | Shift                                      |
  | Mention a bot or a person                    | Bot oder Person erwähnen                   |
  | @                                            | @                                          |
  | Help                                         | Hilfe                                      |
  | Show this list                               | Diese Liste zeigen                         |
  | ?                                            | ?                                          |
  | pulk                                         | pulk                                       |
  | Collapse navigation (⌘B)                     | Navigation einklappen (⌘B)                 |
  | Search                                       | Suchen                                     |
  | Needs you: 4 waiting                         | Braucht dich: 4 warten                     |
  | Needs you, 4 waiting                         | Braucht dich, 4 warten                     |
  | Needs you                                    | Braucht dich                               |
  | 4                                            | 4                                          |
  | Bots                                         | Bots                                       |
  | Reviewer, needs approval                     | Reviewer, wartet auf Freigabe              |
  | Reviewer                                     | Reviewer                                   |
  | needs approval                               | wartet auf Freigabe                        |
  | Builder, working                             | Builder, arbeitet                          |
  | Builder                                      | Builder                                    |
  | working                                      | arbeitet                                   |
  | Researcher, has a question                   | Researcher, hat eine Frage                 |
  | Researcher                                   | Researcher                                 |
  | has a question                               | hat eine Frage                             |
  | Inbox, ready                                 | Inbox, bereit                              |
  | Inbox                                        | Inbox                                      |
  | ready                                        | bereit                                     |
  | Deploy, blocked                              | Deploy, blockiert                          |
  | Deploy                                       | Deploy                                     |
  | blocked                                      | blockiert                                  |
  | New bot                                      | Neuer Bot                                  |
  | +                                            | +                                          |
  | Teams                                        | Teams                                      |
  | Team release                                 | Team release                               |
  | Re                                           | Re                                         |
  | release                                      | release                                    |
  | Team docs                                    | Team docs                                  |
  | Do                                           | Do                                         |
  | docs                                         | docs                                       |
  | New team                                     | Neues Team                                 |
  | Sam Example, account menu                    | Sam Example, Kontomenü                     |
  | Sam Example                                  | Sam Example                                |
  | @sam                                         | @sam                                       |
  | Page title                                   | Seitentitel                                |
  | Page actions                                 | Seitenaktionen                             |
  | Page content                                 | Seiteninhalt                               |

- **Markup:**

  ```html
  <div class="hx-shell-layer">
    <div class="hx-dialog" role="dialog" aria-modal="true" aria-labelledby="kb-title">
      <div class="hx-dialog-header hx-dialog-header--close">
        <div class="hx-grow">
          <h2 class="hx-dialog-title" id="kb-title">Keyboard shortcuts</h2>
          <p class="hx-dialog-desc">On Windows and Linux, use Ctrl instead of ⌘.</p>
        </div>
        <button type="button" class="hx-btn hx-btn--ghost hx-btn--icon hx-btn--sm" aria-label="Close">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
            <path d="M3 3l8 8M11 3l-8 8"></path>
          </svg>
        </button>
      </div>
      <div class="hx-dialog-body hx-shortcuts">
        <div class="hx-shortcut-group">
          <h3 class="hx-shortcut-title">Navigation</h3>
          <div class="hx-shortcut">
            <span>Open the command menu</span>
            <span class="hx-keys">
              <kbd class="hx-kbd">⌘</kbd>
              <kbd class="hx-kbd">K</kbd>
            </span>
          </div>
          <div class="hx-shortcut">
            <span>Show or hide the navigation</span>
            <span class="hx-keys">
              <kbd class="hx-kbd">⌘</kbd>
              <kbd class="hx-kbd">B</kbd>
            </span>
          </div>
          <div class="hx-shortcut">
            <span>Show or hide the side panel</span>
            <span class="hx-keys">
              <kbd class="hx-kbd">⌘</kbd>
              <kbd class="hx-kbd">.</kbd>
            </span>
          </div>
          <div class="hx-shortcut">
            <span>Close a menu, a dialog or the side panel</span>
            <span class="hx-keys">
              <kbd class="hx-kbd">Esc</kbd>
            </span>
          </div>
        </div>
        <div class="hx-shortcut-group">
          <h3 class="hx-shortcut-title">Chat</h3>
          <div class="hx-shortcut">
            <span>Send the message</span>
            <span class="hx-keys">
              <kbd class="hx-kbd">Enter</kbd>
            </span>
          </div>
          <div class="hx-shortcut">
            <span>Start a new line</span>
            <span class="hx-keys">
              <kbd class="hx-kbd">Shift</kbd>
              <kbd class="hx-kbd">Enter</kbd>
            </span>
          </div>
          <div class="hx-shortcut">
            <span>Mention a bot or a person</span>
            <span class="hx-keys">
              <kbd class="hx-kbd">@</kbd>
            </span>
          </div>
        </div>
        <div class="hx-shortcut-group">
          <h3 class="hx-shortcut-title">Help</h3>
          <div class="hx-shortcut">
            <span>Show this list</span>
            <span class="hx-keys">
              <kbd class="hx-kbd">?</kbd>
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
  ```

## Account menu – language

- **Artifact version:** `1796075448-d896`
- **Issue:** #60
- **What shows:** As "Account menu" (issue #61), with the row "Language" pressed. To the right of the account menu, its bottom aligned with the row, a submenu (`hx-menu--compact`, at least 184px wide) opens with one radio row per language, each named in its own language and marked with `lang`: "English" (checked, with ✓ at the end) and "Deutsch". The row "Language" shows the current language on its right.
- **Transitions:**
  - A language → switches the interface at once, closes the submenu, and the row shows the new language
  - `Esc` or "Language" again → closes the submenu

- **Copy:**

  | English                    | German                        |
  | -------------------------- | ----------------------------- |
  | Account menu               | Kontomenü                     |
  | Sam Example                | Sam Example                   |
  | sam@example.com            | sam@example.com               |
  | Settings                   | Einstellungen                 |
  | Security                   | Sicherheit                    |
  | API keys                   | API-Keys                      |
  | Machines                   | Maschinen                     |
  | Harnesses                  | Harnesses                     |
  | MCP servers                | MCP-Server                    |
  | Skills                     | Skills                        |
  | Plugins                    | Plugins                       |
  | Hub administration         | Hub-Verwaltung                |
  | Theme                      | Design                        |
  | Light                      | Hell                          |
  | Dark                       | Dunkel                        |
  | System                     | System                        |
  | Language                   | Sprache                       |
  | English                    | Englisch                      |
  | ✓                          | ✓                             |
  | Deutsch                    | Deutsch                       |
  | Keyboard shortcuts         | Tastenkürzel                  |
  | ?                          | ?                             |
  | Sign out                   | Abmelden                      |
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
  | @sam                       | @sam                          |
  | Page title                 | Seitentitel                   |
  | Page actions               | Seitenaktionen                |
  | Page content               | Seiteninhalt                  |

- **Markup:**

  ```html
  <div class="hx-popover hx-menu hx-menu--account" role="menu" aria-label="Account menu">
    <div class="hx-menu-header">
      <span class="hx-menu-name">Sam Example</span>
      <span class="hx-menu-meta">sam@example.com</span>
    </div>
    <div class="hx-menu-sep" role="separator"></div>
    <button type="button" role="menuitem" class="hx-sidebar-item">
      <span class="hx-sidebar-item-name">Settings</span>
    </button>
    <button type="button" role="menuitem" class="hx-sidebar-item">
      <span class="hx-sidebar-item-name">Security</span>
    </button>
    <button type="button" role="menuitem" class="hx-sidebar-item">
      <span class="hx-sidebar-item-name">API keys</span>
    </button>
    <div class="hx-menu-sep" role="separator"></div>
    <button type="button" role="menuitem" class="hx-sidebar-item">
      <span class="hx-sidebar-item-name">Machines</span>
    </button>
    <button type="button" role="menuitem" class="hx-sidebar-item">
      <span class="hx-sidebar-item-name">Harnesses</span>
    </button>
    <button type="button" role="menuitem" class="hx-sidebar-item">
      <span class="hx-sidebar-item-name">MCP servers</span>
    </button>
    <button type="button" role="menuitem" class="hx-sidebar-item">
      <span class="hx-sidebar-item-name">Skills</span>
    </button>
    <button type="button" role="menuitem" class="hx-sidebar-item">
      <span class="hx-sidebar-item-name">Plugins</span>
    </button>
    <div class="hx-menu-sep" role="separator"></div>
    <button type="button" role="menuitem" class="hx-sidebar-item">
      <span class="hx-sidebar-item-name">Hub administration</span>
    </button>
    <div class="hx-menu-sep" role="separator"></div>
    <div class="hx-menu-field">
      <span class="hx-menu-label" id="th-lbl">Theme</span>
      <div class="hx-seg hx-seg--fill" role="group" aria-labelledby="th-lbl">
        <button type="button" class="hx-btn hx-btn--sm hx-btn--secondary" aria-pressed="true">Light</button>
        <button type="button" class="hx-btn hx-btn--sm hx-btn--ghost" aria-pressed="false">Dark</button>
        <button type="button" class="hx-btn hx-btn--sm hx-btn--ghost" aria-pressed="false">System</button>
      </div>
    </div>
    <div>
      <button type="button" role="menuitem" aria-haspopup="menu" aria-expanded="true" class="hx-sidebar-item">
        <span class="hx-sidebar-item-name">Language</span>
        <span class="hx-sidebar-item-sub">English</span>
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M4.5 3l3 3-3 3"></path>
        </svg>
      </button>
      <div class="hx-popover hx-menu hx-menu--compact" role="menu" aria-label="Language">
        <button type="button" role="menuitemradio" aria-checked="true" lang="en" class="hx-sidebar-item">
          <span class="hx-sidebar-item-name">English</span>
          <span class="hx-menu-check" aria-hidden="true">✓</span>
        </button>
        <button type="button" role="menuitemradio" aria-checked="false" lang="de" class="hx-sidebar-item">
          <span class="hx-sidebar-item-name">Deutsch</span>
          <span class="hx-menu-check" aria-hidden="true"></span>
        </button>
      </div>
    </div>
    <button type="button" role="menuitem" class="hx-sidebar-item">
      <span class="hx-sidebar-item-name">Keyboard shortcuts</span>
      <span class="hx-keys">
        <kbd class="hx-kbd">?</kbd>
      </span>
    </button>
    <div class="hx-menu-sep" role="separator"></div>
    <button type="button" role="menuitem" class="hx-sidebar-item">
      <span class="hx-sidebar-item-name">Sign out</span>
    </button>
  </div>
  ```

## Devices

- **Desktop** (`data-device="desktop"`): as the states above. The navigation is open (280px) by default and can be collapsed to a rail (56px); the side panel sits next to the page and pushes it.
- **Tablet** (`data-device="tablet"`): the navigation is a rail of 56px by default; open (board "App shell · Tablet · Navigation open"), it lies 320px wide over the page. The side panel lies over the page. Every button in the head and every row of the navigation is at least 44px high, icon buttons 44 × 44px (touch rule G1). The command menu is a centred box without the footer with key hints; every hit is at least 44px high. The keyboard shortcuts dialog is a desktop layer; the screens show it on the desktop only.
- **Phone** (`data-device="mobile"`): no navigation on the page; a menu button on the left of the head opens it as a drawer (86 %, at most 320px) over a scrim (board "App shell · Phone · Navigation open"). The side panel fills the screen. Head padding 0 16px; actions in the head only as icons. The command menu fills the screen; in its head a small ghost button "Cancel" replaces the `Esc` key cap and closes it; there is no footer. Hits are at least 44px high.
- **Account menu – language**: desktop only in the screens. On tablet and phone the submenu follows the touch rules of the menu rows (G1).
