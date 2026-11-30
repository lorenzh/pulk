---

title: App shell screens
description: The screens of the app shell, exported from the Screens artifact, so far the command menu and the keyboard shortcuts, with layout, transitions, copy in English and German, and markup per state.
tags: [screens, ui, shell, design-system]
keywords: [app shell, command menu, keyboard shortcuts, search, combobox, dialog, kbd, filter]
---

# App shell

Status: current

The app shell frames every page after sign-in: the navigation on the left, the page in the middle, an optional side panel on the right, and the layers above them. This file holds so far the two layers that issue #60 needs: the command menu (`⌘K`) and the keyboard shortcuts (`?`). The other shell states (default, navigation, side panel, account menu, loading, connection lost) are added by the feature that builds the shell.

Entry points: the command menu opens with `⌘K` (Ctrl+K on Windows and Linux) or the row "Search" of the navigation; the keyboard shortcuts open with `?` or from the account menu.

The states below show the layer (`hx-cmd` for the command menu, `hx-shell-layer` for the dialog) over an example page with the placeholders "Page title", "Page actions" and "Page content". The copy tables list the layer's rows first, then the frame's. Template values (names, counts) are the screens' examples.

The German copy was translated by the exporter and is confirmed at Spec approval.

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

## Devices

- **Desktop** (`data-device="desktop"`): as the states above.
- **Tablet** (`data-device="tablet"`): the command menu is a centred box as on the desktop, but without the footer with key hints; every hit is at least 44px high (touch rule G1). The keyboard shortcuts dialog is a desktop layer; the screens show it on the desktop only.
- **Phone** (`data-device="mobile"`): the command menu fills the screen; in its head a small ghost button "Cancel" replaces the `Esc` key cap and closes it; there is no footer. Hits are at least 44px high.
