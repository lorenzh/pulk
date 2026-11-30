---

title: Machines screens
description: The screens of pairing and managing machines, exported from the Screens artifact, with layout, transitions, copy in English and German, and markup per state.
tags: [screens, ui, machines, design-system]
keywords: [machines, pulkd, pairing, connect a machine, grid list, machine detail, harnesses, remove machine, empty state, loading]
---

# Machines

Status: current

The machines are the computers the bots work on. Each runs the daemon pulkd and keeps its own harnesses and subscriptions. The area lists the machines, pairs a new one with a one-time code, shows the details of one machine and removes it.

Entry points: the page "Machines" in the navigation and in the command menu (`⌘K`), the action "Connect a machine" in the command menu, a machine named in the bot details, and the empty state of a new account.

The states below show the main region (`hx-shell-main`) of the app shell. The navigation on the left is the frame; the copy tables list the frame's rows after the region's rows. Template values (names, times, versions, codes, addresses) are the screens' examples.

The German copy was translated by the exporter and is confirmed at Spec approval.

## Machines

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** The head (56px, a fine line below) shows the title "Machines" on the left and, on the right, the primary button "Connect a machine" with a `+` icon. Below it a wide list column (`hx-page-col--wide`) with one muted sentence on top. The machines as a grid list (`hx-grid-list`): a head row with the columns Machine, Harnesses, Bots, pulkd and an empty last column; then one clickable row per machine. A row holds a status dot (filled when online, hollow when offline) with the name in bold and a muted line below ("Online · macOS", "Offline since 09:40 · macOS"); the harnesses as outline badges, a harness that is not signed in as a soft amber badge ("Codex · not signed in"); the bots as an overlapping avatar stack, or "No bots"; the pulkd version, with a soft blue badge "Update" when a newer one exists; and a chevron at the end.
- **Transitions:**
  - "Connect a machine" → "Connect – waiting"
  - A row → the detail of that machine ("Machine – online" or "Machine – offline")

- **Copy:**

  | English                                                                                     | German                                                                                          |
  | ------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
  | Machines                                                                                    | Maschinen                                                                                       |
  | Connect a machine                                                                           | Maschine verbinden                                                                              |
  | Computers your bots work on. Each runs pulkd and keeps its own harnesses and subscriptions. | Computer, auf denen deine Bots arbeiten. Auf jedem läuft pulkd, mit eigenen Harnesses und Abos. |
  | Machine                                                                                     | Maschine                                                                                        |
  | Harnesses                                                                                   | Harnesses                                                                                       |
  | Bots                                                                                        | Bots                                                                                            |
  | pulkd                                                                                       | pulkd                                                                                           |
  | studio-mac                                                                                  | studio-mac                                                                                      |
  | Online · macOS                                                                              | Online · macOS                                                                                  |
  | Claude Code                                                                                 | Claude Code                                                                                     |
  | Codex                                                                                       | Codex                                                                                           |
  | Builder, Reviewer, Inbox                                                                    | Builder, Reviewer, Inbox                                                                        |
  | 0.4.2                                                                                       | 0.4.2                                                                                           |
  | build-box                                                                                   | build-box                                                                                       |
  | Online · Linux                                                                              | Online · Linux                                                                                  |
  | Codex · not signed in                                                                       | Codex · nicht angemeldet                                                                        |
  | Researcher, Deploy                                                                          | Researcher, Deploy                                                                              |
  | 0.4.1                                                                                       | 0.4.1                                                                                           |
  | Update                                                                                      | Update                                                                                          |
  | laptop                                                                                      | laptop                                                                                          |
  | Offline since 09:40 · macOS                                                                 | Offline seit 09:40 · macOS                                                                      |
  | No bots                                                                                     | Keine Bots                                                                                      |
  | Navigation                                                                                  | Navigation                                                                                      |
  | pulk                                                                                        | pulk                                                                                            |
  | Collapse navigation (⌘B)                                                                    | Navigation einklappen (⌘B)                                                                      |
  | Search                                                                                      | Suchen                                                                                          |
  | ⌘                                                                                           | ⌘                                                                                               |
  | K                                                                                           | K                                                                                               |
  | Needs you: 4 waiting                                                                        | Braucht dich: 4 warten                                                                          |
  | Needs you, 4 waiting                                                                        | Braucht dich, 4 warten                                                                          |
  | Needs you                                                                                   | Braucht dich                                                                                    |
  | 4                                                                                           | 4                                                                                               |
  | Reviewer, needs approval                                                                    | Reviewer, wartet auf Freigabe                                                                   |
  | Reviewer                                                                                    | Reviewer                                                                                        |
  | needs approval                                                                              | wartet auf Freigabe                                                                             |
  | Builder, working                                                                            | Builder, arbeitet                                                                               |
  | Builder                                                                                     | Builder                                                                                         |
  | working                                                                                     | arbeitet                                                                                        |
  | Researcher, has a question                                                                  | Researcher, hat eine Frage                                                                      |
  | Researcher                                                                                  | Researcher                                                                                      |
  | has a question                                                                              | hat eine Frage                                                                                  |
  | Inbox, ready                                                                                | Inbox, bereit                                                                                   |
  | Inbox                                                                                       | Inbox                                                                                           |
  | ready                                                                                       | bereit                                                                                          |
  | Deploy, blocked                                                                             | Deploy, blockiert                                                                               |
  | Deploy                                                                                      | Deploy                                                                                          |
  | blocked                                                                                     | blockiert                                                                                       |
  | New bot                                                                                     | Neuer Bot                                                                                       |
  | +                                                                                           | +                                                                                               |
  | Teams                                                                                       | Teams                                                                                           |
  | Team release                                                                                | Team release                                                                                    |
  | Re                                                                                          | Re                                                                                              |
  | release                                                                                     | release                                                                                         |
  | Team docs                                                                                   | Team docs                                                                                       |
  | Do                                                                                          | Do                                                                                              |
  | docs                                                                                        | docs                                                                                            |
  | New team                                                                                    | Neues Team                                                                                      |
  | Sam Example, account menu                                                                   | Sam Example, Kontomenü                                                                          |
  | Sam Example                                                                                 | Sam Example                                                                                     |
  | @sam                                                                                        | @sam                                                                                            |

- **Markup:**

  ```html
  <div class="hx-shell-main">
    <header class="hx-shell-head">
      <div class="hx-shell-heading">
        <h1 class="hx-shell-title">Machines</h1>
      </div>
      <button type="button" class="hx-btn"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M8 3v10M3 8h10"></path></svg>Connect a machine</button>
    </header>
    <div class="hx-page-scroll">
      <div class="hx-page-col hx-page-col--wide hx-page-col--list">
        <p>Computers your bots work on. Each runs pulkd and keeps its own harnesses and subscriptions.</p>
        <div class="hx-grid-list" role="list">
          <div class="hx-grid-row hx-grid-row--head" role="row">
            <span>Machine</span>
            <span>Harnesses</span>
            <span>Bots</span>
            <span>pulkd</span>
            <span></span>
          </div>
          <button type="button" class="hx-grid-row">
            <span>
              <span class="hx-dot" data-on="true" aria-hidden="true"></span>
              <span>
                <b>studio-mac</b>
                <span>Online · macOS</span>
              </span>
            </span>
            <span class="hx-tags">
              <span class="hx-badge hx-badge--outline">Claude Code</span>
              <span class="hx-badge hx-badge--outline">Codex</span>
            </span>
            <span class="hx-avatar-stack" role="img" aria-label="Builder, Reviewer, Inbox">
              <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
                <!-- penguin -->
              </span>
              <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
                <!-- penguin -->
              </span>
              <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
                <!-- penguin -->
              </span>
            </span>
            <span>0.4.2</span>
            <span class="hx-icon" aria-hidden="true">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M4.5 3l3 3-3 3"></path>
              </svg>
            </span>
          </button>
          <button type="button" class="hx-grid-row">
            <span>
              <span class="hx-dot" data-on="true" aria-hidden="true"></span>
              <span>
                <b>build-box</b>
                <span>Online · Linux</span>
              </span>
            </span>
            <span class="hx-tags">
              <span class="hx-badge hx-badge--outline">Claude Code</span>
              <span class="hx-badge hx-badge--warn-soft">Codex · not signed in</span>
            </span>
            <span class="hx-avatar-stack" role="img" aria-label="Researcher, Deploy">
              <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
                <!-- penguin -->
              </span>
              <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
                <!-- penguin -->
              </span>
            </span>
            <span>0.4.1 <span class="hx-badge hx-badge--info-soft">Update</span></span>
            <span class="hx-icon" aria-hidden="true">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M4.5 3l3 3-3 3"></path>
              </svg>
            </span>
          </button>
          <button type="button" class="hx-grid-row">
            <span>
              <span class="hx-dot" data-on="false" aria-hidden="true"></span>
              <span>
                <b>laptop</b>
                <span>Offline since 09:40 · macOS</span>
              </span>
            </span>
            <span class="hx-tags">
              <span class="hx-badge hx-badge--outline">Claude Code</span>
            </span>
            <span>No bots</span>
            <span>0.4.2</span>
            <span class="hx-icon" aria-hidden="true">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M4.5 3l3 3-3 3"></path>
              </svg>
            </span>
          </button>
        </div>
      </div>
    </div>
  </div>
  ```

## Machines – loading

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** The head (56px, a fine line below) shows the title "Machines" on the left and, on the right, the primary button "Connect a machine" with a `+` icon. Below it a wide list column (`hx-page-col--wide`) with one muted sentence on top. In place of the list three loading rows (`hx-grid-row--loading`), each with a round skeleton and two skeleton bars. The list is a status region named "Loading machines".
- **Transitions:**
  - Loaded → "Machines", or "Machines – none yet"
  - The hub does not answer → "Machines – could not load"

- **Copy:**

  | English                                                                                     | German                                                                                          |
  | ------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
  | Machines                                                                                    | Maschinen                                                                                       |
  | Computers your bots work on. Each runs pulkd and keeps its own harnesses and subscriptions. | Computer, auf denen deine Bots arbeiten. Auf jedem läuft pulkd, mit eigenen Harnesses und Abos. |
  | Loading machines                                                                            | Lädt Maschinen                                                                                  |
  | Navigation                                                                                  | Navigation                                                                                      |
  | pulk                                                                                        | pulk                                                                                            |
  | Collapse navigation (⌘B)                                                                    | Navigation einklappen (⌘B)                                                                      |
  | Search                                                                                      | Suchen                                                                                          |
  | ⌘                                                                                           | ⌘                                                                                               |
  | K                                                                                           | K                                                                                               |
  | Needs you: 4 waiting                                                                        | Braucht dich: 4 warten                                                                          |
  | Needs you, 4 waiting                                                                        | Braucht dich, 4 warten                                                                          |
  | Needs you                                                                                   | Braucht dich                                                                                    |
  | 4                                                                                           | 4                                                                                               |
  | Bots                                                                                        | Bots                                                                                            |
  | Reviewer, needs approval                                                                    | Reviewer, wartet auf Freigabe                                                                   |
  | Reviewer                                                                                    | Reviewer                                                                                        |
  | needs approval                                                                              | wartet auf Freigabe                                                                             |
  | Builder, working                                                                            | Builder, arbeitet                                                                               |
  | Builder                                                                                     | Builder                                                                                         |
  | working                                                                                     | arbeitet                                                                                        |
  | Researcher, has a question                                                                  | Researcher, hat eine Frage                                                                      |
  | Researcher                                                                                  | Researcher                                                                                      |
  | has a question                                                                              | hat eine Frage                                                                                  |
  | Inbox, ready                                                                                | Inbox, bereit                                                                                   |
  | Inbox                                                                                       | Inbox                                                                                           |
  | ready                                                                                       | bereit                                                                                          |
  | Deploy, blocked                                                                             | Deploy, blockiert                                                                               |
  | Deploy                                                                                      | Deploy                                                                                          |
  | blocked                                                                                     | blockiert                                                                                       |
  | New bot                                                                                     | Neuer Bot                                                                                       |
  | +                                                                                           | +                                                                                               |
  | Teams                                                                                       | Teams                                                                                           |
  | Team release                                                                                | Team release                                                                                    |
  | Re                                                                                          | Re                                                                                              |
  | release                                                                                     | release                                                                                         |
  | Team docs                                                                                   | Team docs                                                                                       |
  | Do                                                                                          | Do                                                                                              |
  | docs                                                                                        | docs                                                                                            |
  | New team                                                                                    | Neues Team                                                                                      |
  | Sam Example, account menu                                                                   | Sam Example, Kontomenü                                                                          |
  | Sam Example                                                                                 | Sam Example                                                                                     |
  | @sam                                                                                        | @sam                                                                                            |

- **Markup:**

  ```html
  <div class="hx-shell-main">
    <header class="hx-shell-head">
      <div class="hx-shell-heading">
        <h1 class="hx-shell-title">Machines</h1>
      </div>
    </header>
    <div class="hx-page-scroll">
      <div class="hx-page-col hx-page-col--wide hx-page-col--list">
        <p>Computers your bots work on. Each runs pulkd and keeps its own harnesses and subscriptions.</p>
        <div class="hx-grid-list" role="status" aria-label="Loading machines">
          <div class="hx-grid-row hx-grid-row--loading">
            <span class="hx-skel"></span>
            <span>
              <span class="hx-skel"></span>
              <span class="hx-skel"></span>
            </span>
          </div>
          <div class="hx-grid-row hx-grid-row--loading">
            <span class="hx-skel"></span>
            <span>
              <span class="hx-skel"></span>
              <span class="hx-skel"></span>
            </span>
          </div>
          <div class="hx-grid-row hx-grid-row--loading">
            <span class="hx-skel"></span>
            <span>
              <span class="hx-skel"></span>
              <span class="hx-skel"></span>
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
  ```

## Machines – could not load

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** The head (56px, a fine line below) shows the title "Machines" on the left and, on the right, the primary button "Connect a machine" with a `+` icon. Below it a wide list column (`hx-page-col--wide`). Only an alert box (`hx-alert`): "Your machines could not be loaded." in bold, followed by "The hub did not answer. Your bots keep working.", and on its right the outline button "Try again".
- **Transitions:**
  - "Try again" → "Machines – loading"
  - "Connect a machine" → "Connect – waiting"

- **Copy:**

  | English                                         | German                                                     |
  | ----------------------------------------------- | ---------------------------------------------------------- |
  | Machines                                        | Maschinen                                                  |
  | Your machines could not be loaded.              | Deine Maschinen konnten nicht geladen werden.              |
  | The hub did not answer. Your bots keep working. | Der Hub hat nicht geantwortet. Deine Bots arbeiten weiter. |
  | Try again                                       | Erneut versuchen                                           |
  | Navigation                                      | Navigation                                                 |
  | pulk                                            | pulk                                                       |
  | Collapse navigation (⌘B)                        | Navigation einklappen (⌘B)                                 |
  | Search                                          | Suchen                                                     |
  | ⌘                                               | ⌘                                                          |
  | K                                               | K                                                          |
  | Needs you: 4 waiting                            | Braucht dich: 4 warten                                     |
  | Needs you, 4 waiting                            | Braucht dich, 4 warten                                     |
  | Needs you                                       | Braucht dich                                               |
  | 4                                               | 4                                                          |
  | Bots                                            | Bots                                                       |
  | Reviewer, needs approval                        | Reviewer, wartet auf Freigabe                              |
  | Reviewer                                        | Reviewer                                                   |
  | needs approval                                  | wartet auf Freigabe                                        |
  | Builder, working                                | Builder, arbeitet                                          |
  | Builder                                         | Builder                                                    |
  | working                                         | arbeitet                                                   |
  | Researcher, has a question                      | Researcher, hat eine Frage                                 |
  | Researcher                                      | Researcher                                                 |
  | has a question                                  | hat eine Frage                                             |
  | Inbox, ready                                    | Inbox, bereit                                              |
  | Inbox                                           | Inbox                                                      |
  | ready                                           | bereit                                                     |
  | Deploy, blocked                                 | Deploy, blockiert                                          |
  | Deploy                                          | Deploy                                                     |
  | blocked                                         | blockiert                                                  |
  | New bot                                         | Neuer Bot                                                  |
  | +                                               | +                                                          |
  | Teams                                           | Teams                                                      |
  | Team release                                    | Team release                                               |
  | Re                                              | Re                                                         |
  | release                                         | release                                                    |
  | Team docs                                       | Team docs                                                  |
  | Do                                              | Do                                                         |
  | docs                                            | docs                                                       |
  | New team                                        | Neues Team                                                 |
  | Sam Example, account menu                       | Sam Example, Kontomenü                                     |
  | Sam Example                                     | Sam Example                                                |
  | @sam                                            | @sam                                                       |

- **Markup:**

  ```html
  <div class="hx-shell-main">
    <header class="hx-shell-head">
      <div class="hx-shell-heading">
        <h1 class="hx-shell-title">Machines</h1>
      </div>
    </header>
    <div class="hx-page-scroll">
      <div class="hx-page-col hx-page-col--wide hx-page-col--list">
        <div class="hx-alert" role="alert">
          <div><b>Your machines could not be loaded.</b> The hub did not answer. Your bots keep working.</div>
          <button type="button" class="hx-btn hx-btn--outline">Try again</button>
        </div>
      </div>
    </div>
  </div>
  ```

## Machines – none yet

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** The head shows only the title "Machines". The page column holds an empty state (`hx-empty`) with the title "No machines yet", one sentence, and the primary button "Connect a machine" with a `+` icon.
- **Transitions:**
  - "Connect a machine" → "Connect – waiting"

- **Copy:**

  | English                                                                        | German                                                                                              |
  | ------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------- |
  | Machines                                                                       | Maschinen                                                                                           |
  | No machines yet                                                                | Noch keine Maschinen                                                                                |
  | A bot runs on one of your own computers. Connect one to create your first bot. | Ein Bot läuft auf einem deiner eigenen Computer. Verbinde einen, um deinen ersten Bot zu erstellen. |
  | Connect a machine                                                              | Maschine verbinden                                                                                  |
  | Navigation                                                                     | Navigation                                                                                          |
  | pulk                                                                           | pulk                                                                                                |
  | Collapse navigation (⌘B)                                                       | Navigation einklappen (⌘B)                                                                          |
  | Search                                                                         | Suchen                                                                                              |
  | ⌘                                                                              | ⌘                                                                                                   |
  | K                                                                              | K                                                                                                   |
  | Needs you: 4 waiting                                                           | Braucht dich: 4 warten                                                                              |
  | Needs you, 4 waiting                                                           | Braucht dich, 4 warten                                                                              |
  | Needs you                                                                      | Braucht dich                                                                                        |
  | 4                                                                              | 4                                                                                                   |
  | Bots                                                                           | Bots                                                                                                |
  | Reviewer, needs approval                                                       | Reviewer, wartet auf Freigabe                                                                       |
  | Reviewer                                                                       | Reviewer                                                                                            |
  | needs approval                                                                 | wartet auf Freigabe                                                                                 |
  | Builder, working                                                               | Builder, arbeitet                                                                                   |
  | Builder                                                                        | Builder                                                                                             |
  | working                                                                        | arbeitet                                                                                            |
  | Researcher, has a question                                                     | Researcher, hat eine Frage                                                                          |
  | Researcher                                                                     | Researcher                                                                                          |
  | has a question                                                                 | hat eine Frage                                                                                      |
  | Inbox, ready                                                                   | Inbox, bereit                                                                                       |
  | Inbox                                                                          | Inbox                                                                                               |
  | ready                                                                          | bereit                                                                                              |
  | Deploy, blocked                                                                | Deploy, blockiert                                                                                   |
  | Deploy                                                                         | Deploy                                                                                              |
  | blocked                                                                        | blockiert                                                                                           |
  | New bot                                                                        | Neuer Bot                                                                                           |
  | +                                                                              | +                                                                                                   |
  | Teams                                                                          | Teams                                                                                               |
  | Team release                                                                   | Team release                                                                                        |
  | Re                                                                             | Re                                                                                                  |
  | release                                                                        | release                                                                                             |
  | Team docs                                                                      | Team docs                                                                                           |
  | Do                                                                             | Do                                                                                                  |
  | docs                                                                           | docs                                                                                                |
  | New team                                                                       | Neues Team                                                                                          |
  | Sam Example, account menu                                                      | Sam Example, Kontomenü                                                                              |
  | Sam Example                                                                    | Sam Example                                                                                         |
  | @sam                                                                           | @sam                                                                                                |

- **Markup:**

  ```html
  <div class="hx-shell-main">
    <header class="hx-shell-head">
      <div class="hx-shell-heading">
        <h1 class="hx-shell-title">Machines</h1>
      </div>
    </header>
    <div class="hx-page-scroll">
      <div class="hx-page-col hx-page-col--list">
        <div class="hx-empty">
          <div class="hx-empty-body">
            <h2 class="hx-empty-title">No machines yet</h2>
            <p class="hx-empty-text">A bot runs on one of your own computers. Connect one to create your first bot.</p>
          </div>
          <div class="hx-empty-actions">
            <button type="button" class="hx-btn"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M8 3v10M3 8h10"></path></svg>Connect a machine</button>
          </div>
        </div>
      </div>
    </div>
  </div>
  ```

## Connect – waiting

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** The head shows a breadcrumb (`hx-crumb`): the link "Machines", a chevron, and the current page as title. "Connect a machine". Below it the page column with one sentence on top and, at the bottom of the page, a footer bar (`hx-page-foot`) with the actions. A code block with the head "Terminal" and a ghost "Copy" button holds two commands, each after a `$` prompt: the install line and `pulkd pair` with the hub address and the one-time code. Below it a status line with the `thinking` mark, "Waiting for the machine …" and, muted, "Code valid for 10 minutes"; then a hint. The footer holds the outline button "Cancel".
- **Transitions:**
  - "Copy" → copies the commands
  - A machine answers → "Connect – machine answered"
  - 10 minutes without an answer → "Connect – code expired"
  - "Cancel" or the breadcrumb "Machines" → "Machines"

- **Copy:**

  | English                                                                                                | German                                                                                                                    |
  | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------- |
  | Breadcrumb                                                                                             | Brotkrumen                                                                                                                |
  | Machines                                                                                               | Maschinen                                                                                                                 |
  | Connect a machine                                                                                      | Maschine verbinden                                                                                                        |
  | Run this on the computer you want to add. The page continues by itself as soon as the machine answers. | Führ das auf dem Computer aus, den du hinzufügen willst. Die Seite geht von selbst weiter, sobald die Maschine antwortet. |
  | Terminal                                                                                               | Terminal                                                                                                                  |
  | Copy                                                                                                   | Kopieren                                                                                                                  |
  | $                                                                                                      | $                                                                                                                         |
  | curl -fsSL https://get.pulk.example \| sh                                                              | curl -fsSL https://get.pulk.example \| sh                                                                                 |
  | pulkd pair --hub https://hub.example --code 7KQ2-M9XD                                                  | pulkd pair --hub https://hub.example --code 7KQ2-M9XD                                                                     |
  | Waiting for the machine …                                                                              | Warte auf die Maschine …                                                                                                  |
  | Code valid for 10 minutes                                                                              | Code 10 Minuten gültig                                                                                                    |
  | pulkd is already installed there? Then the second line is enough. Windows is not supported yet.        | pulkd ist dort schon installiert? Dann reicht die zweite Zeile. Windows wird noch nicht unterstützt.                      |
  | Cancel                                                                                                 | Abbrechen                                                                                                                 |
  | Navigation                                                                                             | Navigation                                                                                                                |
  | pulk                                                                                                   | pulk                                                                                                                      |
  | Collapse navigation (⌘B)                                                                               | Navigation einklappen (⌘B)                                                                                                |
  | Search                                                                                                 | Suchen                                                                                                                    |
  | ⌘                                                                                                      | ⌘                                                                                                                         |
  | K                                                                                                      | K                                                                                                                         |
  | Needs you: 4 waiting                                                                                   | Braucht dich: 4 warten                                                                                                    |
  | Needs you, 4 waiting                                                                                   | Braucht dich, 4 warten                                                                                                    |
  | Needs you                                                                                              | Braucht dich                                                                                                              |
  | 4                                                                                                      | 4                                                                                                                         |
  | Bots                                                                                                   | Bots                                                                                                                      |
  | Reviewer, needs approval                                                                               | Reviewer, wartet auf Freigabe                                                                                             |
  | Reviewer                                                                                               | Reviewer                                                                                                                  |
  | needs approval                                                                                         | wartet auf Freigabe                                                                                                       |
  | Builder, working                                                                                       | Builder, arbeitet                                                                                                         |
  | Builder                                                                                                | Builder                                                                                                                   |
  | working                                                                                                | arbeitet                                                                                                                  |
  | Researcher, has a question                                                                             | Researcher, hat eine Frage                                                                                                |
  | Researcher                                                                                             | Researcher                                                                                                                |
  | has a question                                                                                         | hat eine Frage                                                                                                            |
  | Inbox, ready                                                                                           | Inbox, bereit                                                                                                             |
  | Inbox                                                                                                  | Inbox                                                                                                                     |
  | ready                                                                                                  | bereit                                                                                                                    |
  | Deploy, blocked                                                                                        | Deploy, blockiert                                                                                                         |
  | Deploy                                                                                                 | Deploy                                                                                                                    |
  | blocked                                                                                                | blockiert                                                                                                                 |
  | New bot                                                                                                | Neuer Bot                                                                                                                 |
  | +                                                                                                      | +                                                                                                                         |
  | Teams                                                                                                  | Teams                                                                                                                     |
  | Team release                                                                                           | Team release                                                                                                              |
  | Re                                                                                                     | Re                                                                                                                        |
  | release                                                                                                | release                                                                                                                   |
  | Team docs                                                                                              | Team docs                                                                                                                 |
  | Do                                                                                                     | Do                                                                                                                        |
  | docs                                                                                                   | docs                                                                                                                      |
  | New team                                                                                               | Neues Team                                                                                                                |
  | Sam Example, account menu                                                                              | Sam Example, Kontomenü                                                                                                    |
  | Sam Example                                                                                            | Sam Example                                                                                                               |
  | @sam                                                                                                   | @sam                                                                                                                      |

- **Markup:**

  ```html
  <div class="hx-shell-main">
    <header class="hx-shell-head">
      <div class="hx-shell-heading">
        <nav aria-label="Breadcrumb" class="hx-crumb">
          <a href="#">Machines</a>
          <span class="hx-icon" aria-hidden="true">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M4.5 3l3 3-3 3"></path>
            </svg>
          </span>
          <h1>Connect a machine</h1>
        </nav>
      </div>
    </header>
    <div class="hx-page-scroll">
      <div class="hx-page-col hx-page-col--list">
        <p>Run this on the computer you want to add. The page continues by itself as soon as the machine answers.</p>
        <div>
          <div class="hx-code">
            <div class="hx-code-head">
              <span>Terminal</span>
              <button type="button" class="hx-btn hx-btn--ghost hx-btn--sm">Copy</button>
            </div>
            <pre><span class="t-prompt">$</span> curl -fsSL https://get.pulk.example | sh <span class="t-prompt">$</span> pulkd pair --hub https://hub.example --code 7KQ2-M9XD</pre>
          </div>
          <div role="status">
            <span class="hx-mark" data-state="thinking" aria-hidden="true"></span>
            <span>Waiting for the machine …</span>
            <span>Code valid for 10 minutes</span>
          </div>
          <p class="hx-hint">pulkd is already installed there? Then the second line is enough. Windows is not supported yet.</p>
        </div>
      </div>
    </div>
    <div class="hx-page-foot">
      <div class="hx-page-col">
        <button type="button" class="hx-btn hx-btn--outline">Cancel</button>
      </div>
    </div>
  </div>
  ```

## Connect – code expired

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** The head shows a breadcrumb (`hx-crumb`): the link "Machines", a chevron, and the current page as title. "Connect a machine". Below it the page column with one sentence on top and, at the bottom of the page, a footer bar (`hx-page-foot`) with the actions. In place of the commands an alert box (`hx-alert`): "The code expired." in bold, "No machine answered within 10 minutes. Nothing was connected.", and on its right the primary button "Get a new code". Below it a hint with `pulkd status` in mono. The footer holds "Cancel".
- **Transitions:**
  - "Get a new code" → "Connect – waiting" with a new code
  - "Cancel" → "Machines"

- **Copy:**

  | English                                                                                                | German                                                                                                                    |
  | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------- |
  | Breadcrumb                                                                                             | Brotkrumen                                                                                                                |
  | Machines                                                                                               | Maschinen                                                                                                                 |
  | Connect a machine                                                                                      | Maschine verbinden                                                                                                        |
  | Run this on the computer you want to add. The page continues by itself as soon as the machine answers. | Führ das auf dem Computer aus, den du hinzufügen willst. Die Seite geht von selbst weiter, sobald die Maschine antwortet. |
  | The code expired.                                                                                      | Der Code ist abgelaufen.                                                                                                  |
  | No machine answered within 10 minutes. Nothing was connected.                                          | Innerhalb von 10 Minuten hat keine Maschine geantwortet. Es wurde nichts verbunden.                                       |
  | Get a new code                                                                                         | Neuen Code holen                                                                                                          |
  | If pulkd reported an error on the machine, run                                                         | Wenn pulkd auf der Maschine einen Fehler gemeldet hat, führ dort                                                          |
  | pulkd status                                                                                           | pulkd status                                                                                                              |
  | there to see why.                                                                                      | aus, um den Grund zu sehen.                                                                                               |
  | Cancel                                                                                                 | Abbrechen                                                                                                                 |
  | Navigation                                                                                             | Navigation                                                                                                                |
  | pulk                                                                                                   | pulk                                                                                                                      |
  | Collapse navigation (⌘B)                                                                               | Navigation einklappen (⌘B)                                                                                                |
  | Search                                                                                                 | Suchen                                                                                                                    |
  | ⌘                                                                                                      | ⌘                                                                                                                         |
  | K                                                                                                      | K                                                                                                                         |
  | Needs you: 4 waiting                                                                                   | Braucht dich: 4 warten                                                                                                    |
  | Needs you, 4 waiting                                                                                   | Braucht dich, 4 warten                                                                                                    |
  | Needs you                                                                                              | Braucht dich                                                                                                              |
  | 4                                                                                                      | 4                                                                                                                         |
  | Bots                                                                                                   | Bots                                                                                                                      |
  | Reviewer, needs approval                                                                               | Reviewer, wartet auf Freigabe                                                                                             |
  | Reviewer                                                                                               | Reviewer                                                                                                                  |
  | needs approval                                                                                         | wartet auf Freigabe                                                                                                       |
  | Builder, working                                                                                       | Builder, arbeitet                                                                                                         |
  | Builder                                                                                                | Builder                                                                                                                   |
  | working                                                                                                | arbeitet                                                                                                                  |
  | Researcher, has a question                                                                             | Researcher, hat eine Frage                                                                                                |
  | Researcher                                                                                             | Researcher                                                                                                                |
  | has a question                                                                                         | hat eine Frage                                                                                                            |
  | Inbox, ready                                                                                           | Inbox, bereit                                                                                                             |
  | Inbox                                                                                                  | Inbox                                                                                                                     |
  | ready                                                                                                  | bereit                                                                                                                    |
  | Deploy, blocked                                                                                        | Deploy, blockiert                                                                                                         |
  | Deploy                                                                                                 | Deploy                                                                                                                    |
  | blocked                                                                                                | blockiert                                                                                                                 |
  | New bot                                                                                                | Neuer Bot                                                                                                                 |
  | +                                                                                                      | +                                                                                                                         |
  | Teams                                                                                                  | Teams                                                                                                                     |
  | Team release                                                                                           | Team release                                                                                                              |
  | Re                                                                                                     | Re                                                                                                                        |
  | release                                                                                                | release                                                                                                                   |
  | Team docs                                                                                              | Team docs                                                                                                                 |
  | Do                                                                                                     | Do                                                                                                                        |
  | docs                                                                                                   | docs                                                                                                                      |
  | New team                                                                                               | Neues Team                                                                                                                |
  | Sam Example, account menu                                                                              | Sam Example, Kontomenü                                                                                                    |
  | Sam Example                                                                                            | Sam Example                                                                                                               |
  | @sam                                                                                                   | @sam                                                                                                                      |

- **Markup:**

  ```html
  <div class="hx-shell-main">
    <header class="hx-shell-head">
      <div class="hx-shell-heading">
        <nav aria-label="Breadcrumb" class="hx-crumb">
          <a href="#">Machines</a>
          <span class="hx-icon" aria-hidden="true">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M4.5 3l3 3-3 3"></path>
            </svg>
          </span>
          <h1>Connect a machine</h1>
        </nav>
      </div>
    </header>
    <div class="hx-page-scroll">
      <div class="hx-page-col hx-page-col--list">
        <p>Run this on the computer you want to add. The page continues by itself as soon as the machine answers.</p>
        <div>
          <div class="hx-alert" role="alert">
            <div><b>The code expired.</b> No machine answered within 10 minutes. Nothing was connected.</div>
            <button type="button" class="hx-btn">Get a new code</button>
          </div>
          <p class="hx-hint">If pulkd reported an error on the machine, run <span>pulkd status</span> there to see why.</p>
        </div>
      </div>
    </div>
    <div class="hx-page-foot">
      <div class="hx-page-col">
        <button type="button" class="hx-btn hx-btn--outline">Cancel</button>
      </div>
    </div>
  </div>
  ```

## Connect – machine answered

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** The head shows a breadcrumb (`hx-crumb`): the link "Machines", a chevron, and the current page as title. "Connect a machine". Below it the page column with one sentence on top and, at the bottom of the page, a footer bar (`hx-page-foot`) with the actions. A green callout (`hx-callout--ok`) with a check icon and "A machine answered with code 7KQ2-M9XD" in bold; the machine's data as key-value rows (System, pulkd, Harnesses as a soft amber badge "Claude Code · not signed in", Connected from with the IP address); the field "Name" with the value "nas" and a hint; and a blue info callout about signing in to the harness. The footer holds the outline button "Not my machine" and the primary "Add machine" on the right.
- **Transitions:**
  - "Add machine" → the machine is added under its name; then its detail ("Machine – online")
  - "Not my machine" → refuses the machine; back to "Machines"

- **Copy:**

  | English                                                                                      | German                                                                                                    |
  | -------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
  | Breadcrumb                                                                                   | Brotkrumen                                                                                                |
  | Machines                                                                                     | Maschinen                                                                                                 |
  | Connect a machine                                                                            | Maschine verbinden                                                                                        |
  | Check that this is your machine before you add it.                                           | Prüf, dass das deine Maschine ist, bevor du sie hinzufügst.                                               |
  | A machine answered with code 7KQ2-M9XD                                                       | Eine Maschine hat mit dem Code 7KQ2-M9XD geantwortet                                                      |
  | System                                                                                       | System                                                                                                    |
  | Linux · arm64                                                                                | Linux · arm64                                                                                             |
  | pulkd                                                                                        | pulkd                                                                                                     |
  | 0.4.2                                                                                        | 0.4.2                                                                                                     |
  | Harnesses                                                                                    | Harnesses                                                                                                 |
  | Claude Code · not signed in                                                                  | Claude Code · nicht angemeldet                                                                            |
  | Connected from                                                                               | Verbunden von                                                                                             |
  | 192.168.1.20                                                                                 | 192.168.1.20                                                                                              |
  | Name                                                                                         | Name                                                                                                      |
  | How the machine appears in pulk. Taken from its host name.                                   | So erscheint die Maschine in pulk. Aus ihrem Hostnamen übernommen.                                        |
  | After adding, sign in to Claude Code on nas once. Bots then use your own subscription there. | Melde dich nach dem Hinzufügen einmal auf nas bei Claude Code an. Bots nutzen dann dort dein eigenes Abo. |
  | Not my machine                                                                               | Nicht meine Maschine                                                                                      |
  | Add machine                                                                                  | Maschine hinzufügen                                                                                       |
  | nas                                                                                          | nas                                                                                                       |
  | Navigation                                                                                   | Navigation                                                                                                |
  | pulk                                                                                         | pulk                                                                                                      |
  | Collapse navigation (⌘B)                                                                     | Navigation einklappen (⌘B)                                                                                |
  | Search                                                                                       | Suchen                                                                                                    |
  | ⌘                                                                                            | ⌘                                                                                                         |
  | K                                                                                            | K                                                                                                         |
  | Needs you: 4 waiting                                                                         | Braucht dich: 4 warten                                                                                    |
  | Needs you, 4 waiting                                                                         | Braucht dich, 4 warten                                                                                    |
  | Needs you                                                                                    | Braucht dich                                                                                              |
  | 4                                                                                            | 4                                                                                                         |
  | Bots                                                                                         | Bots                                                                                                      |
  | Reviewer, needs approval                                                                     | Reviewer, wartet auf Freigabe                                                                             |
  | Reviewer                                                                                     | Reviewer                                                                                                  |
  | needs approval                                                                               | wartet auf Freigabe                                                                                       |
  | Builder, working                                                                             | Builder, arbeitet                                                                                         |
  | Builder                                                                                      | Builder                                                                                                   |
  | working                                                                                      | arbeitet                                                                                                  |
  | Researcher, has a question                                                                   | Researcher, hat eine Frage                                                                                |
  | Researcher                                                                                   | Researcher                                                                                                |
  | has a question                                                                               | hat eine Frage                                                                                            |
  | Inbox, ready                                                                                 | Inbox, bereit                                                                                             |
  | Inbox                                                                                        | Inbox                                                                                                     |
  | ready                                                                                        | bereit                                                                                                    |
  | Deploy, blocked                                                                              | Deploy, blockiert                                                                                         |
  | Deploy                                                                                       | Deploy                                                                                                    |
  | blocked                                                                                      | blockiert                                                                                                 |
  | New bot                                                                                      | Neuer Bot                                                                                                 |
  | +                                                                                            | +                                                                                                         |
  | Teams                                                                                        | Teams                                                                                                     |
  | Team release                                                                                 | Team release                                                                                              |
  | Re                                                                                           | Re                                                                                                        |
  | release                                                                                      | release                                                                                                   |
  | Team docs                                                                                    | Team docs                                                                                                 |
  | Do                                                                                           | Do                                                                                                        |
  | docs                                                                                         | docs                                                                                                      |
  | New team                                                                                     | Neues Team                                                                                                |
  | Sam Example, account menu                                                                    | Sam Example, Kontomenü                                                                                    |
  | Sam Example                                                                                  | Sam Example                                                                                               |
  | @sam                                                                                         | @sam                                                                                                      |

- **Markup:**

  ```html
  <div class="hx-shell-main">
    <header class="hx-shell-head">
      <div class="hx-shell-heading">
        <nav aria-label="Breadcrumb" class="hx-crumb">
          <a href="#">Machines</a>
          <span class="hx-icon" aria-hidden="true">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M4.5 3l3 3-3 3"></path>
            </svg>
          </span>
          <h1>Connect a machine</h1>
        </nav>
      </div>
    </header>
    <div class="hx-page-scroll">
      <div class="hx-page-col hx-page-col--list">
        <p>Check that this is your machine before you add it.</p>
        <div>
          <div class="hx-callout hx-callout--ok" role="status">
            <div>
              <span>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="var(--state-done)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M2.5 6.5l2.3 2.3 4.7-5.3"></path>
                </svg>
              </span>
              <b>A machine answered with code 7KQ2-M9XD</b>
            </div>
          </div>
          <dl class="hx-dl">
            <dt>System</dt>
            <dd>Linux · arm64</dd>
            <dt>pulkd</dt>
            <dd>0.4.2</dd>
            <dt>Harnesses</dt>
            <dd>
              <span class="hx-badge hx-badge--warn-soft">Claude Code · not signed in</span>
            </dd>
            <dt>Connected from</dt>
            <dd>192.168.1.20</dd>
          </dl>
          <label class="hx-field">
            <span class="hx-label">Name</span>
            <input class="hx-input" value="nas" autocomplete="off">
            <span class="hx-hint">How the machine appears in pulk. Taken from its host name.</span>
          </label>
          <div class="hx-callout hx-callout--info">
            <div>After adding, sign in to Claude Code on nas once. Bots then use your own subscription there.</div>
          </div>
        </div>
      </div>
    </div>
    <div class="hx-page-foot">
      <div class="hx-page-col">
        <button type="button" class="hx-btn hx-btn--outline">Not my machine</button>
        <button type="button" class="hx-btn">Add machine</button>
      </div>
    </div>
  </div>
  ```

## Machine – online

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** The head shows a breadcrumb (`hx-crumb`): the link "Machines", a chevron, and the current page as title. "build-box". Below it a page column of sections (`hx-page-section`), each with its title (and a muted sentence) on the left and its content on the right: "Status" (key-value rows: a filled dot with "Online · last contact just now", System, pulkd "0.4.1" with a soft blue badge "0.4.2 available", Connected since; below them a code block "On build-box" with `pulkd update` and "Copy"); "Harnesses" (one row per harness with name, version in mono and a badge: "Signed in" soft green, "Not signed in" soft amber with a hint and a code block `codex login` below it, or the muted "Not installed" with a small ghost button "How to install"); "Bots" (one row per bot: avatar, name, state as mark plus word); "Isolation" (Sandbox, Workspaces); and "Danger zone" (a box with "Remove build-box" in bold, one sentence, and the destructive button "Remove machine" on the right).
- **Transitions:**
  - Breadcrumb "Machines" → "Machines"
  - "Copy" → copies the command
  - "How to install" → the install help of that harness
  - A bot → its chat (area `chat`)
  - "Remove machine" → "Machine – remove"

- **Copy:**

  | English                                                               | German                                                                             |
  | --------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
  | Breadcrumb                                                            | Brotkrumen                                                                         |
  | Machines                                                              | Maschinen                                                                          |
  | build-box                                                             | build-box                                                                          |
  | Status                                                                | Status                                                                             |
  | Online · last contact just now                                        | Online · letzter Kontakt gerade eben                                               |
  | System                                                                | System                                                                             |
  | Linux · x86_64                                                        | Linux · x86_64                                                                     |
  | pulkd                                                                 | pulkd                                                                              |
  | 0.4.1                                                                 | 0.4.1                                                                              |
  | 0.4.2 available                                                       | 0.4.2 verfügbar                                                                    |
  | Connected since                                                       | Verbunden seit                                                                     |
  | 12 Nov 2026                                                           | 12. Nov. 2026                                                                      |
  | On build-box                                                          | Auf build-box                                                                      |
  | Copy                                                                  | Kopieren                                                                           |
  | $                                                                     | $                                                                                  |
  | pulkd update                                                          | pulkd update                                                                       |
  | Harnesses                                                             | Harnesses                                                                          |
  | pulkd finds them on the machine. Each one uses your own subscription. | pulkd findet sie auf der Maschine. Jede nutzt dein eigenes Abo.                    |
  | Claude Code                                                           | Claude Code                                                                        |
  | 2.1.3                                                                 | 2.1.3                                                                              |
  | Signed in                                                             | Angemeldet                                                                         |
  | Codex                                                                 | Codex                                                                              |
  | 0.9.0                                                                 | 0.9.0                                                                              |
  | Not signed in                                                         | Nicht angemeldet                                                                   |
  | Bots cannot use it until you sign in on build-box once.               | Bots können sie erst nutzen, wenn du dich einmal auf build-box anmeldest.          |
  | codex login                                                           | codex login                                                                        |
  | Cursor                                                                | Cursor                                                                             |
  | Not installed                                                         | Nicht installiert                                                                  |
  | How to install                                                        | So installierst du es                                                              |
  | Bots                                                                  | Bots                                                                               |
  | Bots that run on this machine.                                        | Bots, die auf dieser Maschine laufen.                                              |
  | Researcher                                                            | Researcher                                                                         |
  | has a question                                                        | hat eine Frage                                                                     |
  | Deploy                                                                | Deploy                                                                             |
  | blocked                                                               | blockiert                                                                          |
  | Isolation                                                             | Isolation                                                                          |
  | Sandbox                                                               | Sandbox                                                                            |
  | bubblewrap · each bot only sees its own workspace                     | bubblewrap · jeder Bot sieht nur seinen eigenen Workspace                          |
  | Workspaces                                                            | Workspaces                                                                         |
  | ~/pulk/bots                                                           | ~/pulk/bots                                                                        |
  | Danger zone                                                           | Gefahrenbereich                                                                    |
  | Remove build-box                                                      | build-box entfernen                                                                |
  | pulk forgets the machine. Bots on it stop. Files on the machine stay. | pulk vergisst die Maschine. Bots darauf stoppen. Dateien auf der Maschine bleiben. |
  | Remove machine                                                        | Maschine entfernen                                                                 |
  | Navigation                                                            | Navigation                                                                         |
  | pulk                                                                  | pulk                                                                               |
  | Collapse navigation (⌘B)                                              | Navigation einklappen (⌘B)                                                         |
  | Search                                                                | Suchen                                                                             |
  | ⌘                                                                     | ⌘                                                                                  |
  | K                                                                     | K                                                                                  |
  | Needs you: 4 waiting                                                  | Braucht dich: 4 warten                                                             |
  | Needs you, 4 waiting                                                  | Braucht dich, 4 warten                                                             |
  | Needs you                                                             | Braucht dich                                                                       |
  | 4                                                                     | 4                                                                                  |
  | Reviewer, needs approval                                              | Reviewer, wartet auf Freigabe                                                      |
  | Reviewer                                                              | Reviewer                                                                           |
  | needs approval                                                        | wartet auf Freigabe                                                                |
  | Builder, working                                                      | Builder, arbeitet                                                                  |
  | Builder                                                               | Builder                                                                            |
  | working                                                               | arbeitet                                                                           |
  | Researcher, has a question                                            | Researcher, hat eine Frage                                                         |
  | Inbox, ready                                                          | Inbox, bereit                                                                      |
  | Inbox                                                                 | Inbox                                                                              |
  | ready                                                                 | bereit                                                                             |
  | Deploy, blocked                                                       | Deploy, blockiert                                                                  |
  | New bot                                                               | Neuer Bot                                                                          |
  | +                                                                     | +                                                                                  |
  | Teams                                                                 | Teams                                                                              |
  | Team release                                                          | Team release                                                                       |
  | Re                                                                    | Re                                                                                 |
  | release                                                               | release                                                                            |
  | Team docs                                                             | Team docs                                                                          |
  | Do                                                                    | Do                                                                                 |
  | docs                                                                  | docs                                                                               |
  | New team                                                              | Neues Team                                                                         |
  | Sam Example, account menu                                             | Sam Example, Kontomenü                                                             |
  | Sam Example                                                           | Sam Example                                                                        |
  | @sam                                                                  | @sam                                                                               |

- **Markup:**

  ```html
  <div class="hx-shell-main">
    <header class="hx-shell-head">
      <div class="hx-shell-heading">
        <nav aria-label="Breadcrumb" class="hx-crumb">
          <a href="#">Machines</a>
          <span class="hx-icon" aria-hidden="true">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M4.5 3l3 3-3 3"></path>
            </svg>
          </span>
          <h1>build-box</h1>
        </nav>
      </div>
    </header>
    <div class="hx-page-scroll">
      <div class="hx-page-col hx-page-col--list">
        <section class="hx-page-section">
          <div>
            <h2>Status</h2>
          </div>
          <div class="hx-fields">
            <dl class="hx-dl">
              <dt>Status</dt>
              <dd><span class="hx-dot" data-on="true" aria-hidden="true"></span> Online · last contact just now</dd>
              <dt>System</dt>
              <dd>Linux · x86_64</dd>
              <dt>pulkd</dt>
              <dd>
                <span>0.4.1</span>
                <span class="hx-badge hx-badge--info-soft">0.4.2 available</span>
              </dd>
              <dt>Connected since</dt>
              <dd>12 Nov 2026</dd>
            </dl>
            <div class="hx-code">
              <div class="hx-code-head">
                <span>On build-box</span>
                <button type="button" class="hx-btn hx-btn--ghost hx-btn--sm">Copy</button>
              </div>
              <pre><span class="t-prompt">$</span> pulkd update</pre>
            </div>
          </div>
        </section>
        <section class="hx-page-section">
          <div>
            <h2>Harnesses</h2>
            <p>pulkd finds them on the machine. Each one uses your own subscription.</p>
          </div>
          <div class="hx-fields">
            <div class="hx-items">
              <div class="hx-item hx-item--wrap">
                <div>
                  <span>Claude Code</span>
                  <span>2.1.3</span>
                </div>
                <span class="hx-badge hx-badge--ok-soft">Signed in</span>
                <div></div>
              </div>
              <div class="hx-item hx-item--wrap">
                <div>
                  <span>Codex</span>
                  <span>0.9.0</span>
                </div>
                <span class="hx-badge hx-badge--warn-soft">Not signed in</span>
                <div>
                  <div class="hx-hint">Bots cannot use it until you sign in on build-box once.</div>
                  <div class="hx-code">
                    <div class="hx-code-head">
                      <span>On build-box</span>
                      <button type="button" class="hx-btn hx-btn--ghost hx-btn--sm">Copy</button>
                    </div>
                    <pre><span class="t-prompt">$</span> codex login</pre>
                  </div>
                </div>
              </div>
              <div class="hx-item hx-item--wrap">
                <div>
                  <span>Cursor</span>
                  <span></span>
                </div>
                <span>Not installed</span>
                <button type="button" class="hx-btn hx-btn--ghost hx-btn--sm">How to install</button>
                <div></div>
              </div>
            </div>
          </div>
        </section>
        <section class="hx-page-section">
          <div>
            <h2>Bots</h2>
            <p>Bots that run on this machine.</p>
          </div>
          <div class="hx-fields">
            <div class="hx-items">
              <div class="hx-item">
                <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
                  <!-- penguin -->
                </span>
                <span>Researcher</span>
                <span class="hx-state" data-state="waiting"><span class="hx-mark" data-state="waiting" aria-hidden="true"></span>has a question</span>
              </div>
              <div class="hx-item">
                <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
                  <!-- penguin -->
                </span>
                <span>Deploy</span>
                <span class="hx-state" data-state="blocked"><span class="hx-mark" data-state="blocked" aria-hidden="true"></span>blocked</span>
              </div>
            </div>
          </div>
        </section>
        <section class="hx-page-section">
          <div>
            <h2>Isolation</h2>
          </div>
          <div class="hx-fields">
            <dl class="hx-dl">
              <dt>Sandbox</dt>
              <dd>bubblewrap · each bot only sees its own workspace</dd>
              <dt>Workspaces</dt>
              <dd>~/pulk/bots</dd>
            </dl>
          </div>
        </section>
        <section class="hx-page-section">
          <div>
            <h2>Danger zone</h2>
          </div>
          <div class="hx-fields">
            <div class="hx-danger">
              <div>
                <b>Remove build-box</b>
                <span>pulk forgets the machine. Bots on it stop. Files on the machine stay.</span>
              </div>
              <button type="button" class="hx-btn hx-btn--destructive">Remove machine</button>
            </div>
          </div>
        </section>
      </div>
    </div>
  </div>
  ```

## Machine – offline

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** As "Machine – online", for the machine "laptop", which is offline. Above the sections an amber callout (`hx-callout--warn`): "laptop is offline since 09:40." in bold, one sentence, and a code block "On laptop" with `pulkd status`. The status shows a hollow dot and "Offline since 09:40"; pulkd has no update badge; "Harnesses" says "As last reported by the machine."; "Bots" holds only the hint "No bots run on this machine."; Isolation says "Not available on macOS yet · bots run as your user".
- **Transitions:**
  - "Copy" → copies `pulkd status`
  - The machine comes back → "Machine – online"
  - "Remove machine" → the remove dialog, as in "Machine – remove"

- **Copy:**

  | English                                                                                                            | German                                                                                                                                   |
  | ------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------- |
  | Breadcrumb                                                                                                         | Brotkrumen                                                                                                                               |
  | Machines                                                                                                           | Maschinen                                                                                                                                |
  | laptop                                                                                                             | laptop                                                                                                                                   |
  | laptop is offline since 09:40.                                                                                     | laptop ist seit 09:40 offline.                                                                                                           |
  | pulk has not heard from it since then. Bots on it cannot work until it is back. To check, run this on the machine: | pulk hat seitdem nichts von ihr gehört. Bots darauf können erst arbeiten, wenn sie zurück ist. Zum Prüfen führ das auf der Maschine aus: |
  | On laptop                                                                                                          | Auf laptop                                                                                                                               |
  | Copy                                                                                                               | Kopieren                                                                                                                                 |
  | $                                                                                                                  | $                                                                                                                                        |
  | pulkd status                                                                                                       | pulkd status                                                                                                                             |
  | Status                                                                                                             | Status                                                                                                                                   |
  | Offline since 09:40                                                                                                | Offline seit 09:40                                                                                                                       |
  | System                                                                                                             | System                                                                                                                                   |
  | macOS · arm64                                                                                                      | macOS · arm64                                                                                                                            |
  | pulkd                                                                                                              | pulkd                                                                                                                                    |
  | 0.4.2                                                                                                              | 0.4.2                                                                                                                                    |
  | Connected since                                                                                                    | Verbunden seit                                                                                                                           |
  | 3 Nov 2026                                                                                                         | 3. Nov. 2026                                                                                                                             |
  | Harnesses                                                                                                          | Harnesses                                                                                                                                |
  | As last reported by the machine.                                                                                   | Wie zuletzt von der Maschine gemeldet.                                                                                                   |
  | Claude Code                                                                                                        | Claude Code                                                                                                                              |
  | 2.1.3                                                                                                              | 2.1.3                                                                                                                                    |
  | Signed in                                                                                                          | Angemeldet                                                                                                                               |
  | Codex                                                                                                              | Codex                                                                                                                                    |
  | Not installed                                                                                                      | Nicht installiert                                                                                                                        |
  | Cursor                                                                                                             | Cursor                                                                                                                                   |
  | Bots                                                                                                               | Bots                                                                                                                                     |
  | Bots that run on this machine.                                                                                     | Bots, die auf dieser Maschine laufen.                                                                                                    |
  | No bots run on this machine.                                                                                       | Auf dieser Maschine laufen keine Bots.                                                                                                   |
  | Isolation                                                                                                          | Isolation                                                                                                                                |
  | Sandbox                                                                                                            | Sandbox                                                                                                                                  |
  | Not available on macOS yet · bots run as your user                                                                 | Auf macOS noch nicht verfügbar · Bots laufen als dein Benutzer                                                                           |
  | Workspaces                                                                                                         | Workspaces                                                                                                                               |
  | ~/pulk/bots                                                                                                        | ~/pulk/bots                                                                                                                              |
  | Danger zone                                                                                                        | Gefahrenbereich                                                                                                                          |
  | Remove laptop                                                                                                      | laptop entfernen                                                                                                                         |
  | pulk forgets the machine. Bots on it stop. Files on the machine stay.                                              | pulk vergisst die Maschine. Bots darauf stoppen. Dateien auf der Maschine bleiben.                                                       |
  | Remove machine                                                                                                     | Maschine entfernen                                                                                                                       |
  | Navigation                                                                                                         | Navigation                                                                                                                               |
  | pulk                                                                                                               | pulk                                                                                                                                     |
  | Collapse navigation (⌘B)                                                                                           | Navigation einklappen (⌘B)                                                                                                               |
  | Search                                                                                                             | Suchen                                                                                                                                   |
  | ⌘                                                                                                                  | ⌘                                                                                                                                        |
  | K                                                                                                                  | K                                                                                                                                        |
  | Needs you: 4 waiting                                                                                               | Braucht dich: 4 warten                                                                                                                   |
  | Needs you, 4 waiting                                                                                               | Braucht dich, 4 warten                                                                                                                   |
  | Needs you                                                                                                          | Braucht dich                                                                                                                             |
  | 4                                                                                                                  | 4                                                                                                                                        |
  | Reviewer, needs approval                                                                                           | Reviewer, wartet auf Freigabe                                                                                                            |
  | Reviewer                                                                                                           | Reviewer                                                                                                                                 |
  | needs approval                                                                                                     | wartet auf Freigabe                                                                                                                      |
  | Builder, working                                                                                                   | Builder, arbeitet                                                                                                                        |
  | Builder                                                                                                            | Builder                                                                                                                                  |
  | working                                                                                                            | arbeitet                                                                                                                                 |
  | Researcher, has a question                                                                                         | Researcher, hat eine Frage                                                                                                               |
  | Researcher                                                                                                         | Researcher                                                                                                                               |
  | has a question                                                                                                     | hat eine Frage                                                                                                                           |
  | Inbox, ready                                                                                                       | Inbox, bereit                                                                                                                            |
  | Inbox                                                                                                              | Inbox                                                                                                                                    |
  | ready                                                                                                              | bereit                                                                                                                                   |
  | Deploy, blocked                                                                                                    | Deploy, blockiert                                                                                                                        |
  | Deploy                                                                                                             | Deploy                                                                                                                                   |
  | blocked                                                                                                            | blockiert                                                                                                                                |
  | New bot                                                                                                            | Neuer Bot                                                                                                                                |
  | +                                                                                                                  | +                                                                                                                                        |
  | Teams                                                                                                              | Teams                                                                                                                                    |
  | Team release                                                                                                       | Team release                                                                                                                             |
  | Re                                                                                                                 | Re                                                                                                                                       |
  | release                                                                                                            | release                                                                                                                                  |
  | Team docs                                                                                                          | Team docs                                                                                                                                |
  | Do                                                                                                                 | Do                                                                                                                                       |
  | docs                                                                                                               | docs                                                                                                                                     |
  | New team                                                                                                           | Neues Team                                                                                                                               |
  | Sam Example, account menu                                                                                          | Sam Example, Kontomenü                                                                                                                   |
  | Sam Example                                                                                                        | Sam Example                                                                                                                              |
  | @sam                                                                                                               | @sam                                                                                                                                     |

- **Markup:**

  ```html
  <div class="hx-shell-main">
    <header class="hx-shell-head">
      <div class="hx-shell-heading">
        <nav aria-label="Breadcrumb" class="hx-crumb">
          <a href="#">Machines</a>
          <span class="hx-icon" aria-hidden="true">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M4.5 3l3 3-3 3"></path>
            </svg>
          </span>
          <h1>laptop</h1>
        </nav>
      </div>
    </header>
    <div class="hx-page-scroll">
      <div class="hx-page-col hx-page-col--list">
        <div class="hx-callout hx-callout--warn" role="status">
          <div><b>laptop is offline since 09:40.</b> pulk has not heard from it since then. Bots on it cannot work until it is back. To check, run this on the machine:</div>
          <div class="hx-code">
            <div class="hx-code-head">
              <span>On laptop</span>
              <button type="button" class="hx-btn hx-btn--ghost hx-btn--sm">Copy</button>
            </div>
            <pre><span class="t-prompt">$</span> pulkd status</pre>
          </div>
        </div>
        <section class="hx-page-section">
          <div>
            <h2>Status</h2>
          </div>
          <div class="hx-fields">
            <dl class="hx-dl">
              <dt>Status</dt>
              <dd><span class="hx-dot" data-on="false" aria-hidden="true"></span> Offline since 09:40</dd>
              <dt>System</dt>
              <dd>macOS · arm64</dd>
              <dt>pulkd</dt>
              <dd>0.4.2</dd>
              <dt>Connected since</dt>
              <dd>3 Nov 2026</dd>
            </dl>
          </div>
        </section>
        <section class="hx-page-section">
          <div>
            <h2>Harnesses</h2>
            <p>As last reported by the machine.</p>
          </div>
          <div class="hx-fields">
            <div class="hx-items">
              <div class="hx-item hx-item--wrap">
                <div>
                  <span>Claude Code</span>
                  <span>2.1.3</span>
                </div>
                <span class="hx-badge hx-badge--ok-soft">Signed in</span>
                <div></div>
              </div>
              <div class="hx-item hx-item--wrap">
                <div>
                  <span>Codex</span>
                  <span></span>
                </div>
                <span>Not installed</span>
                <div></div>
              </div>
              <div class="hx-item hx-item--wrap">
                <div>
                  <span>Cursor</span>
                  <span></span>
                </div>
                <span>Not installed</span>
                <div></div>
              </div>
            </div>
          </div>
        </section>
        <section class="hx-page-section">
          <div>
            <h2>Bots</h2>
            <p>Bots that run on this machine.</p>
          </div>
          <div class="hx-fields">
            <p class="hx-hint">No bots run on this machine.</p>
          </div>
        </section>
        <section class="hx-page-section">
          <div>
            <h2>Isolation</h2>
          </div>
          <div class="hx-fields">
            <dl class="hx-dl">
              <dt>Sandbox</dt>
              <dd>Not available on macOS yet · bots run as your user</dd>
              <dt>Workspaces</dt>
              <dd>~/pulk/bots</dd>
            </dl>
          </div>
        </section>
        <section class="hx-page-section">
          <div>
            <h2>Danger zone</h2>
          </div>
          <div class="hx-fields">
            <div class="hx-danger">
              <div>
                <b>Remove laptop</b>
                <span>pulk forgets the machine. Bots on it stop. Files on the machine stay.</span>
              </div>
              <button type="button" class="hx-btn hx-btn--destructive">Remove machine</button>
            </div>
          </div>
        </section>
      </div>
    </div>
  </div>
  ```

## Machine – remove

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** The page "Machine – online" of build-box under a modal alert dialog (`hx-dialog`, role `alertdialog`) centred over a dimmed page. The dialog has the title "Remove build-box?", a description that names the bots on the machine and what happens to them, the list of those bots (avatar and name), and a footer with the outline button "Cancel" and the destructive "Remove machine" on the right.
- **Transitions:**
  - "Remove machine" → the machine is removed; back to "Machines"
  - "Cancel" or `Esc` → "Machine – online"

- **Copy:**

  | English                                                                                                                                                | German                                                                                                                                                                             |
  | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | Breadcrumb                                                                                                                                             | Brotkrumen                                                                                                                                                                         |
  | Machines                                                                                                                                               | Maschinen                                                                                                                                                                          |
  | build-box                                                                                                                                              | build-box                                                                                                                                                                          |
  | Status                                                                                                                                                 | Status                                                                                                                                                                             |
  | Online · last contact just now                                                                                                                         | Online · letzter Kontakt gerade eben                                                                                                                                               |
  | System                                                                                                                                                 | System                                                                                                                                                                             |
  | Linux · x86_64                                                                                                                                         | Linux · x86_64                                                                                                                                                                     |
  | pulkd                                                                                                                                                  | pulkd                                                                                                                                                                              |
  | 0.4.1                                                                                                                                                  | 0.4.1                                                                                                                                                                              |
  | 0.4.2 available                                                                                                                                        | 0.4.2 verfügbar                                                                                                                                                                    |
  | Connected since                                                                                                                                        | Verbunden seit                                                                                                                                                                     |
  | 12 Nov 2026                                                                                                                                            | 12. Nov. 2026                                                                                                                                                                      |
  | On build-box                                                                                                                                           | Auf build-box                                                                                                                                                                      |
  | Copy                                                                                                                                                   | Kopieren                                                                                                                                                                           |
  | $                                                                                                                                                      | $                                                                                                                                                                                  |
  | pulkd update                                                                                                                                           | pulkd update                                                                                                                                                                       |
  | Harnesses                                                                                                                                              | Harnesses                                                                                                                                                                          |
  | pulkd finds them on the machine. Each one uses your own subscription.                                                                                  | pulkd findet sie auf der Maschine. Jede nutzt dein eigenes Abo.                                                                                                                    |
  | Claude Code                                                                                                                                            | Claude Code                                                                                                                                                                        |
  | 2.1.3                                                                                                                                                  | 2.1.3                                                                                                                                                                              |
  | Signed in                                                                                                                                              | Angemeldet                                                                                                                                                                         |
  | Codex                                                                                                                                                  | Codex                                                                                                                                                                              |
  | 0.9.0                                                                                                                                                  | 0.9.0                                                                                                                                                                              |
  | Not signed in                                                                                                                                          | Nicht angemeldet                                                                                                                                                                   |
  | Bots cannot use it until you sign in on build-box once.                                                                                                | Bots können sie erst nutzen, wenn du dich einmal auf build-box anmeldest.                                                                                                          |
  | codex login                                                                                                                                            | codex login                                                                                                                                                                        |
  | Cursor                                                                                                                                                 | Cursor                                                                                                                                                                             |
  | Not installed                                                                                                                                          | Nicht installiert                                                                                                                                                                  |
  | How to install                                                                                                                                         | So installierst du es                                                                                                                                                              |
  | Bots                                                                                                                                                   | Bots                                                                                                                                                                               |
  | Bots that run on this machine.                                                                                                                         | Bots, die auf dieser Maschine laufen.                                                                                                                                              |
  | Researcher                                                                                                                                             | Researcher                                                                                                                                                                         |
  | has a question                                                                                                                                         | hat eine Frage                                                                                                                                                                     |
  | Deploy                                                                                                                                                 | Deploy                                                                                                                                                                             |
  | blocked                                                                                                                                                | blockiert                                                                                                                                                                          |
  | Isolation                                                                                                                                              | Isolation                                                                                                                                                                          |
  | Sandbox                                                                                                                                                | Sandbox                                                                                                                                                                            |
  | bubblewrap · each bot only sees its own workspace                                                                                                      | bubblewrap · jeder Bot sieht nur seinen eigenen Workspace                                                                                                                          |
  | Workspaces                                                                                                                                             | Workspaces                                                                                                                                                                         |
  | ~/pulk/bots                                                                                                                                            | ~/pulk/bots                                                                                                                                                                        |
  | Danger zone                                                                                                                                            | Gefahrenbereich                                                                                                                                                                    |
  | Remove build-box                                                                                                                                       | build-box entfernen                                                                                                                                                                |
  | pulk forgets the machine. Bots on it stop. Files on the machine stay.                                                                                  | pulk vergisst die Maschine. Bots darauf stoppen. Dateien auf der Maschine bleiben.                                                                                                 |
  | Remove machine                                                                                                                                         | Maschine entfernen                                                                                                                                                                 |
  | Remove build-box?                                                                                                                                      | build-box entfernen?                                                                                                                                                               |
  | Researcher and Deploy run on this machine. They stop and stay in your list until you move them to another machine. Their workspaces stay on build-box. | Researcher und Deploy laufen auf dieser Maschine. Sie stoppen und bleiben in deiner Liste, bis du sie auf eine andere Maschine verschiebst. Ihre Workspaces bleiben auf build-box. |
  | Cancel                                                                                                                                                 | Abbrechen                                                                                                                                                                          |
  | Navigation                                                                                                                                             | Navigation                                                                                                                                                                         |
  | pulk                                                                                                                                                   | pulk                                                                                                                                                                               |
  | Collapse navigation (⌘B)                                                                                                                               | Navigation einklappen (⌘B)                                                                                                                                                         |
  | Search                                                                                                                                                 | Suchen                                                                                                                                                                             |
  | ⌘                                                                                                                                                      | ⌘                                                                                                                                                                                  |
  | K                                                                                                                                                      | K                                                                                                                                                                                  |
  | Needs you: 4 waiting                                                                                                                                   | Braucht dich: 4 warten                                                                                                                                                             |
  | Needs you, 4 waiting                                                                                                                                   | Braucht dich, 4 warten                                                                                                                                                             |
  | Needs you                                                                                                                                              | Braucht dich                                                                                                                                                                       |
  | 4                                                                                                                                                      | 4                                                                                                                                                                                  |
  | Reviewer, needs approval                                                                                                                               | Reviewer, wartet auf Freigabe                                                                                                                                                      |
  | Reviewer                                                                                                                                               | Reviewer                                                                                                                                                                           |
  | needs approval                                                                                                                                         | wartet auf Freigabe                                                                                                                                                                |
  | Builder, working                                                                                                                                       | Builder, arbeitet                                                                                                                                                                  |
  | Builder                                                                                                                                                | Builder                                                                                                                                                                            |
  | working                                                                                                                                                | arbeitet                                                                                                                                                                           |
  | Researcher, has a question                                                                                                                             | Researcher, hat eine Frage                                                                                                                                                         |
  | Inbox, ready                                                                                                                                           | Inbox, bereit                                                                                                                                                                      |
  | Inbox                                                                                                                                                  | Inbox                                                                                                                                                                              |
  | ready                                                                                                                                                  | bereit                                                                                                                                                                             |
  | Deploy, blocked                                                                                                                                        | Deploy, blockiert                                                                                                                                                                  |
  | New bot                                                                                                                                                | Neuer Bot                                                                                                                                                                          |
  | +                                                                                                                                                      | +                                                                                                                                                                                  |
  | Teams                                                                                                                                                  | Teams                                                                                                                                                                              |
  | Team release                                                                                                                                           | Team release                                                                                                                                                                       |
  | Re                                                                                                                                                     | Re                                                                                                                                                                                 |
  | release                                                                                                                                                | release                                                                                                                                                                            |
  | Team docs                                                                                                                                              | Team docs                                                                                                                                                                          |
  | Do                                                                                                                                                     | Do                                                                                                                                                                                 |
  | docs                                                                                                                                                   | docs                                                                                                                                                                               |
  | New team                                                                                                                                               | Neues Team                                                                                                                                                                         |
  | Sam Example, account menu                                                                                                                              | Sam Example, Kontomenü                                                                                                                                                             |
  | Sam Example                                                                                                                                            | Sam Example                                                                                                                                                                        |
  | @sam                                                                                                                                                   | @sam                                                                                                                                                                               |

- **Markup:**

  ```html
  <div class="hx-shell-main">
    <header class="hx-shell-head">
      <div class="hx-shell-heading">
        <nav aria-label="Breadcrumb" class="hx-crumb">
          <a href="#">Machines</a>
          <span class="hx-icon" aria-hidden="true">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M4.5 3l3 3-3 3"></path>
            </svg>
          </span>
          <h1>build-box</h1>
        </nav>
      </div>
    </header>
    <div class="hx-page-scroll">
      <div class="hx-page-col hx-page-col--list">
        <section class="hx-page-section">
          <div>
            <h2>Status</h2>
          </div>
          <div class="hx-fields">
            <dl class="hx-dl">
              <dt>Status</dt>
              <dd><span class="hx-dot" data-on="true" aria-hidden="true"></span> Online · last contact just now</dd>
              <dt>System</dt>
              <dd>Linux · x86_64</dd>
              <dt>pulkd</dt>
              <dd>
                <span>0.4.1</span>
                <span class="hx-badge hx-badge--info-soft">0.4.2 available</span>
              </dd>
              <dt>Connected since</dt>
              <dd>12 Nov 2026</dd>
            </dl>
            <div class="hx-code">
              <div class="hx-code-head">
                <span>On build-box</span>
                <button type="button" class="hx-btn hx-btn--ghost hx-btn--sm">Copy</button>
              </div>
              <pre><span class="t-prompt">$</span> pulkd update</pre>
            </div>
          </div>
        </section>
        <section class="hx-page-section">
          <div>
            <h2>Harnesses</h2>
            <p>pulkd finds them on the machine. Each one uses your own subscription.</p>
          </div>
          <div class="hx-fields">
            <div class="hx-items">
              <div class="hx-item hx-item--wrap">
                <div>
                  <span>Claude Code</span>
                  <span>2.1.3</span>
                </div>
                <span class="hx-badge hx-badge--ok-soft">Signed in</span>
                <div></div>
              </div>
              <div class="hx-item hx-item--wrap">
                <div>
                  <span>Codex</span>
                  <span>0.9.0</span>
                </div>
                <span class="hx-badge hx-badge--warn-soft">Not signed in</span>
                <div>
                  <div class="hx-hint">Bots cannot use it until you sign in on build-box once.</div>
                  <div class="hx-code">
                    <div class="hx-code-head">
                      <span>On build-box</span>
                      <button type="button" class="hx-btn hx-btn--ghost hx-btn--sm">Copy</button>
                    </div>
                    <pre><span class="t-prompt">$</span> codex login</pre>
                  </div>
                </div>
              </div>
              <div class="hx-item hx-item--wrap">
                <div>
                  <span>Cursor</span>
                  <span></span>
                </div>
                <span>Not installed</span>
                <button type="button" class="hx-btn hx-btn--ghost hx-btn--sm">How to install</button>
                <div></div>
              </div>
            </div>
          </div>
        </section>
        <section class="hx-page-section">
          <div>
            <h2>Bots</h2>
            <p>Bots that run on this machine.</p>
          </div>
          <div class="hx-fields">
            <div class="hx-items">
              <div class="hx-item">
                <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
                  <!-- penguin -->
                </span>
                <span>Researcher</span>
                <span class="hx-state" data-state="waiting"><span class="hx-mark" data-state="waiting" aria-hidden="true"></span>has a question</span>
              </div>
              <div class="hx-item">
                <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
                  <!-- penguin -->
                </span>
                <span>Deploy</span>
                <span class="hx-state" data-state="blocked"><span class="hx-mark" data-state="blocked" aria-hidden="true"></span>blocked</span>
              </div>
            </div>
          </div>
        </section>
        <section class="hx-page-section">
          <div>
            <h2>Isolation</h2>
          </div>
          <div class="hx-fields">
            <dl class="hx-dl">
              <dt>Sandbox</dt>
              <dd>bubblewrap · each bot only sees its own workspace</dd>
              <dt>Workspaces</dt>
              <dd>~/pulk/bots</dd>
            </dl>
          </div>
        </section>
        <section class="hx-page-section">
          <div>
            <h2>Danger zone</h2>
          </div>
          <div class="hx-fields">
            <div class="hx-danger">
              <div>
                <b>Remove build-box</b>
                <span>pulk forgets the machine. Bots on it stop. Files on the machine stay.</span>
              </div>
              <button type="button" class="hx-btn hx-btn--destructive">Remove machine</button>
            </div>
          </div>
        </section>
      </div>
    </div>
  </div>
  ```

  The dialog:

  ```html
  <div class="hx-shell-layer">
    <div class="hx-dialog" role="alertdialog" aria-modal="true" aria-labelledby="rm-t" aria-describedby="rm-d">
      <div class="hx-dialog-header">
        <h2 class="hx-dialog-title" id="rm-t">Remove build-box?</h2>
        <p class="hx-dialog-desc" id="rm-d">Researcher and Deploy run on this machine. They stop and stay in your list until you move them to another machine. Their workspaces stay on build-box.</p>
      </div>
      <div class="hx-dialog-body hx-dialog-body--list">
        <div class="hx-items">
          <div class="hx-item">
            <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
              <!-- penguin -->
            </span>
            <span>Researcher</span>
          </div>
          <div class="hx-item">
            <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
              <!-- penguin -->
            </span>
            <span>Deploy</span>
          </div>
        </div>
      </div>
      <div class="hx-dialog-footer">
        <button type="button" class="hx-btn hx-btn--outline">Cancel</button>
        <button type="button" class="hx-btn hx-btn--destructive">Remove machine</button>
      </div>
    </div>
  </div>
  ```

## Devices

- **Desktop** (`data-device="desktop"`): as the states above.
- **Tablet** (`data-device="tablet"`): the navigation is a rail of 56px. The grid list has no head row and drops the columns Harnesses and pulkd: each row shows the status dot with the name and the muted line, the bot avatar stack and the chevron. Rows are at least 68px high, every button and icon button at least 44px (touch rules G1 and X6 of the design system).
- **Phone** (`data-device="mobile"`): the head holds on the left a menu button that opens the navigation drawer (with the count of what waits for you) and on the right "Connect a machine" as an icon-only button. Each list row shows only the status dot, the name and a muted line with status and bot count ("Online · 3 bots", "Offline since 09:40 · no bots"), and the chevron. On the detail page the head shows a back button ("Back to Machines") and the machine name in place of the breadcrumb, and each section stacks its title above its content. Paddings shrink to 16px.
