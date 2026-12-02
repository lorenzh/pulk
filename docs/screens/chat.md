---

title: Chat screens
description: The screens of the chat with a bot or a team, exported from the Screens artifact, with layout, transitions, copy in English and German, and markup per state.
tags: [screens, ui, chat, design-system]
keywords: [chat, bot chat, team chat, composer, approval card, tool call, command menu, mention, side panel, context meter]
---

# Chat

Status: current

The chat with one bot or with a team. A bot chat shows the history with the bot, what the bot does right now, approvals inline, and the composer with the pickers for model, effort and permissions. A team chat shows several bots and you; a bot answers only when it is mentioned, and the team pauses after a set number of bot messages in a row.

Entry points: a bot or a team in the navigation (section Bots or Teams), a hit in the command menu (`⌘K`), the button "Open chat with …" of an entry under "Needs you", and a new bot right after it was created.

The states below show the main region (`hx-shell-main`) of the app shell. The navigation on the left and, where open, the side panel on the right are the frame; the copy tables list the frame's rows after the region's rows. Template values (names, times, counts, files) are the screens' examples.

The German copy was translated by the exporter and is confirmed at Spec approval.

## Bot chat – working

- **Artifact version:** `1795984361-438f`
- **Issue:** #60
- **What shows:** The head (56px, a fine line below) shows on the left the bot avatar, the name as title and its state as mark plus word; on the right a ghost icon button that opens the side panel. The history is one centred column (at most 800px) under a day separator "Today". Your messages sit on the right as bubbles with the time below; a reply quotes the earlier message in a quote button above the bubble; a following own message shows two attachments, an image thumbnail and a file chip with size, above its bubble. Bot messages sit on the left with avatar, name and time in a meta line, text with inline code, and a step list (`hx-steps`): finished steps plain, the running step with the `working` mark. Below the history, centred in the chat column (at most 800px): the status line (mark, current step, an outline badge with the queue), the composer (attach button `+` on the left of a two-line text field; below it the pickers for model, effort and permissions as small ghost buttons with a caret, on the right the primary "Send" with an icon) and below the composer the context meter (a small bar with the 60 % limit marked, then "Context … %").
- **Transitions:**
  - Side panel button (or `⌘.`) → "Bot chat – details open"
  - Quote button → scrolls to the original message
  - Image thumbnail → opens the screenshot
  - `+` → menu: File, Photo, Take a picture
  - Typing `/` in the composer → "Bot chat – commands and skills"
  - Permissions picker → "Bot chat – permission menu"; model and effort pickers open the same kind of menu
  - "Stop" in the status line → stops the current task
  - "Send" or `Enter` → sends the message; `Shift+Enter` starts a new line

- **Copy:**

  | English                                                                                                         | German                                                                                                                          |
  | --------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
  | Builder                                                                                                         | Builder                                                                                                                         |
  | working                                                                                                         | arbeitet                                                                                                                        |
  | Open side panel (⌘.)                                                                                            | Seitenleiste öffnen (⌘.)                                                                                                        |
  | Today                                                                                                           | Heute                                                                                                                           |
  | You, 09:12                                                                                                      | Du, 09:12                                                                                                                       |
  | Add rate limiting to the public API. 60 requests per minute per key, and a clear error when someone is over.    | Bau Rate Limiting in die öffentliche API ein. 60 Anfragen pro Minute und Key, und ein klarer Fehler, wenn jemand darüber liegt. |
  | 09:12                                                                                                           | 09:12                                                                                                                           |
  | I will add a limiter in front of the public routes and return                                                   | Ich setze einen Limiter vor die öffentlichen Routen und gebe                                                                    |
  | 429                                                                                                             | 429                                                                                                                             |
  | with a                                                                                                          | mit einem                                                                                                                       |
  | Retry-After                                                                                                     | Retry-After                                                                                                                     |
  | header. Two questions before I start: should the limit be configurable per key, and do internal services count? | Header zurück. Zwei Fragen, bevor ich anfange: Soll das Limit pro Key einstellbar sein, und zählen interne Dienste mit?         |
  | You, 09:14                                                                                                      | Du, 09:14                                                                                                                       |
  | Go to the original message                                                                                      | Zur ursprünglichen Nachricht                                                                                                    |
  | Two questions before I start: should the limit be configurable per key …                                        | Zwei Fragen, bevor ich anfange: Soll das Limit pro Key einstellbar sein …                                                       |
  | Configurable per key, default 60. Internal services are exempt.                                                 | Pro Key einstellbar, Standard 60. Interne Dienste sind ausgenommen.                                                             |
  | You, 09:15                                                                                                      | Du, 09:15                                                                                                                       |
  | Open screenshot support-error.png                                                                               | Screenshot support-error.png öffnen                                                                                             |
  | limits-draft.md                                                                                                 | limits-draft.md                                                                                                                 |
  | 4 KB                                                                                                            | 4 KB                                                                                                                            |
  | This is the error our support team keeps getting.                                                               | Das ist der Fehler, den unser Support-Team ständig bekommt.                                                                     |
  | 09:15                                                                                                           | 09:15                                                                                                                           |
  | 09:16                                                                                                           | 09:16                                                                                                                           |
  | Understood. I am working on it; the files are in                                                                | Verstanden. Ich arbeite daran; die Dateien liegen in                                                                            |
  | data/inbox/                                                                                                     | data/inbox/                                                                                                                     |
  | .                                                                                                               | .                                                                                                                               |
  | Steps                                                                                                           | Schritte                                                                                                                        |
  | Read 6 files in src/api                                                                                         | 6 Dateien in src/api gelesen                                                                                                    |
  | Wrote src/limits.ts                                                                                             | src/limits.ts geschrieben                                                                                                       |
  | Ran npm test · 42 passed                                                                                        | npm test ausgeführt · 42 bestanden                                                                                              |
  | Editing src/routes/public.ts                                                                                    | Bearbeitet src/routes/public.ts                                                                                                 |
  | 1 queued                                                                                                        | 1 in der Warteschlange                                                                                                          |
  | Stop                                                                                                            | Stoppen                                                                                                                         |
  | Add a file, a photo or a camera picture                                                                         | Datei, Foto oder Kamerabild hinzufügen                                                                                          |
  | Message Builder … type / for commands and skills                                                                | Nachricht an Builder … / für Befehle und Skills                                                                                 |
  | Model · Claude Code, current Sonnet                                                                             | Modell · Claude Code, aktuell Sonnet                                                                                            |
  | Sonnet                                                                                                          | Sonnet                                                                                                                          |
  | ▾                                                                                                               | ▾                                                                                                                               |
  | Effort, current Medium                                                                                          | Effort, aktuell mittel                                                                                                          |
  | Effort medium                                                                                                   | Effort mittel                                                                                                                   |
  | Permissions · Claude Code, current Auto-accept edits                                                            | Rechte · Claude Code, aktuell Änderungen automatisch annehmen                                                                   |
  | Auto-accept edits                                                                                               | Änderungen automatisch annehmen                                                                                                 |
  | Enter sends · Shift+Enter for a new line                                                                        | Enter sendet · Shift+Enter für eine neue Zeile                                                                                  |
  | Send                                                                                                            | Senden                                                                                                                          |
  | Context used: 38 %, 76k of 200k tokens. The session restarts at 60 %.                                           | Kontext belegt: 38 %, 76k von 200k Tokens. Die Session startet bei 60 % neu.                                                    |
  | The session restarts at 60 % and hands over to itself.                                                          | Die Session startet bei 60 % neu und übergibt an sich selbst.                                                                   |
  | Context 38 % · 76k / 200k                                                                                       | Kontext 38 % · 76k / 200k                                                                                                       |
  | Navigation                                                                                                      | Navigation                                                                                                                      |
  | pulk                                                                                                            | pulk                                                                                                                            |
  | Collapse navigation (⌘B)                                                                                        | Navigation einklappen (⌘B)                                                                                                      |
  | Search                                                                                                          | Suchen                                                                                                                          |
  | ⌘                                                                                                               | ⌘                                                                                                                               |
  | K                                                                                                               | K                                                                                                                               |
  | Needs you: 4 waiting                                                                                            | Braucht dich: 4 warten                                                                                                          |
  | Needs you, 4 waiting                                                                                            | Braucht dich, 4 warten                                                                                                          |
  | Needs you                                                                                                       | Braucht dich                                                                                                                    |
  | 4                                                                                                               | 4                                                                                                                               |
  | Bots                                                                                                            | Bots                                                                                                                            |
  | Reviewer, needs approval                                                                                        | Reviewer, wartet auf Freigabe                                                                                                   |
  | Reviewer                                                                                                        | Reviewer                                                                                                                        |
  | needs approval                                                                                                  | wartet auf Freigabe                                                                                                             |
  | Builder, working                                                                                                | Builder, arbeitet                                                                                                               |
  | Researcher, has a question                                                                                      | Researcher, hat eine Frage                                                                                                      |
  | Researcher                                                                                                      | Researcher                                                                                                                      |
  | has a question                                                                                                  | hat eine Frage                                                                                                                  |
  | Inbox, ready                                                                                                    | Inbox, bereit                                                                                                                   |
  | Inbox                                                                                                           | Inbox                                                                                                                           |
  | ready                                                                                                           | bereit                                                                                                                          |
  | Deploy, blocked                                                                                                 | Deploy, blockiert                                                                                                               |
  | Deploy                                                                                                          | Deploy                                                                                                                          |
  | blocked                                                                                                         | blockiert                                                                                                                       |
  | New bot                                                                                                         | Neuer Bot                                                                                                                       |
  | +                                                                                                               | +                                                                                                                               |
  | Teams                                                                                                           | Teams                                                                                                                           |
  | Team release                                                                                                    | Team release                                                                                                                    |
  | Re                                                                                                              | Re                                                                                                                              |
  | release                                                                                                         | release                                                                                                                         |
  | Team docs                                                                                                       | Team docs                                                                                                                       |
  | Do                                                                                                              | Do                                                                                                                              |
  | docs                                                                                                            | docs                                                                                                                            |
  | New team                                                                                                        | Neues Team                                                                                                                      |
  | Sam Example, account menu                                                                                       | Sam Example, Kontomenü                                                                                                          |
  | Sam Example                                                                                                     | Sam Example                                                                                                                     |
  | @sam                                                                                                            | @sam                                                                                                                            |

- **Markup:**

  ```html
  <div class="hx-shell-main">
    <header class="hx-shell-head">
      <span class="hx-avatar hx-avatar--pg" data-state="static" aria-hidden="true">
        <!-- penguin -->
      </span>
      <div class="hx-shell-heading">
        <h1 class="hx-shell-title">Builder</h1>
        <span class="hx-state" data-state="working"><span class="hx-mark" data-state="working" aria-hidden="true"></span>working</span>
      </div>
      <button type="button" class="hx-btn hx-btn--ghost hx-btn--icon" aria-label="Open side panel (⌘.)" title="Open side panel (⌘.)" aria-pressed="false">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
          <rect x="2" y="3" width="12" height="10" rx="2"></rect>
          <path d="M10 3v10"></path>
        </svg>
      </button>
    </header>
    <div class="hx-chat-list">
      <div class="hx-chat-col">
        <div class="hx-day" role="separator">Today</div>
        <article class="hx-msg--me" aria-label="You, 09:12">
          <div class="hx-bubble">Add rate limiting to the public API. 60 requests per minute per key, and a clear error when someone is over.</div>
          <time>09:12</time>
        </article>
        <article class="hx-msg">
          <span class="hx-avatar hx-avatar--pg" data-state="static" aria-hidden="true">
            <!-- penguin -->
          </span>
          <div class="hx-msg-body">
            <div class="hx-msg-meta">
              <span>Builder</span>
              <time>09:12</time>
            </div>
            <p>I will add a limiter in front of the public routes and return <code class="hx-code-inline">429</code> with a <code class="hx-code-inline">Retry-After</code> header. Two questions before I start: should the limit be configurable per key, and do internal services count?</p>
          </div>
        </article>
        <article class="hx-msg--me" aria-label="You, 09:14">
          <button type="button" class="hx-quote" title="Go to the original message">
            <b>Builder</b>
            <span>Two questions before I start: should the limit be configurable per key …</span>
          </button>
          <div class="hx-bubble">Configurable per key, default 60. Internal services are exempt.</div>
        </article>
        <article class="hx-msg--me hx-msg--me-cont" aria-label="You, 09:15">
          <div>
            <button type="button" class="hx-thumb" aria-label="Open screenshot support-error.png">
              <svg viewBox="0 0 132 96" preserveAspectRatio="xMidYMid slice" width="132" height="96" aria-hidden="true">
                <rect width="132" height="96" fill="#E7ECF2"></rect>
                <rect x="10" y="10" width="112" height="12" rx="3" fill="#C9D3DE"></rect>
                <rect x="10" y="30" width="70" height="8" rx="2" fill="#AEBBC9"></rect>
                <rect x="10" y="44" width="96" height="8" rx="2" fill="#C9D3DE"></rect>
                <rect x="10" y="58" width="52" height="8" rx="2" fill="#E5604D"></rect>
                <rect x="10" y="72" width="84" height="8" rx="2" fill="#C9D3DE"></rect>
              </svg>
            </button>
            <button type="button" class="hx-attachment">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M4 2h5l3 3v9H4zM9 2v3h3"></path>
              </svg>
              <span>limits-draft.md</span>
              <small>4 KB</small>
            </button>
          </div>
          <div class="hx-bubble">This is the error our support team keeps getting.</div>
          <time>09:15</time>
        </article>
        <article class="hx-msg">
          <span class="hx-avatar hx-avatar--pg" data-state="static" aria-hidden="true">
            <!-- penguin -->
          </span>
          <div class="hx-msg-body">
            <div class="hx-msg-meta">
              <span>Builder</span>
              <time>09:16</time>
            </div>
            <p>Understood. I am working on it; the files are in <code class="hx-code-inline">data/inbox/</code>.</p>
            <ul class="hx-steps" aria-label="Steps">
              <li>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="var(--state-done)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M2.5 6.5l2.3 2.3 4.7-5.3"></path>
                </svg>
                <span>Read 6 files in src/api</span>
              </li>
              <li>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="var(--state-done)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M2.5 6.5l2.3 2.3 4.7-5.3"></path>
                </svg>
                <span>Wrote src/limits.ts</span>
              </li>
              <li>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="var(--state-done)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M2.5 6.5l2.3 2.3 4.7-5.3"></path>
                </svg>
                <span>Ran npm test · 42 passed</span>
              </li>
              <li>
                <span class="hx-mark" data-state="working" aria-hidden="true"></span>
                <span>Editing src/routes/public.ts</span>
              </li>
            </ul>
          </div>
        </article>
      </div>
    </div>
    <div class="hx-chat-foot">
      <div class="hx-chat-foot-col">
        <div class="hx-chat-status" role="status">
          <span class="hx-mark" data-state="working" aria-hidden="true"></span>
          <span class="hx-chat-status-text">Editing src/routes/public.ts</span>
          <span class="hx-badge hx-badge--outline">1 queued</span>
          <button type="button" class="hx-btn hx-btn--outline hx-btn--sm"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><rect width="10" height="10" rx="2" fill="currentColor"></rect></svg>Stop</button>
        </div>
        <div class="hx-composer">
          <div class="hx-composer-row">
            <div>
              <button type="button" class="hx-btn hx-btn--ghost hx-btn--icon" aria-label="Add a file, a photo or a camera picture" aria-haspopup="menu" aria-expanded="false">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
                  <path d="M8 3v10M3 8h10"></path>
                </svg>
              </button>
            </div>
            <textarea class="hx-composer-input" rows="2" aria-label="Message Builder … type / for commands and skills" aria-autocomplete="list" placeholder="Message Builder … type / for commands and skills" value=""></textarea>
          </div>
          <div class="hx-composer-tools">
            <div class="hx-composer-bar">
              <div>
                <button type="button" class="hx-btn hx-btn--ghost hx-btn--sm hx-composer-pick" aria-haspopup="menu" aria-expanded="false" aria-label="Model · Claude Code, current Sonnet">
                  <span>Sonnet</span>
                  <span class="hx-composer-caret" aria-hidden="true">▾</span>
                </button>
              </div>
              <div>
                <button type="button" class="hx-btn hx-btn--ghost hx-btn--sm hx-composer-pick" aria-haspopup="menu" aria-expanded="false" aria-label="Effort, current Medium">
                  <span>Effort medium</span>
                  <span class="hx-composer-caret" aria-hidden="true">▾</span>
                </button>
              </div>
              <div>
                <button type="button" class="hx-btn hx-btn--ghost hx-btn--sm hx-composer-pick" aria-haspopup="menu" aria-expanded="false" aria-label="Permissions · Claude Code, current Auto-accept edits">
                  <span>Auto-accept edits</span>
                  <span class="hx-composer-caret" aria-hidden="true">▾</span>
                </button>
              </div>
            </div>
            <button type="button" class="hx-btn hx-btn--sm hx-composer-send" title="Enter sends · Shift+Enter for a new line">Send<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2L7.2 8.8M14 2L9.6 14l-2.4-5.2L2 6.4z"></path></svg></button>
          </div>
        </div>
        <div class="hx-composer-ctx" role="meter" aria-valuemin="0" aria-valuemax="100" aria-valuenow="38" aria-label="Context used: 38 %, 76k of 200k tokens. The session restarts at 60 %." title="The session restarts at 60 % and hands over to itself.">
          <span class="hx-meter" aria-hidden="true">
            <span class="hx-meter-fill"></span>
            <span class="hx-meter-limit"></span>
          </span>
          <span>Context 38 % · 76k / 200k</span>
        </div>
      </div>
    </div>
  </div>
  ```

## Bot chat – commands and skills

- **Artifact version:** `1795984361-438f`
- **Issue:** #60
- **What shows:** As "Bot chat – working", with `/` typed in the composer. Above the composer a popover list (`hx-menu--list`) opens, left-aligned with the composer: three groups with a small label each ("pulk", "Claude Code commands", "Skills of this bot"), each row the command in mono and a one-line description. The first row is selected (on `accent`).
- **Transitions:**
  - `↑` `↓` → moves the selection
  - `Enter` or click on a row → puts the command into the composer
  - Typing more → "Bot chat – commands, typed "/re""
  - `Esc` → closes the list

- **Copy:**

  | English                                                                                                         | German                                                                                                                          |
  | --------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
  | Builder                                                                                                         | Builder                                                                                                                         |
  | working                                                                                                         | arbeitet                                                                                                                        |
  | Open side panel (⌘.)                                                                                            | Seitenleiste öffnen (⌘.)                                                                                                        |
  | Today                                                                                                           | Heute                                                                                                                           |
  | You, 09:12                                                                                                      | Du, 09:12                                                                                                                       |
  | Add rate limiting to the public API. 60 requests per minute per key, and a clear error when someone is over.    | Bau Rate Limiting in die öffentliche API ein. 60 Anfragen pro Minute und Key, und ein klarer Fehler, wenn jemand darüber liegt. |
  | 09:12                                                                                                           | 09:12                                                                                                                           |
  | I will add a limiter in front of the public routes and return                                                   | Ich setze einen Limiter vor die öffentlichen Routen und gebe                                                                    |
  | 429                                                                                                             | 429                                                                                                                             |
  | with a                                                                                                          | mit einem                                                                                                                       |
  | Retry-After                                                                                                     | Retry-After                                                                                                                     |
  | header. Two questions before I start: should the limit be configurable per key, and do internal services count? | Header zurück. Zwei Fragen, bevor ich anfange: Soll das Limit pro Key einstellbar sein, und zählen interne Dienste mit?         |
  | You, 09:14                                                                                                      | Du, 09:14                                                                                                                       |
  | Go to the original message                                                                                      | Zur ursprünglichen Nachricht                                                                                                    |
  | Two questions before I start: should the limit be configurable per key …                                        | Zwei Fragen, bevor ich anfange: Soll das Limit pro Key einstellbar sein …                                                       |
  | Configurable per key, default 60. Internal services are exempt.                                                 | Pro Key einstellbar, Standard 60. Interne Dienste sind ausgenommen.                                                             |
  | You, 09:15                                                                                                      | Du, 09:15                                                                                                                       |
  | Open screenshot support-error.png                                                                               | Screenshot support-error.png öffnen                                                                                             |
  | limits-draft.md                                                                                                 | limits-draft.md                                                                                                                 |
  | 4 KB                                                                                                            | 4 KB                                                                                                                            |
  | This is the error our support team keeps getting.                                                               | Das ist der Fehler, den unser Support-Team ständig bekommt.                                                                     |
  | 09:15                                                                                                           | 09:15                                                                                                                           |
  | 09:16                                                                                                           | 09:16                                                                                                                           |
  | Understood. I am working on it; the files are in                                                                | Verstanden. Ich arbeite daran; die Dateien liegen in                                                                            |
  | data/inbox/                                                                                                     | data/inbox/                                                                                                                     |
  | .                                                                                                               | .                                                                                                                               |
  | Steps                                                                                                           | Schritte                                                                                                                        |
  | Read 6 files in src/api                                                                                         | 6 Dateien in src/api gelesen                                                                                                    |
  | Wrote src/limits.ts                                                                                             | src/limits.ts geschrieben                                                                                                       |
  | Ran npm test · 42 passed                                                                                        | npm test ausgeführt · 42 bestanden                                                                                              |
  | Editing src/routes/public.ts                                                                                    | Bearbeitet src/routes/public.ts                                                                                                 |
  | 1 queued                                                                                                        | 1 in der Warteschlange                                                                                                          |
  | Stop                                                                                                            | Stoppen                                                                                                                         |
  | Commands and skills                                                                                             | Befehle und Skills                                                                                                              |
  | pulk                                                                                                            | pulk                                                                                                                            |
  | /handoff                                                                                                        | /handoff                                                                                                                        |
  | Write a handover and restart the session                                                                        | Übergabe schreiben und Session neu starten                                                                                      |
  | /memory                                                                                                         | /memory                                                                                                                         |
  | Show what this bot remembers                                                                                    | Zeigen, was sich dieser Bot merkt                                                                                               |
  | /stop                                                                                                           | /stop                                                                                                                           |
  | Stop the current task                                                                                           | Aktuelle Aufgabe stoppen                                                                                                        |
  | Claude Code commands                                                                                            | Claude-Code-Befehle                                                                                                             |
  | /compact                                                                                                        | /compact                                                                                                                        |
  | Summarize the conversation to free context                                                                      | Gespräch zusammenfassen, um Kontext freizugeben                                                                                 |
  | /clear                                                                                                          | /clear                                                                                                                          |
  | Start over with an empty context                                                                                | Mit leerem Kontext neu beginnen                                                                                                 |
  | /review                                                                                                         | /review                                                                                                                         |
  | Review the current changes                                                                                      | Aktuelle Änderungen prüfen                                                                                                      |
  | /init                                                                                                           | /init                                                                                                                           |
  | Write a CLAUDE.md for this workspace                                                                            | Eine CLAUDE.md für diesen Workspace schreiben                                                                                   |
  | Skills of this bot                                                                                              | Skills dieses Bots                                                                                                              |
  | /reviewing-changes                                                                                              | /reviewing-changes                                                                                                              |
  | Review a diff and write one report with proof                                                                   | Diff prüfen und einen Bericht mit Belegen schreiben                                                                             |
  | /cutting-releases                                                                                               | /cutting-releases                                                                                                               |
  | Release workflow from version bump to install                                                                   | Release-Ablauf von der Versionsanhebung bis zur Installation                                                                    |
  | /frontend-design:frontend-design                                                                                | /frontend-design:frontend-design                                                                                                |
  | Plugin skill · distinctive UI design                                                                            | Plugin-Skill · eigenständiges UI-Design                                                                                         |
  | Add a file, a photo or a camera picture                                                                         | Datei, Foto oder Kamerabild hinzufügen                                                                                          |
  | Message Builder … type / for commands and skills                                                                | Nachricht an Builder … / für Befehle und Skills                                                                                 |
  | Model · Claude Code, current Sonnet                                                                             | Modell · Claude Code, aktuell Sonnet                                                                                            |
  | Sonnet                                                                                                          | Sonnet                                                                                                                          |
  | ▾                                                                                                               | ▾                                                                                                                               |
  | Effort, current Medium                                                                                          | Effort, aktuell mittel                                                                                                          |
  | Effort medium                                                                                                   | Effort mittel                                                                                                                   |
  | Permissions · Claude Code, current Auto-accept edits                                                            | Rechte · Claude Code, aktuell Änderungen automatisch annehmen                                                                   |
  | Auto-accept edits                                                                                               | Änderungen automatisch annehmen                                                                                                 |
  | Enter sends · Shift+Enter for a new line                                                                        | Enter sendet · Shift+Enter für eine neue Zeile                                                                                  |
  | Send                                                                                                            | Senden                                                                                                                          |
  | Context used: 38 %, 76k of 200k tokens. The session restarts at 60 %.                                           | Kontext belegt: 38 %, 76k von 200k Tokens. Die Session startet bei 60 % neu.                                                    |
  | The session restarts at 60 % and hands over to itself.                                                          | Die Session startet bei 60 % neu und übergibt an sich selbst.                                                                   |
  | Context 38 % · 76k / 200k                                                                                       | Kontext 38 % · 76k / 200k                                                                                                       |
  | /                                                                                                               | /                                                                                                                               |
  | Navigation                                                                                                      | Navigation                                                                                                                      |
  | Collapse navigation (⌘B)                                                                                        | Navigation einklappen (⌘B)                                                                                                      |
  | Search                                                                                                          | Suchen                                                                                                                          |
  | ⌘                                                                                                               | ⌘                                                                                                                               |
  | K                                                                                                               | K                                                                                                                               |
  | Needs you: 4 waiting                                                                                            | Braucht dich: 4 warten                                                                                                          |
  | Needs you, 4 waiting                                                                                            | Braucht dich, 4 warten                                                                                                          |
  | Needs you                                                                                                       | Braucht dich                                                                                                                    |
  | 4                                                                                                               | 4                                                                                                                               |
  | Bots                                                                                                            | Bots                                                                                                                            |
  | Reviewer, needs approval                                                                                        | Reviewer, wartet auf Freigabe                                                                                                   |
  | Reviewer                                                                                                        | Reviewer                                                                                                                        |
  | needs approval                                                                                                  | wartet auf Freigabe                                                                                                             |
  | Builder, working                                                                                                | Builder, arbeitet                                                                                                               |
  | Researcher, has a question                                                                                      | Researcher, hat eine Frage                                                                                                      |
  | Researcher                                                                                                      | Researcher                                                                                                                      |
  | has a question                                                                                                  | hat eine Frage                                                                                                                  |
  | Inbox, ready                                                                                                    | Inbox, bereit                                                                                                                   |
  | Inbox                                                                                                           | Inbox                                                                                                                           |
  | ready                                                                                                           | bereit                                                                                                                          |
  | Deploy, blocked                                                                                                 | Deploy, blockiert                                                                                                               |
  | Deploy                                                                                                          | Deploy                                                                                                                          |
  | blocked                                                                                                         | blockiert                                                                                                                       |
  | New bot                                                                                                         | Neuer Bot                                                                                                                       |
  | +                                                                                                               | +                                                                                                                               |
  | Teams                                                                                                           | Teams                                                                                                                           |
  | Team release                                                                                                    | Team release                                                                                                                    |
  | Re                                                                                                              | Re                                                                                                                              |
  | release                                                                                                         | release                                                                                                                         |
  | Team docs                                                                                                       | Team docs                                                                                                                       |
  | Do                                                                                                              | Do                                                                                                                              |
  | docs                                                                                                            | docs                                                                                                                            |
  | New team                                                                                                        | Neues Team                                                                                                                      |
  | Sam Example, account menu                                                                                       | Sam Example, Kontomenü                                                                                                          |
  | Sam Example                                                                                                     | Sam Example                                                                                                                     |
  | @sam                                                                                                            | @sam                                                                                                                            |

- **Markup:**

  ```html
  <div class="hx-shell-main">
    <header class="hx-shell-head">
      <span class="hx-avatar hx-avatar--pg" data-state="static" aria-hidden="true">
        <!-- penguin -->
      </span>
      <div class="hx-shell-heading">
        <h1 class="hx-shell-title">Builder</h1>
        <span class="hx-state" data-state="working"><span class="hx-mark" data-state="working" aria-hidden="true"></span>working</span>
      </div>
      <button type="button" class="hx-btn hx-btn--ghost hx-btn--icon" aria-label="Open side panel (⌘.)" title="Open side panel (⌘.)" aria-pressed="false">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
          <rect x="2" y="3" width="12" height="10" rx="2"></rect>
          <path d="M10 3v10"></path>
        </svg>
      </button>
    </header>
    <div class="hx-chat-list">
      <div class="hx-chat-col">
        <div class="hx-day" role="separator">Today</div>
        <article class="hx-msg--me" aria-label="You, 09:12">
          <div class="hx-bubble">Add rate limiting to the public API. 60 requests per minute per key, and a clear error when someone is over.</div>
          <time>09:12</time>
        </article>
        <article class="hx-msg">
          <span class="hx-avatar hx-avatar--pg" data-state="static" aria-hidden="true">
            <!-- penguin -->
          </span>
          <div class="hx-msg-body">
            <div class="hx-msg-meta">
              <span>Builder</span>
              <time>09:12</time>
            </div>
            <p>I will add a limiter in front of the public routes and return <code class="hx-code-inline">429</code> with a <code class="hx-code-inline">Retry-After</code> header. Two questions before I start: should the limit be configurable per key, and do internal services count?</p>
          </div>
        </article>
        <article class="hx-msg--me" aria-label="You, 09:14">
          <button type="button" class="hx-quote" title="Go to the original message">
            <b>Builder</b>
            <span>Two questions before I start: should the limit be configurable per key …</span>
          </button>
          <div class="hx-bubble">Configurable per key, default 60. Internal services are exempt.</div>
        </article>
        <article class="hx-msg--me hx-msg--me-cont" aria-label="You, 09:15">
          <div>
            <button type="button" class="hx-thumb" aria-label="Open screenshot support-error.png">
              <svg viewBox="0 0 132 96" preserveAspectRatio="xMidYMid slice" width="132" height="96" aria-hidden="true">
                <rect width="132" height="96" fill="#E7ECF2"></rect>
                <rect x="10" y="10" width="112" height="12" rx="3" fill="#C9D3DE"></rect>
                <rect x="10" y="30" width="70" height="8" rx="2" fill="#AEBBC9"></rect>
                <rect x="10" y="44" width="96" height="8" rx="2" fill="#C9D3DE"></rect>
                <rect x="10" y="58" width="52" height="8" rx="2" fill="#E5604D"></rect>
                <rect x="10" y="72" width="84" height="8" rx="2" fill="#C9D3DE"></rect>
              </svg>
            </button>
            <button type="button" class="hx-attachment">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M4 2h5l3 3v9H4zM9 2v3h3"></path>
              </svg>
              <span>limits-draft.md</span>
              <small>4 KB</small>
            </button>
          </div>
          <div class="hx-bubble">This is the error our support team keeps getting.</div>
          <time>09:15</time>
        </article>
        <article class="hx-msg">
          <span class="hx-avatar hx-avatar--pg" data-state="static" aria-hidden="true">
            <!-- penguin -->
          </span>
          <div class="hx-msg-body">
            <div class="hx-msg-meta">
              <span>Builder</span>
              <time>09:16</time>
            </div>
            <p>Understood. I am working on it; the files are in <code class="hx-code-inline">data/inbox/</code>.</p>
            <ul class="hx-steps" aria-label="Steps">
              <li>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="var(--state-done)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M2.5 6.5l2.3 2.3 4.7-5.3"></path>
                </svg>
                <span>Read 6 files in src/api</span>
              </li>
              <li>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="var(--state-done)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M2.5 6.5l2.3 2.3 4.7-5.3"></path>
                </svg>
                <span>Wrote src/limits.ts</span>
              </li>
              <li>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="var(--state-done)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M2.5 6.5l2.3 2.3 4.7-5.3"></path>
                </svg>
                <span>Ran npm test · 42 passed</span>
              </li>
              <li>
                <span class="hx-mark" data-state="working" aria-hidden="true"></span>
                <span>Editing src/routes/public.ts</span>
              </li>
            </ul>
          </div>
        </article>
      </div>
    </div>
    <div class="hx-chat-foot">
      <div class="hx-chat-foot-col">
        <div class="hx-chat-status" role="status">
          <span class="hx-mark" data-state="working" aria-hidden="true"></span>
          <span class="hx-chat-status-text">Editing src/routes/public.ts</span>
          <span class="hx-badge hx-badge--outline">1 queued</span>
          <button type="button" class="hx-btn hx-btn--outline hx-btn--sm"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><rect width="10" height="10" rx="2" fill="currentColor"></rect></svg>Stop</button>
        </div>
        <div class="hx-composer">
          <div class="hx-popover hx-menu hx-menu--list" role="listbox" aria-label="Commands and skills">
            <div class="hx-menu-group" role="group" aria-label="pulk">
              <span class="hx-sidebar-label">pulk</span>
              <button type="button" role="option" aria-selected="true" class="hx-sidebar-item">
                <span>
                  <span>/handoff</span>
                  <span>Write a handover and restart the session</span>
                </span>
              </button>
              <button type="button" role="option" aria-selected="false" class="hx-sidebar-item">
                <span>
                  <span>/memory</span>
                  <span>Show what this bot remembers</span>
                </span>
              </button>
              <button type="button" role="option" aria-selected="false" class="hx-sidebar-item">
                <span>
                  <span>/stop</span>
                  <span>Stop the current task</span>
                </span>
              </button>
            </div>
            <div class="hx-menu-group" role="group" aria-label="Claude Code commands">
              <span class="hx-sidebar-label">Claude Code commands</span>
              <button type="button" role="option" aria-selected="false" class="hx-sidebar-item">
                <span>
                  <span>/compact</span>
                  <span>Summarize the conversation to free context</span>
                </span>
              </button>
              <button type="button" role="option" aria-selected="false" class="hx-sidebar-item">
                <span>
                  <span>/clear</span>
                  <span>Start over with an empty context</span>
                </span>
              </button>
              <button type="button" role="option" aria-selected="false" class="hx-sidebar-item">
                <span>
                  <span>/review</span>
                  <span>Review the current changes</span>
                </span>
              </button>
              <button type="button" role="option" aria-selected="false" class="hx-sidebar-item">
                <span>
                  <span>/init</span>
                  <span>Write a CLAUDE.md for this workspace</span>
                </span>
              </button>
            </div>
            <div class="hx-menu-group" role="group" aria-label="Skills of this bot">
              <span class="hx-sidebar-label">Skills of this bot</span>
              <button type="button" role="option" aria-selected="false" class="hx-sidebar-item">
                <span>
                  <span>/reviewing-changes</span>
                  <span>Review a diff and write one report with proof</span>
                </span>
              </button>
              <button type="button" role="option" aria-selected="false" class="hx-sidebar-item">
                <span>
                  <span>/cutting-releases</span>
                  <span>Release workflow from version bump to install</span>
                </span>
              </button>
              <button type="button" role="option" aria-selected="false" class="hx-sidebar-item">
                <span>
                  <span>/frontend-design:frontend-design</span>
                  <span>Plugin skill · distinctive UI design</span>
                </span>
              </button>
            </div>
          </div>
          <div class="hx-composer-row">
            <div>
              <button type="button" class="hx-btn hx-btn--ghost hx-btn--icon" aria-label="Add a file, a photo or a camera picture" aria-haspopup="menu" aria-expanded="false">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
                  <path d="M8 3v10M3 8h10"></path>
                </svg>
              </button>
            </div>
            <textarea class="hx-composer-input" rows="2" aria-label="Message Builder … type / for commands and skills" aria-autocomplete="list" placeholder="Message Builder … type / for commands and skills" value="/"></textarea>
          </div>
          <div class="hx-composer-tools">
            <div class="hx-composer-bar">
              <div>
                <button type="button" class="hx-btn hx-btn--ghost hx-btn--sm hx-composer-pick" aria-haspopup="menu" aria-expanded="false" aria-label="Model · Claude Code, current Sonnet">
                  <span>Sonnet</span>
                  <span class="hx-composer-caret" aria-hidden="true">▾</span>
                </button>
              </div>
              <div>
                <button type="button" class="hx-btn hx-btn--ghost hx-btn--sm hx-composer-pick" aria-haspopup="menu" aria-expanded="false" aria-label="Effort, current Medium">
                  <span>Effort medium</span>
                  <span class="hx-composer-caret" aria-hidden="true">▾</span>
                </button>
              </div>
              <div>
                <button type="button" class="hx-btn hx-btn--ghost hx-btn--sm hx-composer-pick" aria-haspopup="menu" aria-expanded="false" aria-label="Permissions · Claude Code, current Auto-accept edits">
                  <span>Auto-accept edits</span>
                  <span class="hx-composer-caret" aria-hidden="true">▾</span>
                </button>
              </div>
            </div>
            <button type="button" class="hx-btn hx-btn--sm hx-composer-send" title="Enter sends · Shift+Enter for a new line">Send<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2L7.2 8.8M14 2L9.6 14l-2.4-5.2L2 6.4z"></path></svg></button>
          </div>
        </div>
        <div class="hx-composer-ctx" role="meter" aria-valuemin="0" aria-valuemax="100" aria-valuenow="38" aria-label="Context used: 38 %, 76k of 200k tokens. The session restarts at 60 %." title="The session restarts at 60 % and hands over to itself.">
          <span class="hx-meter" aria-hidden="true">
            <span class="hx-meter-fill"></span>
            <span class="hx-meter-limit"></span>
          </span>
          <span>Context 38 % · 76k / 200k</span>
        </div>
      </div>
    </div>
  </div>
  ```

## Bot chat – commands, typed "/re"

- **Artifact version:** `1795984361-438f`
- **Issue:** #60
- **What shows:** As "Bot chat – commands and skills", filtered by what is typed: the group "pulk" is gone, "Claude Code commands" holds only `/review` (selected), "Skills of this bot" holds `/reviewing-changes` and `/cutting-releases`.
- **Transitions:**
  - `Enter` → takes `/review`
  - Backspace to `/` → "Bot chat – commands and skills"
  - `Esc` → closes the list

- **Copy:**

  | English                                                                                                         | German                                                                                                                          |
  | --------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
  | Builder                                                                                                         | Builder                                                                                                                         |
  | working                                                                                                         | arbeitet                                                                                                                        |
  | Open side panel (⌘.)                                                                                            | Seitenleiste öffnen (⌘.)                                                                                                        |
  | Today                                                                                                           | Heute                                                                                                                           |
  | You, 09:12                                                                                                      | Du, 09:12                                                                                                                       |
  | Add rate limiting to the public API. 60 requests per minute per key, and a clear error when someone is over.    | Bau Rate Limiting in die öffentliche API ein. 60 Anfragen pro Minute und Key, und ein klarer Fehler, wenn jemand darüber liegt. |
  | 09:12                                                                                                           | 09:12                                                                                                                           |
  | I will add a limiter in front of the public routes and return                                                   | Ich setze einen Limiter vor die öffentlichen Routen und gebe                                                                    |
  | 429                                                                                                             | 429                                                                                                                             |
  | with a                                                                                                          | mit einem                                                                                                                       |
  | Retry-After                                                                                                     | Retry-After                                                                                                                     |
  | header. Two questions before I start: should the limit be configurable per key, and do internal services count? | Header zurück. Zwei Fragen, bevor ich anfange: Soll das Limit pro Key einstellbar sein, und zählen interne Dienste mit?         |
  | You, 09:14                                                                                                      | Du, 09:14                                                                                                                       |
  | Go to the original message                                                                                      | Zur ursprünglichen Nachricht                                                                                                    |
  | Two questions before I start: should the limit be configurable per key …                                        | Zwei Fragen, bevor ich anfange: Soll das Limit pro Key einstellbar sein …                                                       |
  | Configurable per key, default 60. Internal services are exempt.                                                 | Pro Key einstellbar, Standard 60. Interne Dienste sind ausgenommen.                                                             |
  | You, 09:15                                                                                                      | Du, 09:15                                                                                                                       |
  | Open screenshot support-error.png                                                                               | Screenshot support-error.png öffnen                                                                                             |
  | limits-draft.md                                                                                                 | limits-draft.md                                                                                                                 |
  | 4 KB                                                                                                            | 4 KB                                                                                                                            |
  | This is the error our support team keeps getting.                                                               | Das ist der Fehler, den unser Support-Team ständig bekommt.                                                                     |
  | 09:15                                                                                                           | 09:15                                                                                                                           |
  | 09:16                                                                                                           | 09:16                                                                                                                           |
  | Understood. I am working on it; the files are in                                                                | Verstanden. Ich arbeite daran; die Dateien liegen in                                                                            |
  | data/inbox/                                                                                                     | data/inbox/                                                                                                                     |
  | .                                                                                                               | .                                                                                                                               |
  | Steps                                                                                                           | Schritte                                                                                                                        |
  | Read 6 files in src/api                                                                                         | 6 Dateien in src/api gelesen                                                                                                    |
  | Wrote src/limits.ts                                                                                             | src/limits.ts geschrieben                                                                                                       |
  | Ran npm test · 42 passed                                                                                        | npm test ausgeführt · 42 bestanden                                                                                              |
  | Editing src/routes/public.ts                                                                                    | Bearbeitet src/routes/public.ts                                                                                                 |
  | 1 queued                                                                                                        | 1 in der Warteschlange                                                                                                          |
  | Stop                                                                                                            | Stoppen                                                                                                                         |
  | Commands and skills                                                                                             | Befehle und Skills                                                                                                              |
  | Claude Code commands                                                                                            | Claude-Code-Befehle                                                                                                             |
  | /review                                                                                                         | /review                                                                                                                         |
  | Review the current changes                                                                                      | Aktuelle Änderungen prüfen                                                                                                      |
  | Skills of this bot                                                                                              | Skills dieses Bots                                                                                                              |
  | /reviewing-changes                                                                                              | /reviewing-changes                                                                                                              |
  | Review a diff and write one report with proof                                                                   | Diff prüfen und einen Bericht mit Belegen schreiben                                                                             |
  | /cutting-releases                                                                                               | /cutting-releases                                                                                                               |
  | Release workflow from version bump to install                                                                   | Release-Ablauf von der Versionsanhebung bis zur Installation                                                                    |
  | Add a file, a photo or a camera picture                                                                         | Datei, Foto oder Kamerabild hinzufügen                                                                                          |
  | Message Builder … type / for commands and skills                                                                | Nachricht an Builder … / für Befehle und Skills                                                                                 |
  | Model · Claude Code, current Sonnet                                                                             | Modell · Claude Code, aktuell Sonnet                                                                                            |
  | Sonnet                                                                                                          | Sonnet                                                                                                                          |
  | ▾                                                                                                               | ▾                                                                                                                               |
  | Effort, current Medium                                                                                          | Effort, aktuell mittel                                                                                                          |
  | Effort medium                                                                                                   | Effort mittel                                                                                                                   |
  | Permissions · Claude Code, current Auto-accept edits                                                            | Rechte · Claude Code, aktuell Änderungen automatisch annehmen                                                                   |
  | Auto-accept edits                                                                                               | Änderungen automatisch annehmen                                                                                                 |
  | Enter sends · Shift+Enter for a new line                                                                        | Enter sendet · Shift+Enter für eine neue Zeile                                                                                  |
  | Send                                                                                                            | Senden                                                                                                                          |
  | Context used: 38 %, 76k of 200k tokens. The session restarts at 60 %.                                           | Kontext belegt: 38 %, 76k von 200k Tokens. Die Session startet bei 60 % neu.                                                    |
  | The session restarts at 60 % and hands over to itself.                                                          | Die Session startet bei 60 % neu und übergibt an sich selbst.                                                                   |
  | Context 38 % · 76k / 200k                                                                                       | Kontext 38 % · 76k / 200k                                                                                                       |
  | /r                                                                                                              | /r                                                                                                                              |
  | Navigation                                                                                                      | Navigation                                                                                                                      |
  | pulk                                                                                                            | pulk                                                                                                                            |
  | Collapse navigation (⌘B)                                                                                        | Navigation einklappen (⌘B)                                                                                                      |
  | Search                                                                                                          | Suchen                                                                                                                          |
  | ⌘                                                                                                               | ⌘                                                                                                                               |
  | K                                                                                                               | K                                                                                                                               |
  | Needs you: 4 waiting                                                                                            | Braucht dich: 4 warten                                                                                                          |
  | Needs you, 4 waiting                                                                                            | Braucht dich, 4 warten                                                                                                          |
  | Needs you                                                                                                       | Braucht dich                                                                                                                    |
  | 4                                                                                                               | 4                                                                                                                               |
  | Bots                                                                                                            | Bots                                                                                                                            |
  | Reviewer, needs approval                                                                                        | Reviewer, wartet auf Freigabe                                                                                                   |
  | Reviewer                                                                                                        | Reviewer                                                                                                                        |
  | needs approval                                                                                                  | wartet auf Freigabe                                                                                                             |
  | Builder, working                                                                                                | Builder, arbeitet                                                                                                               |
  | Researcher, has a question                                                                                      | Researcher, hat eine Frage                                                                                                      |
  | Researcher                                                                                                      | Researcher                                                                                                                      |
  | has a question                                                                                                  | hat eine Frage                                                                                                                  |
  | Inbox, ready                                                                                                    | Inbox, bereit                                                                                                                   |
  | Inbox                                                                                                           | Inbox                                                                                                                           |
  | ready                                                                                                           | bereit                                                                                                                          |
  | Deploy, blocked                                                                                                 | Deploy, blockiert                                                                                                               |
  | Deploy                                                                                                          | Deploy                                                                                                                          |
  | blocked                                                                                                         | blockiert                                                                                                                       |
  | New bot                                                                                                         | Neuer Bot                                                                                                                       |
  | +                                                                                                               | +                                                                                                                               |
  | Teams                                                                                                           | Teams                                                                                                                           |
  | Team release                                                                                                    | Team release                                                                                                                    |
  | Re                                                                                                              | Re                                                                                                                              |
  | release                                                                                                         | release                                                                                                                         |
  | Team docs                                                                                                       | Team docs                                                                                                                       |
  | Do                                                                                                              | Do                                                                                                                              |
  | docs                                                                                                            | docs                                                                                                                            |
  | New team                                                                                                        | Neues Team                                                                                                                      |
  | Sam Example, account menu                                                                                       | Sam Example, Kontomenü                                                                                                          |
  | Sam Example                                                                                                     | Sam Example                                                                                                                     |
  | @sam                                                                                                            | @sam                                                                                                                            |

- **Markup:**

  ```html
  <div class="hx-shell-main">
    <header class="hx-shell-head">
      <span class="hx-avatar hx-avatar--pg" data-state="static" aria-hidden="true">
        <!-- penguin -->
      </span>
      <div class="hx-shell-heading">
        <h1 class="hx-shell-title">Builder</h1>
        <span class="hx-state" data-state="working"><span class="hx-mark" data-state="working" aria-hidden="true"></span>working</span>
      </div>
      <button type="button" class="hx-btn hx-btn--ghost hx-btn--icon" aria-label="Open side panel (⌘.)" title="Open side panel (⌘.)" aria-pressed="false">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
          <rect x="2" y="3" width="12" height="10" rx="2"></rect>
          <path d="M10 3v10"></path>
        </svg>
      </button>
    </header>
    <div class="hx-chat-list">
      <div class="hx-chat-col">
        <div class="hx-day" role="separator">Today</div>
        <article class="hx-msg--me" aria-label="You, 09:12">
          <div class="hx-bubble">Add rate limiting to the public API. 60 requests per minute per key, and a clear error when someone is over.</div>
          <time>09:12</time>
        </article>
        <article class="hx-msg">
          <span class="hx-avatar hx-avatar--pg" data-state="static" aria-hidden="true">
            <!-- penguin -->
          </span>
          <div class="hx-msg-body">
            <div class="hx-msg-meta">
              <span>Builder</span>
              <time>09:12</time>
            </div>
            <p>I will add a limiter in front of the public routes and return <code class="hx-code-inline">429</code> with a <code class="hx-code-inline">Retry-After</code> header. Two questions before I start: should the limit be configurable per key, and do internal services count?</p>
          </div>
        </article>
        <article class="hx-msg--me" aria-label="You, 09:14">
          <button type="button" class="hx-quote" title="Go to the original message">
            <b>Builder</b>
            <span>Two questions before I start: should the limit be configurable per key …</span>
          </button>
          <div class="hx-bubble">Configurable per key, default 60. Internal services are exempt.</div>
        </article>
        <article class="hx-msg--me hx-msg--me-cont" aria-label="You, 09:15">
          <div>
            <button type="button" class="hx-thumb" aria-label="Open screenshot support-error.png">
              <svg viewBox="0 0 132 96" preserveAspectRatio="xMidYMid slice" width="132" height="96" aria-hidden="true">
                <rect width="132" height="96" fill="#E7ECF2"></rect>
                <rect x="10" y="10" width="112" height="12" rx="3" fill="#C9D3DE"></rect>
                <rect x="10" y="30" width="70" height="8" rx="2" fill="#AEBBC9"></rect>
                <rect x="10" y="44" width="96" height="8" rx="2" fill="#C9D3DE"></rect>
                <rect x="10" y="58" width="52" height="8" rx="2" fill="#E5604D"></rect>
                <rect x="10" y="72" width="84" height="8" rx="2" fill="#C9D3DE"></rect>
              </svg>
            </button>
            <button type="button" class="hx-attachment">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M4 2h5l3 3v9H4zM9 2v3h3"></path>
              </svg>
              <span>limits-draft.md</span>
              <small>4 KB</small>
            </button>
          </div>
          <div class="hx-bubble">This is the error our support team keeps getting.</div>
          <time>09:15</time>
        </article>
        <article class="hx-msg">
          <span class="hx-avatar hx-avatar--pg" data-state="static" aria-hidden="true">
            <!-- penguin -->
          </span>
          <div class="hx-msg-body">
            <div class="hx-msg-meta">
              <span>Builder</span>
              <time>09:16</time>
            </div>
            <p>Understood. I am working on it; the files are in <code class="hx-code-inline">data/inbox/</code>.</p>
            <ul class="hx-steps" aria-label="Steps">
              <li>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="var(--state-done)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M2.5 6.5l2.3 2.3 4.7-5.3"></path>
                </svg>
                <span>Read 6 files in src/api</span>
              </li>
              <li>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="var(--state-done)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M2.5 6.5l2.3 2.3 4.7-5.3"></path>
                </svg>
                <span>Wrote src/limits.ts</span>
              </li>
              <li>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="var(--state-done)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M2.5 6.5l2.3 2.3 4.7-5.3"></path>
                </svg>
                <span>Ran npm test · 42 passed</span>
              </li>
              <li>
                <span class="hx-mark" data-state="working" aria-hidden="true"></span>
                <span>Editing src/routes/public.ts</span>
              </li>
            </ul>
          </div>
        </article>
      </div>
    </div>
    <div class="hx-chat-foot">
      <div class="hx-chat-foot-col">
        <div class="hx-chat-status" role="status">
          <span class="hx-mark" data-state="working" aria-hidden="true"></span>
          <span class="hx-chat-status-text">Editing src/routes/public.ts</span>
          <span class="hx-badge hx-badge--outline">1 queued</span>
          <button type="button" class="hx-btn hx-btn--outline hx-btn--sm"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><rect width="10" height="10" rx="2" fill="currentColor"></rect></svg>Stop</button>
        </div>
        <div class="hx-composer">
          <div class="hx-popover hx-menu hx-menu--list" role="listbox" aria-label="Commands and skills">
            <div class="hx-menu-group" role="group" aria-label="Claude Code commands">
              <span class="hx-sidebar-label">Claude Code commands</span>
              <button type="button" role="option" aria-selected="true" class="hx-sidebar-item">
                <span>
                  <span>/review</span>
                  <span>Review the current changes</span>
                </span>
              </button>
            </div>
            <div class="hx-menu-group" role="group" aria-label="Skills of this bot">
              <span class="hx-sidebar-label">Skills of this bot</span>
              <button type="button" role="option" aria-selected="false" class="hx-sidebar-item">
                <span>
                  <span>/reviewing-changes</span>
                  <span>Review a diff and write one report with proof</span>
                </span>
              </button>
              <button type="button" role="option" aria-selected="false" class="hx-sidebar-item">
                <span>
                  <span>/cutting-releases</span>
                  <span>Release workflow from version bump to install</span>
                </span>
              </button>
            </div>
          </div>
          <div class="hx-composer-row">
            <div>
              <button type="button" class="hx-btn hx-btn--ghost hx-btn--icon" aria-label="Add a file, a photo or a camera picture" aria-haspopup="menu" aria-expanded="false">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
                  <path d="M8 3v10M3 8h10"></path>
                </svg>
              </button>
            </div>
            <textarea class="hx-composer-input" rows="2" aria-label="Message Builder … type / for commands and skills" aria-autocomplete="list" placeholder="Message Builder … type / for commands and skills" value="/re"></textarea>
          </div>
          <div class="hx-composer-tools">
            <div class="hx-composer-bar">
              <div>
                <button type="button" class="hx-btn hx-btn--ghost hx-btn--sm hx-composer-pick" aria-haspopup="menu" aria-expanded="false" aria-label="Model · Claude Code, current Sonnet">
                  <span>Sonnet</span>
                  <span class="hx-composer-caret" aria-hidden="true">▾</span>
                </button>
              </div>
              <div>
                <button type="button" class="hx-btn hx-btn--ghost hx-btn--sm hx-composer-pick" aria-haspopup="menu" aria-expanded="false" aria-label="Effort, current Medium">
                  <span>Effort medium</span>
                  <span class="hx-composer-caret" aria-hidden="true">▾</span>
                </button>
              </div>
              <div>
                <button type="button" class="hx-btn hx-btn--ghost hx-btn--sm hx-composer-pick" aria-haspopup="menu" aria-expanded="false" aria-label="Permissions · Claude Code, current Auto-accept edits">
                  <span>Auto-accept edits</span>
                  <span class="hx-composer-caret" aria-hidden="true">▾</span>
                </button>
              </div>
            </div>
            <button type="button" class="hx-btn hx-btn--sm hx-composer-send" title="Enter sends · Shift+Enter for a new line">Send<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2L7.2 8.8M14 2L9.6 14l-2.4-5.2L2 6.4z"></path></svg></button>
          </div>
        </div>
        <div class="hx-composer-ctx" role="meter" aria-valuemin="0" aria-valuemax="100" aria-valuenow="38" aria-label="Context used: 38 %, 76k of 200k tokens. The session restarts at 60 %." title="The session restarts at 60 % and hands over to itself.">
          <span class="hx-meter" aria-hidden="true">
            <span class="hx-meter-fill"></span>
            <span class="hx-meter-limit"></span>
          </span>
          <span>Context 38 % · 76k / 200k</span>
        </div>
      </div>
    </div>
  </div>
  ```

## Bot chat – permission menu

- **Artifact version:** `1795984361-438f`
- **Issue:** #60
- **What shows:** As "Bot chat – working", with the permissions picker pressed. A compact menu (`hx-menu--compact`) opens above the picker: a label "Permissions · Claude Code" and four radio rows (Always ask, Auto-accept edits, Plan only, Allow everything); the current one, "Auto-accept edits", has a check mark at the end.
- **Transitions:**
  - A row → sets the permissions and closes the menu
  - `Esc` or click outside → closes the menu

- **Copy:**

  | English                                                                                                         | German                                                                                                                          |
  | --------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
  | Builder                                                                                                         | Builder                                                                                                                         |
  | working                                                                                                         | arbeitet                                                                                                                        |
  | Open side panel (⌘.)                                                                                            | Seitenleiste öffnen (⌘.)                                                                                                        |
  | Today                                                                                                           | Heute                                                                                                                           |
  | You, 09:12                                                                                                      | Du, 09:12                                                                                                                       |
  | Add rate limiting to the public API. 60 requests per minute per key, and a clear error when someone is over.    | Bau Rate Limiting in die öffentliche API ein. 60 Anfragen pro Minute und Key, und ein klarer Fehler, wenn jemand darüber liegt. |
  | 09:12                                                                                                           | 09:12                                                                                                                           |
  | I will add a limiter in front of the public routes and return                                                   | Ich setze einen Limiter vor die öffentlichen Routen und gebe                                                                    |
  | 429                                                                                                             | 429                                                                                                                             |
  | with a                                                                                                          | mit einem                                                                                                                       |
  | Retry-After                                                                                                     | Retry-After                                                                                                                     |
  | header. Two questions before I start: should the limit be configurable per key, and do internal services count? | Header zurück. Zwei Fragen, bevor ich anfange: Soll das Limit pro Key einstellbar sein, und zählen interne Dienste mit?         |
  | You, 09:14                                                                                                      | Du, 09:14                                                                                                                       |
  | Go to the original message                                                                                      | Zur ursprünglichen Nachricht                                                                                                    |
  | Two questions before I start: should the limit be configurable per key …                                        | Zwei Fragen, bevor ich anfange: Soll das Limit pro Key einstellbar sein …                                                       |
  | Configurable per key, default 60. Internal services are exempt.                                                 | Pro Key einstellbar, Standard 60. Interne Dienste sind ausgenommen.                                                             |
  | You, 09:15                                                                                                      | Du, 09:15                                                                                                                       |
  | Open screenshot support-error.png                                                                               | Screenshot support-error.png öffnen                                                                                             |
  | limits-draft.md                                                                                                 | limits-draft.md                                                                                                                 |
  | 4 KB                                                                                                            | 4 KB                                                                                                                            |
  | This is the error our support team keeps getting.                                                               | Das ist der Fehler, den unser Support-Team ständig bekommt.                                                                     |
  | 09:15                                                                                                           | 09:15                                                                                                                           |
  | 09:16                                                                                                           | 09:16                                                                                                                           |
  | Understood. I am working on it; the files are in                                                                | Verstanden. Ich arbeite daran; die Dateien liegen in                                                                            |
  | data/inbox/                                                                                                     | data/inbox/                                                                                                                     |
  | .                                                                                                               | .                                                                                                                               |
  | Steps                                                                                                           | Schritte                                                                                                                        |
  | Read 6 files in src/api                                                                                         | 6 Dateien in src/api gelesen                                                                                                    |
  | Wrote src/limits.ts                                                                                             | src/limits.ts geschrieben                                                                                                       |
  | Ran npm test · 42 passed                                                                                        | npm test ausgeführt · 42 bestanden                                                                                              |
  | Editing src/routes/public.ts                                                                                    | Bearbeitet src/routes/public.ts                                                                                                 |
  | 1 queued                                                                                                        | 1 in der Warteschlange                                                                                                          |
  | Stop                                                                                                            | Stoppen                                                                                                                         |
  | Add a file, a photo or a camera picture                                                                         | Datei, Foto oder Kamerabild hinzufügen                                                                                          |
  | Message Builder … type / for commands and skills                                                                | Nachricht an Builder … / für Befehle und Skills                                                                                 |
  | Model · Claude Code, current Sonnet                                                                             | Modell · Claude Code, aktuell Sonnet                                                                                            |
  | Sonnet                                                                                                          | Sonnet                                                                                                                          |
  | ▾                                                                                                               | ▾                                                                                                                               |
  | Effort, current Medium                                                                                          | Effort, aktuell mittel                                                                                                          |
  | Effort medium                                                                                                   | Effort mittel                                                                                                                   |
  | Permissions · Claude Code, current Auto-accept edits                                                            | Rechte · Claude Code, aktuell Änderungen automatisch annehmen                                                                   |
  | Auto-accept edits                                                                                               | Änderungen automatisch annehmen                                                                                                 |
  | Permissions · Claude Code                                                                                       | Rechte · Claude Code                                                                                                            |
  | Always ask                                                                                                      | Immer fragen                                                                                                                    |
  | ✓                                                                                                               | ✓                                                                                                                               |
  | Plan only                                                                                                       | Nur planen                                                                                                                      |
  | Allow everything                                                                                                | Alles erlauben                                                                                                                  |
  | Enter sends · Shift+Enter for a new line                                                                        | Enter sendet · Shift+Enter für eine neue Zeile                                                                                  |
  | Send                                                                                                            | Senden                                                                                                                          |
  | Context used: 38 %, 76k of 200k tokens. The session restarts at 60 %.                                           | Kontext belegt: 38 %, 76k von 200k Tokens. Die Session startet bei 60 % neu.                                                    |
  | The session restarts at 60 % and hands over to itself.                                                          | Die Session startet bei 60 % neu und übergibt an sich selbst.                                                                   |
  | Context 38 % · 76k / 200k                                                                                       | Kontext 38 % · 76k / 200k                                                                                                       |
  | Navigation                                                                                                      | Navigation                                                                                                                      |
  | pulk                                                                                                            | pulk                                                                                                                            |
  | Collapse navigation (⌘B)                                                                                        | Navigation einklappen (⌘B)                                                                                                      |
  | Search                                                                                                          | Suchen                                                                                                                          |
  | ⌘                                                                                                               | ⌘                                                                                                                               |
  | K                                                                                                               | K                                                                                                                               |
  | Needs you: 4 waiting                                                                                            | Braucht dich: 4 warten                                                                                                          |
  | Needs you, 4 waiting                                                                                            | Braucht dich, 4 warten                                                                                                          |
  | Needs you                                                                                                       | Braucht dich                                                                                                                    |
  | 4                                                                                                               | 4                                                                                                                               |
  | Bots                                                                                                            | Bots                                                                                                                            |
  | Reviewer, needs approval                                                                                        | Reviewer, wartet auf Freigabe                                                                                                   |
  | Reviewer                                                                                                        | Reviewer                                                                                                                        |
  | needs approval                                                                                                  | wartet auf Freigabe                                                                                                             |
  | Builder, working                                                                                                | Builder, arbeitet                                                                                                               |
  | Researcher, has a question                                                                                      | Researcher, hat eine Frage                                                                                                      |
  | Researcher                                                                                                      | Researcher                                                                                                                      |
  | has a question                                                                                                  | hat eine Frage                                                                                                                  |
  | Inbox, ready                                                                                                    | Inbox, bereit                                                                                                                   |
  | Inbox                                                                                                           | Inbox                                                                                                                           |
  | ready                                                                                                           | bereit                                                                                                                          |
  | Deploy, blocked                                                                                                 | Deploy, blockiert                                                                                                               |
  | Deploy                                                                                                          | Deploy                                                                                                                          |
  | blocked                                                                                                         | blockiert                                                                                                                       |
  | New bot                                                                                                         | Neuer Bot                                                                                                                       |
  | +                                                                                                               | +                                                                                                                               |
  | Teams                                                                                                           | Teams                                                                                                                           |
  | Team release                                                                                                    | Team release                                                                                                                    |
  | Re                                                                                                              | Re                                                                                                                              |
  | release                                                                                                         | release                                                                                                                         |
  | Team docs                                                                                                       | Team docs                                                                                                                       |
  | Do                                                                                                              | Do                                                                                                                              |
  | docs                                                                                                            | docs                                                                                                                            |
  | New team                                                                                                        | Neues Team                                                                                                                      |
  | Sam Example, account menu                                                                                       | Sam Example, Kontomenü                                                                                                          |
  | Sam Example                                                                                                     | Sam Example                                                                                                                     |
  | @sam                                                                                                            | @sam                                                                                                                            |

- **Markup:**

  ```html
  <div class="hx-shell-main">
    <header class="hx-shell-head">
      <span class="hx-avatar hx-avatar--pg" data-state="static" aria-hidden="true">
        <!-- penguin -->
      </span>
      <div class="hx-shell-heading">
        <h1 class="hx-shell-title">Builder</h1>
        <span class="hx-state" data-state="working"><span class="hx-mark" data-state="working" aria-hidden="true"></span>working</span>
      </div>
      <button type="button" class="hx-btn hx-btn--ghost hx-btn--icon" aria-label="Open side panel (⌘.)" title="Open side panel (⌘.)" aria-pressed="false">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
          <rect x="2" y="3" width="12" height="10" rx="2"></rect>
          <path d="M10 3v10"></path>
        </svg>
      </button>
    </header>
    <div class="hx-chat-list">
      <div class="hx-chat-col">
        <div class="hx-day" role="separator">Today</div>
        <article class="hx-msg--me" aria-label="You, 09:12">
          <div class="hx-bubble">Add rate limiting to the public API. 60 requests per minute per key, and a clear error when someone is over.</div>
          <time>09:12</time>
        </article>
        <article class="hx-msg">
          <span class="hx-avatar hx-avatar--pg" data-state="static" aria-hidden="true">
            <!-- penguin -->
          </span>
          <div class="hx-msg-body">
            <div class="hx-msg-meta">
              <span>Builder</span>
              <time>09:12</time>
            </div>
            <p>I will add a limiter in front of the public routes and return <code class="hx-code-inline">429</code> with a <code class="hx-code-inline">Retry-After</code> header. Two questions before I start: should the limit be configurable per key, and do internal services count?</p>
          </div>
        </article>
        <article class="hx-msg--me" aria-label="You, 09:14">
          <button type="button" class="hx-quote" title="Go to the original message">
            <b>Builder</b>
            <span>Two questions before I start: should the limit be configurable per key …</span>
          </button>
          <div class="hx-bubble">Configurable per key, default 60. Internal services are exempt.</div>
        </article>
        <article class="hx-msg--me hx-msg--me-cont" aria-label="You, 09:15">
          <div>
            <button type="button" class="hx-thumb" aria-label="Open screenshot support-error.png">
              <svg viewBox="0 0 132 96" preserveAspectRatio="xMidYMid slice" width="132" height="96" aria-hidden="true">
                <rect width="132" height="96" fill="#E7ECF2"></rect>
                <rect x="10" y="10" width="112" height="12" rx="3" fill="#C9D3DE"></rect>
                <rect x="10" y="30" width="70" height="8" rx="2" fill="#AEBBC9"></rect>
                <rect x="10" y="44" width="96" height="8" rx="2" fill="#C9D3DE"></rect>
                <rect x="10" y="58" width="52" height="8" rx="2" fill="#E5604D"></rect>
                <rect x="10" y="72" width="84" height="8" rx="2" fill="#C9D3DE"></rect>
              </svg>
            </button>
            <button type="button" class="hx-attachment">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M4 2h5l3 3v9H4zM9 2v3h3"></path>
              </svg>
              <span>limits-draft.md</span>
              <small>4 KB</small>
            </button>
          </div>
          <div class="hx-bubble">This is the error our support team keeps getting.</div>
          <time>09:15</time>
        </article>
        <article class="hx-msg">
          <span class="hx-avatar hx-avatar--pg" data-state="static" aria-hidden="true">
            <!-- penguin -->
          </span>
          <div class="hx-msg-body">
            <div class="hx-msg-meta">
              <span>Builder</span>
              <time>09:16</time>
            </div>
            <p>Understood. I am working on it; the files are in <code class="hx-code-inline">data/inbox/</code>.</p>
            <ul class="hx-steps" aria-label="Steps">
              <li>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="var(--state-done)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M2.5 6.5l2.3 2.3 4.7-5.3"></path>
                </svg>
                <span>Read 6 files in src/api</span>
              </li>
              <li>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="var(--state-done)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M2.5 6.5l2.3 2.3 4.7-5.3"></path>
                </svg>
                <span>Wrote src/limits.ts</span>
              </li>
              <li>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="var(--state-done)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M2.5 6.5l2.3 2.3 4.7-5.3"></path>
                </svg>
                <span>Ran npm test · 42 passed</span>
              </li>
              <li>
                <span class="hx-mark" data-state="working" aria-hidden="true"></span>
                <span>Editing src/routes/public.ts</span>
              </li>
            </ul>
          </div>
        </article>
      </div>
    </div>
    <div class="hx-chat-foot">
      <div class="hx-chat-foot-col">
        <div class="hx-chat-status" role="status">
          <span class="hx-mark" data-state="working" aria-hidden="true"></span>
          <span class="hx-chat-status-text">Editing src/routes/public.ts</span>
          <span class="hx-badge hx-badge--outline">1 queued</span>
          <button type="button" class="hx-btn hx-btn--outline hx-btn--sm"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><rect width="10" height="10" rx="2" fill="currentColor"></rect></svg>Stop</button>
        </div>
        <div class="hx-composer">
          <div class="hx-composer-row">
            <div>
              <button type="button" class="hx-btn hx-btn--ghost hx-btn--icon" aria-label="Add a file, a photo or a camera picture" aria-haspopup="menu" aria-expanded="false">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
                  <path d="M8 3v10M3 8h10"></path>
                </svg>
              </button>
            </div>
            <textarea class="hx-composer-input" rows="2" aria-label="Message Builder … type / for commands and skills" aria-autocomplete="list" placeholder="Message Builder … type / for commands and skills" value=""></textarea>
          </div>
          <div class="hx-composer-tools">
            <div class="hx-composer-bar">
              <div>
                <button type="button" class="hx-btn hx-btn--ghost hx-btn--sm hx-composer-pick" aria-haspopup="menu" aria-expanded="false" aria-label="Model · Claude Code, current Sonnet">
                  <span>Sonnet</span>
                  <span class="hx-composer-caret" aria-hidden="true">▾</span>
                </button>
              </div>
              <div>
                <button type="button" class="hx-btn hx-btn--ghost hx-btn--sm hx-composer-pick" aria-haspopup="menu" aria-expanded="false" aria-label="Effort, current Medium">
                  <span>Effort medium</span>
                  <span class="hx-composer-caret" aria-hidden="true">▾</span>
                </button>
              </div>
              <div>
                <button type="button" class="hx-btn hx-btn--ghost hx-btn--sm hx-composer-pick" aria-haspopup="menu" aria-expanded="true" aria-label="Permissions · Claude Code, current Auto-accept edits">
                  <span>Auto-accept edits</span>
                  <span class="hx-composer-caret" aria-hidden="true">▾</span>
                </button>
                <div class="hx-popover hx-menu hx-menu--compact" role="menu" aria-label="Permissions · Claude Code">
                  <span class="hx-sidebar-label">Permissions · Claude Code</span>
                  <button type="button" role="menuitemradio" aria-checked="false" class="hx-sidebar-item">
                    <span class="hx-sidebar-item-name">Always ask</span>
                    <span class="hx-menu-check" aria-hidden="true"></span>
                  </button>
                  <button type="button" role="menuitemradio" aria-checked="true" class="hx-sidebar-item">
                    <span class="hx-sidebar-item-name">Auto-accept edits</span>
                    <span class="hx-menu-check" aria-hidden="true">✓</span>
                  </button>
                  <button type="button" role="menuitemradio" aria-checked="false" class="hx-sidebar-item">
                    <span class="hx-sidebar-item-name">Plan only</span>
                    <span class="hx-menu-check" aria-hidden="true"></span>
                  </button>
                  <button type="button" role="menuitemradio" aria-checked="false" class="hx-sidebar-item">
                    <span class="hx-sidebar-item-name">Allow everything</span>
                    <span class="hx-menu-check" aria-hidden="true"></span>
                  </button>
                </div>
              </div>
            </div>
            <button type="button" class="hx-btn hx-btn--sm hx-composer-send" title="Enter sends · Shift+Enter for a new line">Send<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2L7.2 8.8M14 2L9.6 14l-2.4-5.2L2 6.4z"></path></svg></button>
          </div>
        </div>
        <div class="hx-composer-ctx" role="meter" aria-valuemin="0" aria-valuemax="100" aria-valuenow="38" aria-label="Context used: 38 %, 76k of 200k tokens. The session restarts at 60 %." title="The session restarts at 60 % and hands over to itself.">
          <span class="hx-meter" aria-hidden="true">
            <span class="hx-meter-fill"></span>
            <span class="hx-meter-limit"></span>
          </span>
          <span>Context 38 % · 76k / 200k</span>
        </div>
      </div>
    </div>
  </div>
  ```

## Bot chat – needs approval

- **Artifact version:** `1795984361-438f`
- **Issue:** #60
- **What shows:** The bot "Reviewer" (Codex, GPT-5 Codex, effort high, read only) in the state `waiting` ("needs approval"). The history ends with a bot message that holds the approval card (`hx-approval`): a head line with the `waiting` mark and "Approval needed", one sentence, the command in a code block with the prompt `$`, and the actions "Approve" (primary), "Deny" (outline) and, pushed to the right, the ghost button "Always allow git push". The status line says "Paused at git push · waiting for you" with the `waiting` mark. Composer and context meter as in "Bot chat – working".
- **Transitions:**
  - "Approve" → the bot runs the command; the card is replaced by a step in the step list
  - "Deny" → the bot does not run it and continues without it
  - "Always allow git push" → approves and allows the command from now on
  - "Stop" → stops the task

- **Copy:**

  | English                                                                                                     | German                                                                                                                 |
  | ----------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
  | Reviewer                                                                                                    | Reviewer                                                                                                               |
  | needs approval                                                                                              | wartet auf Freigabe                                                                                                    |
  | Open side panel (⌘.)                                                                                        | Seitenleiste öffnen (⌘.)                                                                                               |
  | Today                                                                                                       | Heute                                                                                                                  |
  | You, 10:02                                                                                                  | Du, 10:02                                                                                                              |
  | Review the rate limiting change and fix what you find.                                                      | Prüf die Änderung am Rate Limiting und behebe, was du findest.                                                         |
  | 10:02                                                                                                       | 10:02                                                                                                                  |
  | 10:03                                                                                                       | 10:03                                                                                                                  |
  | Two findings: the limiter counted internal services, and the test for the header was missing. I fixed both. | Zwei Befunde: Der Limiter hat interne Dienste mitgezählt, und der Test für den Header fehlte. Ich habe beides behoben. |
  | Steps                                                                                                       | Schritte                                                                                                               |
  | Read the diff of 4 files                                                                                    | Diff von 4 Dateien gelesen                                                                                             |
  | Fixed src/limits.ts                                                                                         | src/limits.ts behoben                                                                                                  |
  | Added test/limits.header.test.ts                                                                            | test/limits.header.test.ts hinzugefügt                                                                                 |
  | Ran npm test · 44 passed                                                                                    | npm test ausgeführt · 44 bestanden                                                                                     |
  | 10:06                                                                                                       | 10:06                                                                                                                  |
  | I am ready to push. This needs your approval.                                                               | Ich bin bereit zum Pushen. Dafür brauche ich deine Freigabe.                                                           |
  | Approval request                                                                                            | Freigabeanfrage                                                                                                        |
  | Approval needed                                                                                             | Freigabe nötig                                                                                                         |
  | Push the branch with the review fixes to the remote.                                                        | Den Branch mit den Review-Korrekturen zum Remote pushen.                                                               |
  | $                                                                                                           | $                                                                                                                      |
  | git push origin review/rate-limit                                                                           | git push origin review/rate-limit                                                                                      |
  | Approve                                                                                                     | Erlauben                                                                                                               |
  | Deny                                                                                                        | Ablehnen                                                                                                               |
  | Always allow git push                                                                                       | git push immer erlauben                                                                                                |
  | Paused at git push · waiting for you                                                                        | Angehalten bei git push · wartet auf dich                                                                              |
  | Stop                                                                                                        | Stoppen                                                                                                                |
  | Add a file, a photo or a camera picture                                                                     | Datei, Foto oder Kamerabild hinzufügen                                                                                 |
  | Message Reviewer … type / for commands and skills                                                           | Nachricht an Reviewer … / für Befehle und Skills                                                                       |
  | Model · Codex, current GPT-5 Codex                                                                          | Modell · Codex, aktuell GPT-5 Codex                                                                                    |
  | GPT-5 Codex                                                                                                 | GPT-5 Codex                                                                                                            |
  | ▾                                                                                                           | ▾                                                                                                                      |
  | Effort, current High                                                                                        | Effort, aktuell hoch                                                                                                   |
  | Effort high                                                                                                 | Effort hoch                                                                                                            |
  | Permissions · Codex, current Read only                                                                      | Rechte · Codex, aktuell Nur lesen                                                                                      |
  | Read only                                                                                                   | Nur lesen                                                                                                              |
  | Enter sends · Shift+Enter for a new line                                                                    | Enter sendet · Shift+Enter für eine neue Zeile                                                                         |
  | Send                                                                                                        | Senden                                                                                                                 |
  | Context used: 31 %, 124k of 400k tokens. The session restarts at 60 %.                                      | Kontext belegt: 31 %, 124k von 400k Tokens. Die Session startet bei 60 % neu.                                          |
  | The session restarts at 60 % and hands over to itself.                                                      | Die Session startet bei 60 % neu und übergibt an sich selbst.                                                          |
  | Context 31 % · 124k / 400k                                                                                  | Kontext 31 % · 124k / 400k                                                                                             |
  | Navigation                                                                                                  | Navigation                                                                                                             |
  | pulk                                                                                                        | pulk                                                                                                                   |
  | Collapse navigation (⌘B)                                                                                    | Navigation einklappen (⌘B)                                                                                             |
  | Search                                                                                                      | Suchen                                                                                                                 |
  | ⌘                                                                                                           | ⌘                                                                                                                      |
  | K                                                                                                           | K                                                                                                                      |
  | Needs you: 4 waiting                                                                                        | Braucht dich: 4 warten                                                                                                 |
  | Needs you, 4 waiting                                                                                        | Braucht dich, 4 warten                                                                                                 |
  | Needs you                                                                                                   | Braucht dich                                                                                                           |
  | 4                                                                                                           | 4                                                                                                                      |
  | Bots                                                                                                        | Bots                                                                                                                   |
  | Reviewer, needs approval                                                                                    | Reviewer, wartet auf Freigabe                                                                                          |
  | Builder, working                                                                                            | Builder, arbeitet                                                                                                      |
  | Builder                                                                                                     | Builder                                                                                                                |
  | working                                                                                                     | arbeitet                                                                                                               |
  | Researcher, has a question                                                                                  | Researcher, hat eine Frage                                                                                             |
  | Researcher                                                                                                  | Researcher                                                                                                             |
  | has a question                                                                                              | hat eine Frage                                                                                                         |
  | Inbox, ready                                                                                                | Inbox, bereit                                                                                                          |
  | Inbox                                                                                                       | Inbox                                                                                                                  |
  | ready                                                                                                       | bereit                                                                                                                 |
  | Deploy, blocked                                                                                             | Deploy, blockiert                                                                                                      |
  | Deploy                                                                                                      | Deploy                                                                                                                 |
  | blocked                                                                                                     | blockiert                                                                                                              |
  | New bot                                                                                                     | Neuer Bot                                                                                                              |
  | +                                                                                                           | +                                                                                                                      |
  | Teams                                                                                                       | Teams                                                                                                                  |
  | Team release                                                                                                | Team release                                                                                                           |
  | Re                                                                                                          | Re                                                                                                                     |
  | release                                                                                                     | release                                                                                                                |
  | Team docs                                                                                                   | Team docs                                                                                                              |
  | Do                                                                                                          | Do                                                                                                                     |
  | docs                                                                                                        | docs                                                                                                                   |
  | New team                                                                                                    | Neues Team                                                                                                             |
  | Sam Example, account menu                                                                                   | Sam Example, Kontomenü                                                                                                 |
  | Sam Example                                                                                                 | Sam Example                                                                                                            |
  | @sam                                                                                                        | @sam                                                                                                                   |

- **Markup:**

  ```html
  <div class="hx-shell-main">
    <header class="hx-shell-head">
      <span class="hx-avatar hx-avatar--pg" data-state="static" aria-hidden="true">
        <!-- penguin -->
      </span>
      <div class="hx-shell-heading">
        <h1 class="hx-shell-title">Reviewer</h1>
        <span class="hx-state" data-state="waiting"><span class="hx-mark" data-state="waiting" aria-hidden="true"></span>needs approval</span>
      </div>
      <button type="button" class="hx-btn hx-btn--ghost hx-btn--icon" aria-label="Open side panel (⌘.)" title="Open side panel (⌘.)" aria-pressed="false">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
          <rect x="2" y="3" width="12" height="10" rx="2"></rect>
          <path d="M10 3v10"></path>
        </svg>
      </button>
    </header>
    <div class="hx-chat-list">
      <div class="hx-chat-col">
        <div class="hx-day" role="separator">Today</div>
        <article class="hx-msg--me" aria-label="You, 10:02">
          <div class="hx-bubble">Review the rate limiting change and fix what you find.</div>
          <time>10:02</time>
        </article>
        <article class="hx-msg">
          <span class="hx-avatar hx-avatar--pg" data-state="static" aria-hidden="true">
            <!-- penguin -->
          </span>
          <div class="hx-msg-body">
            <div class="hx-msg-meta">
              <span>Reviewer</span>
              <time>10:03</time>
            </div>
            <p>Two findings: the limiter counted internal services, and the test for the header was missing. I fixed both.</p>
            <ul class="hx-steps" aria-label="Steps">
              <li>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="var(--state-done)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M2.5 6.5l2.3 2.3 4.7-5.3"></path>
                </svg>
                <span>Read the diff of 4 files</span>
              </li>
              <li>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="var(--state-done)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M2.5 6.5l2.3 2.3 4.7-5.3"></path>
                </svg>
                <span>Fixed src/limits.ts</span>
              </li>
              <li>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="var(--state-done)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M2.5 6.5l2.3 2.3 4.7-5.3"></path>
                </svg>
                <span>Added test/limits.header.test.ts</span>
              </li>
              <li>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="var(--state-done)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M2.5 6.5l2.3 2.3 4.7-5.3"></path>
                </svg>
                <span>Ran npm test · 44 passed</span>
              </li>
            </ul>
          </div>
        </article>
        <article class="hx-msg">
          <span class="hx-avatar hx-avatar--pg" data-state="static" aria-hidden="true">
            <!-- penguin -->
          </span>
          <div class="hx-msg-body">
            <div class="hx-msg-meta">
              <span>Reviewer</span>
              <time>10:06</time>
            </div>
            <p>I am ready to push. This needs your approval.</p>
            <div class="hx-approval" role="group" aria-label="Approval request">
              <div class="hx-approval-head"><span class="hx-mark" data-state="waiting" aria-hidden="true"></span>Approval needed</div>
              <p class="hx-approval-text">Push the branch with the review fixes to the remote.</p>
              <div class="hx-code">
                <pre><span class="t-prompt">$</span> git push origin review/rate-limit</pre>
              </div>
              <div class="hx-approval-actions">
                <button type="button" class="hx-btn">Approve</button>
                <button type="button" class="hx-btn hx-btn--outline">Deny</button>
                <button type="button" class="hx-btn hx-btn--ghost hx-approval-always">Always allow git push</button>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
    <div class="hx-chat-foot">
      <div class="hx-chat-foot-col">
        <div class="hx-chat-status" role="status">
          <span class="hx-mark" data-state="waiting" aria-hidden="true"></span>
          <span class="hx-chat-status-text">Paused at git push · waiting for you</span>
          <button type="button" class="hx-btn hx-btn--outline hx-btn--sm"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><rect width="10" height="10" rx="2" fill="currentColor"></rect></svg>Stop</button>
        </div>
        <div class="hx-composer">
          <div class="hx-composer-row">
            <div>
              <button type="button" class="hx-btn hx-btn--ghost hx-btn--icon" aria-label="Add a file, a photo or a camera picture" aria-haspopup="menu" aria-expanded="false">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
                  <path d="M8 3v10M3 8h10"></path>
                </svg>
              </button>
            </div>
            <textarea class="hx-composer-input" rows="2" aria-label="Message Reviewer … type / for commands and skills" aria-autocomplete="list" placeholder="Message Reviewer … type / for commands and skills" value=""></textarea>
          </div>
          <div class="hx-composer-tools">
            <div class="hx-composer-bar">
              <div>
                <button type="button" class="hx-btn hx-btn--ghost hx-btn--sm hx-composer-pick" aria-haspopup="menu" aria-expanded="false" aria-label="Model · Codex, current GPT-5 Codex">
                  <span>GPT-5 Codex</span>
                  <span class="hx-composer-caret" aria-hidden="true">▾</span>
                </button>
              </div>
              <div>
                <button type="button" class="hx-btn hx-btn--ghost hx-btn--sm hx-composer-pick" aria-haspopup="menu" aria-expanded="false" aria-label="Effort, current High">
                  <span>Effort high</span>
                  <span class="hx-composer-caret" aria-hidden="true">▾</span>
                </button>
              </div>
              <div>
                <button type="button" class="hx-btn hx-btn--ghost hx-btn--sm hx-composer-pick" aria-haspopup="menu" aria-expanded="false" aria-label="Permissions · Codex, current Read only">
                  <span>Read only</span>
                  <span class="hx-composer-caret" aria-hidden="true">▾</span>
                </button>
              </div>
            </div>
            <button type="button" class="hx-btn hx-btn--sm hx-composer-send" title="Enter sends · Shift+Enter for a new line">Send<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2L7.2 8.8M14 2L9.6 14l-2.4-5.2L2 6.4z"></path></svg></button>
          </div>
        </div>
        <div class="hx-composer-ctx" role="meter" aria-valuemin="0" aria-valuemax="100" aria-valuenow="31" aria-label="Context used: 31 %, 124k of 400k tokens. The session restarts at 60 %." title="The session restarts at 60 % and hands over to itself.">
          <span class="hx-meter" aria-hidden="true">
            <span class="hx-meter-fill"></span>
            <span class="hx-meter-limit"></span>
          </span>
          <span>Context 31 % · 124k / 400k</span>
        </div>
      </div>
    </div>
  </div>
  ```

## Bot chat – reply with attachments

- **Artifact version:** `1795984361-438f`
- **Issue:** #60
- **What shows:** As "Bot chat – working", while you write a reply. Inside the composer, above the text field: a reply line (a reply icon, "Reply to Builder" in bold and one line of the quoted message, a small ghost close button on the right) and a row with two attachment chips (name, size, a remove icon). The text field holds "Here are two more files for this.".
- **Transitions:**
  - Close button of the reply line → removes the quote
  - Attachment chip → removes that attachment
  - "Send" or `Enter` → sends text, quote and attachments

- **Copy:**

  | English                                                                                                         | German                                                                                                                          |
  | --------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
  | Builder                                                                                                         | Builder                                                                                                                         |
  | working                                                                                                         | arbeitet                                                                                                                        |
  | Open side panel (⌘.)                                                                                            | Seitenleiste öffnen (⌘.)                                                                                                        |
  | Today                                                                                                           | Heute                                                                                                                           |
  | You, 09:12                                                                                                      | Du, 09:12                                                                                                                       |
  | Add rate limiting to the public API. 60 requests per minute per key, and a clear error when someone is over.    | Bau Rate Limiting in die öffentliche API ein. 60 Anfragen pro Minute und Key, und ein klarer Fehler, wenn jemand darüber liegt. |
  | 09:12                                                                                                           | 09:12                                                                                                                           |
  | I will add a limiter in front of the public routes and return                                                   | Ich setze einen Limiter vor die öffentlichen Routen und gebe                                                                    |
  | 429                                                                                                             | 429                                                                                                                             |
  | with a                                                                                                          | mit einem                                                                                                                       |
  | Retry-After                                                                                                     | Retry-After                                                                                                                     |
  | header. Two questions before I start: should the limit be configurable per key, and do internal services count? | Header zurück. Zwei Fragen, bevor ich anfange: Soll das Limit pro Key einstellbar sein, und zählen interne Dienste mit?         |
  | You, 09:14                                                                                                      | Du, 09:14                                                                                                                       |
  | Go to the original message                                                                                      | Zur ursprünglichen Nachricht                                                                                                    |
  | Two questions before I start: should the limit be configurable per key …                                        | Zwei Fragen, bevor ich anfange: Soll das Limit pro Key einstellbar sein …                                                       |
  | Configurable per key, default 60. Internal services are exempt.                                                 | Pro Key einstellbar, Standard 60. Interne Dienste sind ausgenommen.                                                             |
  | You, 09:15                                                                                                      | Du, 09:15                                                                                                                       |
  | Open screenshot support-error.png                                                                               | Screenshot support-error.png öffnen                                                                                             |
  | limits-draft.md                                                                                                 | limits-draft.md                                                                                                                 |
  | 4 KB                                                                                                            | 4 KB                                                                                                                            |
  | This is the error our support team keeps getting.                                                               | Das ist der Fehler, den unser Support-Team ständig bekommt.                                                                     |
  | 09:15                                                                                                           | 09:15                                                                                                                           |
  | 09:16                                                                                                           | 09:16                                                                                                                           |
  | Understood. I am working on it; the files are in                                                                | Verstanden. Ich arbeite daran; die Dateien liegen in                                                                            |
  | data/inbox/                                                                                                     | data/inbox/                                                                                                                     |
  | .                                                                                                               | .                                                                                                                               |
  | Steps                                                                                                           | Schritte                                                                                                                        |
  | Read 6 files in src/api                                                                                         | 6 Dateien in src/api gelesen                                                                                                    |
  | Wrote src/limits.ts                                                                                             | src/limits.ts geschrieben                                                                                                       |
  | Ran npm test · 42 passed                                                                                        | npm test ausgeführt · 42 bestanden                                                                                              |
  | Editing src/routes/public.ts                                                                                    | Bearbeitet src/routes/public.ts                                                                                                 |
  | 1 queued                                                                                                        | 1 in der Warteschlange                                                                                                          |
  | Stop                                                                                                            | Stoppen                                                                                                                         |
  | Reply to Builder                                                                                                | Antwort an Builder                                                                                                              |
  | Understood. I am working on it; the files are in data/inbox/.                                                   | Verstanden. Ich arbeite daran; die Dateien liegen in data/inbox/.                                                               |
  | Cancel reply                                                                                                    | Antwort abbrechen                                                                                                               |
  | Remove screenshot.png                                                                                           | screenshot.png entfernen                                                                                                        |
  | screenshot.png                                                                                                  | screenshot.png                                                                                                                  |
  | 212 KB                                                                                                          | 212 KB                                                                                                                          |
  | Remove notes.md                                                                                                 | notes.md entfernen                                                                                                              |
  | notes.md                                                                                                        | notes.md                                                                                                                        |
  | 2 KB                                                                                                            | 2 KB                                                                                                                            |
  | Add a file, a photo or a camera picture                                                                         | Datei, Foto oder Kamerabild hinzufügen                                                                                          |
  | Message Builder … type / for commands and skills                                                                | Nachricht an Builder … / für Befehle und Skills                                                                                 |
  | Model · Claude Code, current Sonnet                                                                             | Modell · Claude Code, aktuell Sonnet                                                                                            |
  | Sonnet                                                                                                          | Sonnet                                                                                                                          |
  | ▾                                                                                                               | ▾                                                                                                                               |
  | Effort, current Medium                                                                                          | Effort, aktuell mittel                                                                                                          |
  | Effort medium                                                                                                   | Effort mittel                                                                                                                   |
  | Permissions · Claude Code, current Auto-accept edits                                                            | Rechte · Claude Code, aktuell Änderungen automatisch annehmen                                                                   |
  | Auto-accept edits                                                                                               | Änderungen automatisch annehmen                                                                                                 |
  | Enter sends · Shift+Enter for a new line                                                                        | Enter sendet · Shift+Enter für eine neue Zeile                                                                                  |
  | Send                                                                                                            | Senden                                                                                                                          |
  | Context used: 38 %, 76k of 200k tokens. The session restarts at 60 %.                                           | Kontext belegt: 38 %, 76k von 200k Tokens. Die Session startet bei 60 % neu.                                                    |
  | The session restarts at 60 % and hands over to itself.                                                          | Die Session startet bei 60 % neu und übergibt an sich selbst.                                                                   |
  | Context 38 % · 76k / 200k                                                                                       | Kontext 38 % · 76k / 200k                                                                                                       |
  | Here are two more files for this.                                                                               | Hier sind noch zwei Dateien dazu.                                                                                               |
  | Navigation                                                                                                      | Navigation                                                                                                                      |
  | pulk                                                                                                            | pulk                                                                                                                            |
  | Collapse navigation (⌘B)                                                                                        | Navigation einklappen (⌘B)                                                                                                      |
  | Search                                                                                                          | Suchen                                                                                                                          |
  | ⌘                                                                                                               | ⌘                                                                                                                               |
  | K                                                                                                               | K                                                                                                                               |
  | Needs you: 4 waiting                                                                                            | Braucht dich: 4 warten                                                                                                          |
  | Needs you, 4 waiting                                                                                            | Braucht dich, 4 warten                                                                                                          |
  | Needs you                                                                                                       | Braucht dich                                                                                                                    |
  | 4                                                                                                               | 4                                                                                                                               |
  | Bots                                                                                                            | Bots                                                                                                                            |
  | Reviewer, needs approval                                                                                        | Reviewer, wartet auf Freigabe                                                                                                   |
  | Reviewer                                                                                                        | Reviewer                                                                                                                        |
  | needs approval                                                                                                  | wartet auf Freigabe                                                                                                             |
  | Builder, working                                                                                                | Builder, arbeitet                                                                                                               |
  | Researcher, has a question                                                                                      | Researcher, hat eine Frage                                                                                                      |
  | Researcher                                                                                                      | Researcher                                                                                                                      |
  | has a question                                                                                                  | hat eine Frage                                                                                                                  |
  | Inbox, ready                                                                                                    | Inbox, bereit                                                                                                                   |
  | Inbox                                                                                                           | Inbox                                                                                                                           |
  | ready                                                                                                           | bereit                                                                                                                          |
  | Deploy, blocked                                                                                                 | Deploy, blockiert                                                                                                               |
  | Deploy                                                                                                          | Deploy                                                                                                                          |
  | blocked                                                                                                         | blockiert                                                                                                                       |
  | New bot                                                                                                         | Neuer Bot                                                                                                                       |
  | +                                                                                                               | +                                                                                                                               |
  | Teams                                                                                                           | Teams                                                                                                                           |
  | Team release                                                                                                    | Team release                                                                                                                    |
  | Re                                                                                                              | Re                                                                                                                              |
  | release                                                                                                         | release                                                                                                                         |
  | Team docs                                                                                                       | Team docs                                                                                                                       |
  | Do                                                                                                              | Do                                                                                                                              |
  | docs                                                                                                            | docs                                                                                                                            |
  | New team                                                                                                        | Neues Team                                                                                                                      |
  | Sam Example, account menu                                                                                       | Sam Example, Kontomenü                                                                                                          |
  | Sam Example                                                                                                     | Sam Example                                                                                                                     |
  | @sam                                                                                                            | @sam                                                                                                                            |

- **Markup:**

  ```html
  <div class="hx-shell-main">
    <header class="hx-shell-head">
      <span class="hx-avatar hx-avatar--pg" data-state="static" aria-hidden="true">
        <!-- penguin -->
      </span>
      <div class="hx-shell-heading">
        <h1 class="hx-shell-title">Builder</h1>
        <span class="hx-state" data-state="working"><span class="hx-mark" data-state="working" aria-hidden="true"></span>working</span>
      </div>
      <button type="button" class="hx-btn hx-btn--ghost hx-btn--icon" aria-label="Open side panel (⌘.)" title="Open side panel (⌘.)" aria-pressed="false">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
          <rect x="2" y="3" width="12" height="10" rx="2"></rect>
          <path d="M10 3v10"></path>
        </svg>
      </button>
    </header>
    <div class="hx-chat-list">
      <div class="hx-chat-col">
        <div class="hx-day" role="separator">Today</div>
        <article class="hx-msg--me" aria-label="You, 09:12">
          <div class="hx-bubble">Add rate limiting to the public API. 60 requests per minute per key, and a clear error when someone is over.</div>
          <time>09:12</time>
        </article>
        <article class="hx-msg">
          <span class="hx-avatar hx-avatar--pg" data-state="static" aria-hidden="true">
            <!-- penguin -->
          </span>
          <div class="hx-msg-body">
            <div class="hx-msg-meta">
              <span>Builder</span>
              <time>09:12</time>
            </div>
            <p>I will add a limiter in front of the public routes and return <code class="hx-code-inline">429</code> with a <code class="hx-code-inline">Retry-After</code> header. Two questions before I start: should the limit be configurable per key, and do internal services count?</p>
          </div>
        </article>
        <article class="hx-msg--me" aria-label="You, 09:14">
          <button type="button" class="hx-quote" title="Go to the original message">
            <b>Builder</b>
            <span>Two questions before I start: should the limit be configurable per key …</span>
          </button>
          <div class="hx-bubble">Configurable per key, default 60. Internal services are exempt.</div>
        </article>
        <article class="hx-msg--me hx-msg--me-cont" aria-label="You, 09:15">
          <div>
            <button type="button" class="hx-thumb" aria-label="Open screenshot support-error.png">
              <svg viewBox="0 0 132 96" preserveAspectRatio="xMidYMid slice" width="132" height="96" aria-hidden="true">
                <rect width="132" height="96" fill="#E7ECF2"></rect>
                <rect x="10" y="10" width="112" height="12" rx="3" fill="#C9D3DE"></rect>
                <rect x="10" y="30" width="70" height="8" rx="2" fill="#AEBBC9"></rect>
                <rect x="10" y="44" width="96" height="8" rx="2" fill="#C9D3DE"></rect>
                <rect x="10" y="58" width="52" height="8" rx="2" fill="#E5604D"></rect>
                <rect x="10" y="72" width="84" height="8" rx="2" fill="#C9D3DE"></rect>
              </svg>
            </button>
            <button type="button" class="hx-attachment">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M4 2h5l3 3v9H4zM9 2v3h3"></path>
              </svg>
              <span>limits-draft.md</span>
              <small>4 KB</small>
            </button>
          </div>
          <div class="hx-bubble">This is the error our support team keeps getting.</div>
          <time>09:15</time>
        </article>
        <article class="hx-msg">
          <span class="hx-avatar hx-avatar--pg" data-state="static" aria-hidden="true">
            <!-- penguin -->
          </span>
          <div class="hx-msg-body">
            <div class="hx-msg-meta">
              <span>Builder</span>
              <time>09:16</time>
            </div>
            <p>Understood. I am working on it; the files are in <code class="hx-code-inline">data/inbox/</code>.</p>
            <ul class="hx-steps" aria-label="Steps">
              <li>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="var(--state-done)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M2.5 6.5l2.3 2.3 4.7-5.3"></path>
                </svg>
                <span>Read 6 files in src/api</span>
              </li>
              <li>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="var(--state-done)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M2.5 6.5l2.3 2.3 4.7-5.3"></path>
                </svg>
                <span>Wrote src/limits.ts</span>
              </li>
              <li>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="var(--state-done)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M2.5 6.5l2.3 2.3 4.7-5.3"></path>
                </svg>
                <span>Ran npm test · 42 passed</span>
              </li>
              <li>
                <span class="hx-mark" data-state="working" aria-hidden="true"></span>
                <span>Editing src/routes/public.ts</span>
              </li>
            </ul>
          </div>
        </article>
      </div>
    </div>
    <div class="hx-chat-foot">
      <div class="hx-chat-foot-col">
        <div class="hx-chat-status" role="status">
          <span class="hx-mark" data-state="working" aria-hidden="true"></span>
          <span class="hx-chat-status-text">Editing src/routes/public.ts</span>
          <span class="hx-badge hx-badge--outline">1 queued</span>
          <button type="button" class="hx-btn hx-btn--outline hx-btn--sm"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><rect width="10" height="10" rx="2" fill="currentColor"></rect></svg>Stop</button>
        </div>
        <div class="hx-composer">
          <div>
            <span class="hx-icon">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M6.5 4L3 7.5 6.5 11M3 7.5h6a4 4 0 0 1 4 4V12"></path>
              </svg>
            </span>
            <span><b>Reply to Builder</b> Understood. I am working on it; the files are in data/inbox/.</span>
            <button type="button" class="hx-btn hx-btn--ghost hx-btn--icon hx-btn--sm" aria-label="Cancel reply">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
                <path d="M3 3l8 8M11 3l-8 8"></path>
              </svg>
            </button>
          </div>
          <div>
            <button type="button" class="hx-attachment" aria-label="Remove screenshot.png">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect x="2" y="3" width="12" height="10" rx="2"></rect>
                <circle cx="6" cy="7" r="1.2"></circle>
                <path d="M3 12l3.5-3 2.5 2 2-1.5 2 2"></path>
              </svg>
              <span>screenshot.png</span>
              <small>212 KB</small>
              <span class="hx-icon" aria-hidden="true">
                <svg width="10" height="10" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
                  <path d="M3 3l8 8M11 3l-8 8"></path>
                </svg>
              </span>
            </button>
            <button type="button" class="hx-attachment" aria-label="Remove notes.md">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M4 2h5l3 3v9H4zM9 2v3h3"></path>
              </svg>
              <span>notes.md</span>
              <small>2 KB</small>
              <span class="hx-icon" aria-hidden="true">
                <svg width="10" height="10" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
                  <path d="M3 3l8 8M11 3l-8 8"></path>
                </svg>
              </span>
            </button>
          </div>
          <div class="hx-composer-row">
            <div>
              <button type="button" class="hx-btn hx-btn--ghost hx-btn--icon" aria-label="Add a file, a photo or a camera picture" aria-haspopup="menu" aria-expanded="false">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
                  <path d="M8 3v10M3 8h10"></path>
                </svg>
              </button>
            </div>
            <textarea class="hx-composer-input" rows="2" aria-label="Message Builder … type / for commands and skills" aria-autocomplete="list" placeholder="Message Builder … type / for commands and skills" value="Here are two more files for this."></textarea>
          </div>
          <div class="hx-composer-tools">
            <div class="hx-composer-bar">
              <div>
                <button type="button" class="hx-btn hx-btn--ghost hx-btn--sm hx-composer-pick" aria-haspopup="menu" aria-expanded="false" aria-label="Model · Claude Code, current Sonnet">
                  <span>Sonnet</span>
                  <span class="hx-composer-caret" aria-hidden="true">▾</span>
                </button>
              </div>
              <div>
                <button type="button" class="hx-btn hx-btn--ghost hx-btn--sm hx-composer-pick" aria-haspopup="menu" aria-expanded="false" aria-label="Effort, current Medium">
                  <span>Effort medium</span>
                  <span class="hx-composer-caret" aria-hidden="true">▾</span>
                </button>
              </div>
              <div>
                <button type="button" class="hx-btn hx-btn--ghost hx-btn--sm hx-composer-pick" aria-haspopup="menu" aria-expanded="false" aria-label="Permissions · Claude Code, current Auto-accept edits">
                  <span>Auto-accept edits</span>
                  <span class="hx-composer-caret" aria-hidden="true">▾</span>
                </button>
              </div>
            </div>
            <button type="button" class="hx-btn hx-btn--sm hx-composer-send" title="Enter sends · Shift+Enter for a new line">Send<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2L7.2 8.8M14 2L9.6 14l-2.4-5.2L2 6.4z"></path></svg></button>
          </div>
        </div>
        <div class="hx-composer-ctx" role="meter" aria-valuemin="0" aria-valuemax="100" aria-valuenow="38" aria-label="Context used: 38 %, 76k of 200k tokens. The session restarts at 60 %." title="The session restarts at 60 % and hands over to itself.">
          <span class="hx-meter" aria-hidden="true">
            <span class="hx-meter-fill"></span>
            <span class="hx-meter-limit"></span>
          </span>
          <span>Context 38 % · 76k / 200k</span>
        </div>
      </div>
    </div>
  </div>
  ```

## Bot chat – details open

- **Artifact version:** `1795984361-438f`
- **Issue:** #60
- **What shows:** As "Bot chat – working", with the side panel open on the right (from 320px, here 360px, with a grip on its left edge to drag the width). The head button is pressed and reads "Close side panel (⌘.)". The panel has its own head "Bot details" with a close button, then the large avatar with name and handle, and the sections "Now" (state, step, queue), "Runs on" (machine, harness, model, permissions, workspace in mono), "Context" (a progress bar and a hint) and "Extensions" (MCP servers, skills, plugins), each as key-value rows with the values right-aligned. At the bottom an outline button "Bot settings".
- **Transitions:**
  - Close button, the head button or `⌘.` → "Bot chat – working"
  - Grip (drag, or arrow keys) → changes the panel width (320–560px)
  - "Bot settings" → the bot settings (area `bots`)

- **Copy:**

  | English                                                                                                         | German                                                                                                                          |
  | --------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
  | Builder                                                                                                         | Builder                                                                                                                         |
  | working                                                                                                         | arbeitet                                                                                                                        |
  | Close side panel (⌘.)                                                                                           | Seitenleiste schließen (⌘.)                                                                                                     |
  | Today                                                                                                           | Heute                                                                                                                           |
  | You, 09:12                                                                                                      | Du, 09:12                                                                                                                       |
  | Add rate limiting to the public API. 60 requests per minute per key, and a clear error when someone is over.    | Bau Rate Limiting in die öffentliche API ein. 60 Anfragen pro Minute und Key, und ein klarer Fehler, wenn jemand darüber liegt. |
  | 09:12                                                                                                           | 09:12                                                                                                                           |
  | I will add a limiter in front of the public routes and return                                                   | Ich setze einen Limiter vor die öffentlichen Routen und gebe                                                                    |
  | 429                                                                                                             | 429                                                                                                                             |
  | with a                                                                                                          | mit einem                                                                                                                       |
  | Retry-After                                                                                                     | Retry-After                                                                                                                     |
  | header. Two questions before I start: should the limit be configurable per key, and do internal services count? | Header zurück. Zwei Fragen, bevor ich anfange: Soll das Limit pro Key einstellbar sein, und zählen interne Dienste mit?         |
  | You, 09:14                                                                                                      | Du, 09:14                                                                                                                       |
  | Go to the original message                                                                                      | Zur ursprünglichen Nachricht                                                                                                    |
  | Two questions before I start: should the limit be configurable per key …                                        | Zwei Fragen, bevor ich anfange: Soll das Limit pro Key einstellbar sein …                                                       |
  | Configurable per key, default 60. Internal services are exempt.                                                 | Pro Key einstellbar, Standard 60. Interne Dienste sind ausgenommen.                                                             |
  | You, 09:15                                                                                                      | Du, 09:15                                                                                                                       |
  | Open screenshot support-error.png                                                                               | Screenshot support-error.png öffnen                                                                                             |
  | limits-draft.md                                                                                                 | limits-draft.md                                                                                                                 |
  | 4 KB                                                                                                            | 4 KB                                                                                                                            |
  | This is the error our support team keeps getting.                                                               | Das ist der Fehler, den unser Support-Team ständig bekommt.                                                                     |
  | 09:15                                                                                                           | 09:15                                                                                                                           |
  | 09:16                                                                                                           | 09:16                                                                                                                           |
  | Understood. I am working on it; the files are in                                                                | Verstanden. Ich arbeite daran; die Dateien liegen in                                                                            |
  | data/inbox/                                                                                                     | data/inbox/                                                                                                                     |
  | .                                                                                                               | .                                                                                                                               |
  | Steps                                                                                                           | Schritte                                                                                                                        |
  | Read 6 files in src/api                                                                                         | 6 Dateien in src/api gelesen                                                                                                    |
  | Wrote src/limits.ts                                                                                             | src/limits.ts geschrieben                                                                                                       |
  | Ran npm test · 42 passed                                                                                        | npm test ausgeführt · 42 bestanden                                                                                              |
  | Editing src/routes/public.ts                                                                                    | Bearbeitet src/routes/public.ts                                                                                                 |
  | 1 queued                                                                                                        | 1 in der Warteschlange                                                                                                          |
  | Stop                                                                                                            | Stoppen                                                                                                                         |
  | Add a file, a photo or a camera picture                                                                         | Datei, Foto oder Kamerabild hinzufügen                                                                                          |
  | Message Builder … type / for commands and skills                                                                | Nachricht an Builder … / für Befehle und Skills                                                                                 |
  | Model · Claude Code, current Sonnet                                                                             | Modell · Claude Code, aktuell Sonnet                                                                                            |
  | Sonnet                                                                                                          | Sonnet                                                                                                                          |
  | ▾                                                                                                               | ▾                                                                                                                               |
  | Effort, current Medium                                                                                          | Effort, aktuell mittel                                                                                                          |
  | Effort medium                                                                                                   | Effort mittel                                                                                                                   |
  | Permissions · Claude Code, current Auto-accept edits                                                            | Rechte · Claude Code, aktuell Änderungen automatisch annehmen                                                                   |
  | Auto-accept edits                                                                                               | Änderungen automatisch annehmen                                                                                                 |
  | Enter sends · Shift+Enter for a new line                                                                        | Enter sendet · Shift+Enter für eine neue Zeile                                                                                  |
  | Send                                                                                                            | Senden                                                                                                                          |
  | Context used: 38 %, 76k of 200k tokens. The session restarts at 60 %.                                           | Kontext belegt: 38 %, 76k von 200k Tokens. Die Session startet bei 60 % neu.                                                    |
  | The session restarts at 60 % and hands over to itself.                                                          | Die Session startet bei 60 % neu und übergibt an sich selbst.                                                                   |
  | Context 38 % · 76k / 200k                                                                                       | Kontext 38 % · 76k / 200k                                                                                                       |
  | Side panel                                                                                                      | Seitenleiste                                                                                                                    |
  | Resize side panel                                                                                               | Seitenleiste in der Breite ändern                                                                                               |
  | Bot details                                                                                                     | Bot-Details                                                                                                                     |
  | Close side panel                                                                                                | Seitenleiste schließen                                                                                                          |
  | @builder                                                                                                        | @builder                                                                                                                        |
  | Now                                                                                                             | Jetzt                                                                                                                           |
  | State                                                                                                           | Zustand                                                                                                                         |
  | Step                                                                                                            | Schritt                                                                                                                         |
  | Queued                                                                                                          | Warteschlange                                                                                                                   |
  | 1 message                                                                                                       | 1 Nachricht                                                                                                                     |
  | Runs on                                                                                                         | Läuft auf                                                                                                                       |
  | Machine                                                                                                         | Maschine                                                                                                                        |
  | studio-mac · online                                                                                             | studio-mac · online                                                                                                             |
  | Harness                                                                                                         | Harness                                                                                                                         |
  | Claude Code                                                                                                     | Claude Code                                                                                                                     |
  | Model                                                                                                           | Modell                                                                                                                          |
  | Sonnet · effort medium                                                                                          | Sonnet · Effort mittel                                                                                                          |
  | Permissions                                                                                                     | Rechte                                                                                                                          |
  | Workspace                                                                                                       | Workspace                                                                                                                       |
  | ~/bots/builder                                                                                                  | ~/bots/builder                                                                                                                  |
  | Context                                                                                                         | Kontext                                                                                                                         |
  | Context used                                                                                                    | Kontext belegt                                                                                                                  |
  | 38 % used · 76k of 200k tokens. The session restarts at 60 % and hands over to itself.                          | 38 % belegt · 76k von 200k Tokens. Die Session startet bei 60 % neu und übergibt an sich selbst.                                |
  | Extensions                                                                                                      | Erweiterungen                                                                                                                   |
  | MCP servers                                                                                                     | MCP-Server                                                                                                                      |
  | bus, memory, github                                                                                             | bus, memory, github                                                                                                             |
  | Skills                                                                                                          | Skills                                                                                                                          |
  | 2 on                                                                                                            | 2 an                                                                                                                            |
  | Plugins                                                                                                         | Plugins                                                                                                                         |
  | none                                                                                                            | keine                                                                                                                           |
  | Bot settings                                                                                                    | Bot-Einstellungen                                                                                                               |
  | Navigation                                                                                                      | Navigation                                                                                                                      |
  | pulk                                                                                                            | pulk                                                                                                                            |
  | Collapse navigation (⌘B)                                                                                        | Navigation einklappen (⌘B)                                                                                                      |
  | Search                                                                                                          | Suchen                                                                                                                          |
  | ⌘                                                                                                               | ⌘                                                                                                                               |
  | K                                                                                                               | K                                                                                                                               |
  | Needs you: 4 waiting                                                                                            | Braucht dich: 4 warten                                                                                                          |
  | Needs you, 4 waiting                                                                                            | Braucht dich, 4 warten                                                                                                          |
  | Needs you                                                                                                       | Braucht dich                                                                                                                    |
  | 4                                                                                                               | 4                                                                                                                               |
  | Bots                                                                                                            | Bots                                                                                                                            |
  | Reviewer, needs approval                                                                                        | Reviewer, wartet auf Freigabe                                                                                                   |
  | Reviewer                                                                                                        | Reviewer                                                                                                                        |
  | needs approval                                                                                                  | wartet auf Freigabe                                                                                                             |
  | Builder, working                                                                                                | Builder, arbeitet                                                                                                               |
  | Researcher, has a question                                                                                      | Researcher, hat eine Frage                                                                                                      |
  | Researcher                                                                                                      | Researcher                                                                                                                      |
  | has a question                                                                                                  | hat eine Frage                                                                                                                  |
  | Inbox, ready                                                                                                    | Inbox, bereit                                                                                                                   |
  | Inbox                                                                                                           | Inbox                                                                                                                           |
  | ready                                                                                                           | bereit                                                                                                                          |
  | Deploy, blocked                                                                                                 | Deploy, blockiert                                                                                                               |
  | Deploy                                                                                                          | Deploy                                                                                                                          |
  | blocked                                                                                                         | blockiert                                                                                                                       |
  | New bot                                                                                                         | Neuer Bot                                                                                                                       |
  | +                                                                                                               | +                                                                                                                               |
  | Teams                                                                                                           | Teams                                                                                                                           |
  | Team release                                                                                                    | Team release                                                                                                                    |
  | Re                                                                                                              | Re                                                                                                                              |
  | release                                                                                                         | release                                                                                                                         |
  | Team docs                                                                                                       | Team docs                                                                                                                       |
  | Do                                                                                                              | Do                                                                                                                              |
  | docs                                                                                                            | docs                                                                                                                            |
  | New team                                                                                                        | Neues Team                                                                                                                      |
  | Sam Example, account menu                                                                                       | Sam Example, Kontomenü                                                                                                          |
  | Sam Example                                                                                                     | Sam Example                                                                                                                     |
  | @sam                                                                                                            | @sam                                                                                                                            |

- **Markup:**

  ```html
  <div class="hx-shell-main">
    <header class="hx-shell-head">
      <span class="hx-avatar hx-avatar--pg" data-state="static" aria-hidden="true">
        <!-- penguin -->
      </span>
      <div class="hx-shell-heading">
        <h1 class="hx-shell-title">Builder</h1>
        <span class="hx-state" data-state="working"><span class="hx-mark" data-state="working" aria-hidden="true"></span>working</span>
      </div>
      <button type="button" class="hx-btn hx-btn--ghost hx-btn--icon" aria-label="Close side panel (⌘.)" title="Close side panel (⌘.)" aria-pressed="true">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
          <rect x="2" y="3" width="12" height="10" rx="2"></rect>
          <path d="M10 3v10"></path>
        </svg>
      </button>
    </header>
    <div class="hx-chat-list">
      <div class="hx-chat-col">
        <div class="hx-day" role="separator">Today</div>
        <article class="hx-msg--me" aria-label="You, 09:12">
          <div class="hx-bubble">Add rate limiting to the public API. 60 requests per minute per key, and a clear error when someone is over.</div>
          <time>09:12</time>
        </article>
        <article class="hx-msg">
          <span class="hx-avatar hx-avatar--pg" data-state="static" aria-hidden="true">
            <!-- penguin -->
          </span>
          <div class="hx-msg-body">
            <div class="hx-msg-meta">
              <span>Builder</span>
              <time>09:12</time>
            </div>
            <p>I will add a limiter in front of the public routes and return <code class="hx-code-inline">429</code> with a <code class="hx-code-inline">Retry-After</code> header. Two questions before I start: should the limit be configurable per key, and do internal services count?</p>
          </div>
        </article>
        <article class="hx-msg--me" aria-label="You, 09:14">
          <button type="button" class="hx-quote" title="Go to the original message">
            <b>Builder</b>
            <span>Two questions before I start: should the limit be configurable per key …</span>
          </button>
          <div class="hx-bubble">Configurable per key, default 60. Internal services are exempt.</div>
        </article>
        <article class="hx-msg--me hx-msg--me-cont" aria-label="You, 09:15">
          <div>
            <button type="button" class="hx-thumb" aria-label="Open screenshot support-error.png">
              <svg viewBox="0 0 132 96" preserveAspectRatio="xMidYMid slice" width="132" height="96" aria-hidden="true">
                <rect width="132" height="96" fill="#E7ECF2"></rect>
                <rect x="10" y="10" width="112" height="12" rx="3" fill="#C9D3DE"></rect>
                <rect x="10" y="30" width="70" height="8" rx="2" fill="#AEBBC9"></rect>
                <rect x="10" y="44" width="96" height="8" rx="2" fill="#C9D3DE"></rect>
                <rect x="10" y="58" width="52" height="8" rx="2" fill="#E5604D"></rect>
                <rect x="10" y="72" width="84" height="8" rx="2" fill="#C9D3DE"></rect>
              </svg>
            </button>
            <button type="button" class="hx-attachment">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M4 2h5l3 3v9H4zM9 2v3h3"></path>
              </svg>
              <span>limits-draft.md</span>
              <small>4 KB</small>
            </button>
          </div>
          <div class="hx-bubble">This is the error our support team keeps getting.</div>
          <time>09:15</time>
        </article>
        <article class="hx-msg">
          <span class="hx-avatar hx-avatar--pg" data-state="static" aria-hidden="true">
            <!-- penguin -->
          </span>
          <div class="hx-msg-body">
            <div class="hx-msg-meta">
              <span>Builder</span>
              <time>09:16</time>
            </div>
            <p>Understood. I am working on it; the files are in <code class="hx-code-inline">data/inbox/</code>.</p>
            <ul class="hx-steps" aria-label="Steps">
              <li>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="var(--state-done)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M2.5 6.5l2.3 2.3 4.7-5.3"></path>
                </svg>
                <span>Read 6 files in src/api</span>
              </li>
              <li>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="var(--state-done)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M2.5 6.5l2.3 2.3 4.7-5.3"></path>
                </svg>
                <span>Wrote src/limits.ts</span>
              </li>
              <li>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="var(--state-done)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M2.5 6.5l2.3 2.3 4.7-5.3"></path>
                </svg>
                <span>Ran npm test · 42 passed</span>
              </li>
              <li>
                <span class="hx-mark" data-state="working" aria-hidden="true"></span>
                <span>Editing src/routes/public.ts</span>
              </li>
            </ul>
          </div>
        </article>
      </div>
    </div>
    <div class="hx-chat-foot">
      <div class="hx-chat-foot-col">
        <div class="hx-chat-status" role="status">
          <span class="hx-mark" data-state="working" aria-hidden="true"></span>
          <span class="hx-chat-status-text">Editing src/routes/public.ts</span>
          <span class="hx-badge hx-badge--outline">1 queued</span>
          <button type="button" class="hx-btn hx-btn--outline hx-btn--sm"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><rect width="10" height="10" rx="2" fill="currentColor"></rect></svg>Stop</button>
        </div>
        <div class="hx-composer">
          <div class="hx-composer-row">
            <div>
              <button type="button" class="hx-btn hx-btn--ghost hx-btn--icon" aria-label="Add a file, a photo or a camera picture" aria-haspopup="menu" aria-expanded="false">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
                  <path d="M8 3v10M3 8h10"></path>
                </svg>
              </button>
            </div>
            <textarea class="hx-composer-input" rows="2" aria-label="Message Builder … type / for commands and skills" aria-autocomplete="list" placeholder="Message Builder … type / for commands and skills" value=""></textarea>
          </div>
          <div class="hx-composer-tools">
            <div class="hx-composer-bar">
              <div>
                <button type="button" class="hx-btn hx-btn--ghost hx-btn--sm hx-composer-pick" aria-haspopup="menu" aria-expanded="false" aria-label="Model · Claude Code, current Sonnet">
                  <span>Sonnet</span>
                  <span class="hx-composer-caret" aria-hidden="true">▾</span>
                </button>
              </div>
              <div>
                <button type="button" class="hx-btn hx-btn--ghost hx-btn--sm hx-composer-pick" aria-haspopup="menu" aria-expanded="false" aria-label="Effort, current Medium">
                  <span>Effort medium</span>
                  <span class="hx-composer-caret" aria-hidden="true">▾</span>
                </button>
              </div>
              <div>
                <button type="button" class="hx-btn hx-btn--ghost hx-btn--sm hx-composer-pick" aria-haspopup="menu" aria-expanded="false" aria-label="Permissions · Claude Code, current Auto-accept edits">
                  <span>Auto-accept edits</span>
                  <span class="hx-composer-caret" aria-hidden="true">▾</span>
                </button>
              </div>
            </div>
            <button type="button" class="hx-btn hx-btn--sm hx-composer-send" title="Enter sends · Shift+Enter for a new line">Send<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2L7.2 8.8M14 2L9.6 14l-2.4-5.2L2 6.4z"></path></svg></button>
          </div>
        </div>
        <div class="hx-composer-ctx" role="meter" aria-valuemin="0" aria-valuemax="100" aria-valuenow="38" aria-label="Context used: 38 %, 76k of 200k tokens. The session restarts at 60 %." title="The session restarts at 60 % and hands over to itself.">
          <span class="hx-meter" aria-hidden="true">
            <span class="hx-meter-fill"></span>
            <span class="hx-meter-limit"></span>
          </span>
          <span>Context 38 % · 76k / 200k</span>
        </div>
      </div>
    </div>
  </div>
  ```

  The side panel:

  ```html
  <aside class="hx-shell-panel" aria-label="Side panel">
    <span class="hx-grip" role="separator" aria-orientation="vertical" aria-label="Resize side panel" aria-valuemin="320" aria-valuemax="560" aria-valuenow="360" tabindex="0"></span>
    <header class="hx-shell-head">
      <span class="hx-shell-title">Bot details</span>
      <span></span>
      <button type="button" class="hx-btn hx-btn--ghost hx-btn--icon" aria-label="Close side panel">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
          <path d="M3 3l8 8M11 3l-8 8"></path>
        </svg>
      </button>
    </header>
    <div>
      <div>
        <span class="hx-avatar hx-avatar--pg hx-avatar--xl" data-state="static" aria-hidden="true">
          <!-- penguin -->
        </span>
        <div>
          <span>Builder</span>
          <span>@builder</span>
        </div>
      </div>
      <section>
        <h2 class="hx-section-title">Now</h2>
        <dl class="hx-dl hx-dl--end">
          <dt>State</dt>
          <dd>
            <span class="hx-state hx-state--end" data-state="working"><span class="hx-mark" data-state="working" aria-hidden="true"></span>working</span>
          </dd>
          <dt>Step</dt>
          <dd>Editing src/routes/public.ts</dd>
          <dt>Queued</dt>
          <dd>1 message</dd>
        </dl>
      </section>
      <section>
        <h2 class="hx-section-title">Runs on</h2>
        <dl class="hx-dl hx-dl--end">
          <dt>Machine</dt>
          <dd>studio-mac · online</dd>
          <dt>Harness</dt>
          <dd>Claude Code</dd>
          <dt>Model</dt>
          <dd>Sonnet · effort medium</dd>
          <dt>Permissions</dt>
          <dd>Auto-accept edits</dd>
          <dt>Workspace</dt>
          <dd>~/bots/builder</dd>
        </dl>
      </section>
      <section>
        <h2 class="hx-section-title">Context</h2>
        <div role="progressbar" aria-label="Context used" aria-valuemin="0" aria-valuemax="100" aria-valuenow="38">
          <div></div>
        </div>
        <span class="hx-hint">38 % used · 76k of 200k tokens. The session restarts at 60 % and hands over to itself.</span>
      </section>
      <section>
        <h2 class="hx-section-title">Extensions</h2>
        <dl class="hx-dl hx-dl--end">
          <dt>MCP servers</dt>
          <dd>bus, memory, github</dd>
          <dt>Skills</dt>
          <dd>2 on</dd>
          <dt>Plugins</dt>
          <dd>none</dd>
        </dl>
      </section>
      <div>
        <button type="button" class="hx-btn hx-btn--outline">Bot settings</button>
      </div>
    </div>
  </aside>
  ```

## Bot chat – new bot

- **Artifact version:** `1795984361-438f`
- **Issue:** #60
- **What shows:** The new bot "Inbox" in the state `idle` ("ready") with no history. The history region is an empty state centred in the page: the large avatar, the title "Inbox is ready", one sentence about its role, machine and harness, and three outline buttons stacked below each other as suggestions. No status line. Composer and context meter (0 %) as in "Bot chat – working".
- **Transitions:**
  - A suggestion → sends it as the first message
  - Composer → as in "Bot chat – working"

- **Copy:**

  | English                                                                                             | German                                                                                                       |
  | --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
  | Inbox                                                                                               | Inbox                                                                                                        |
  | ready                                                                                               | bereit                                                                                                       |
  | Open side panel (⌘.)                                                                                | Seitenleiste öffnen (⌘.)                                                                                     |
  | Inbox is ready                                                                                      | Inbox ist bereit                                                                                             |
  | It sorts incoming requests and hands them to the right bot. It runs on studio-mac with Claude Code. | Sortiert eingehende Anfragen und gibt sie an den richtigen Bot weiter. Läuft auf studio-mac mit Claude Code. |
  | What can you do?                                                                                    | Was kannst du?                                                                                               |
  | Summarize what the other bots did today                                                             | Fass zusammen, was die anderen Bots heute gemacht haben                                                      |
  | Check my open pull requests                                                                         | Prüf meine offenen Pull Requests                                                                             |
  | Add a file, a photo or a camera picture                                                             | Datei, Foto oder Kamerabild hinzufügen                                                                       |
  | Message Inbox … type / for commands and skills                                                      | Nachricht an Inbox … / für Befehle und Skills                                                                |
  | Model · Claude Code, current Haiku                                                                  | Modell · Claude Code, aktuell Haiku                                                                          |
  | Haiku                                                                                               | Haiku                                                                                                        |
  | ▾                                                                                                   | ▾                                                                                                            |
  | Effort, current Low                                                                                 | Effort, aktuell niedrig                                                                                      |
  | Effort low                                                                                          | Effort niedrig                                                                                               |
  | Permissions · Claude Code, current Always ask                                                       | Rechte · Claude Code, aktuell Immer fragen                                                                   |
  | Always ask                                                                                          | Immer fragen                                                                                                 |
  | Enter sends · Shift+Enter for a new line                                                            | Enter sendet · Shift+Enter für eine neue Zeile                                                               |
  | Send                                                                                                | Senden                                                                                                       |
  | Context used: 0 %, 0k of 200k tokens. The session restarts at 60 %.                                 | Kontext belegt: 0 %, 0k von 200k Tokens. Die Session startet bei 60 % neu.                                   |
  | The session restarts at 60 % and hands over to itself.                                              | Die Session startet bei 60 % neu und übergibt an sich selbst.                                                |
  | Context 0 % · 0k / 200k                                                                             | Kontext 0 % · 0k / 200k                                                                                      |
  | Navigation                                                                                          | Navigation                                                                                                   |
  | pulk                                                                                                | pulk                                                                                                         |
  | Collapse navigation (⌘B)                                                                            | Navigation einklappen (⌘B)                                                                                   |
  | Search                                                                                              | Suchen                                                                                                       |
  | ⌘                                                                                                   | ⌘                                                                                                            |
  | K                                                                                                   | K                                                                                                            |
  | Needs you: 4 waiting                                                                                | Braucht dich: 4 warten                                                                                       |
  | Needs you, 4 waiting                                                                                | Braucht dich, 4 warten                                                                                       |
  | Needs you                                                                                           | Braucht dich                                                                                                 |
  | 4                                                                                                   | 4                                                                                                            |
  | Bots                                                                                                | Bots                                                                                                         |
  | Reviewer, needs approval                                                                            | Reviewer, wartet auf Freigabe                                                                                |
  | Reviewer                                                                                            | Reviewer                                                                                                     |
  | needs approval                                                                                      | wartet auf Freigabe                                                                                          |
  | Builder, working                                                                                    | Builder, arbeitet                                                                                            |
  | Builder                                                                                             | Builder                                                                                                      |
  | working                                                                                             | arbeitet                                                                                                     |
  | Researcher, has a question                                                                          | Researcher, hat eine Frage                                                                                   |
  | Researcher                                                                                          | Researcher                                                                                                   |
  | has a question                                                                                      | hat eine Frage                                                                                               |
  | Inbox, ready                                                                                        | Inbox, bereit                                                                                                |
  | Deploy, blocked                                                                                     | Deploy, blockiert                                                                                            |
  | Deploy                                                                                              | Deploy                                                                                                       |
  | blocked                                                                                             | blockiert                                                                                                    |
  | New bot                                                                                             | Neuer Bot                                                                                                    |
  | +                                                                                                   | +                                                                                                            |
  | Teams                                                                                               | Teams                                                                                                        |
  | Team release                                                                                        | Team release                                                                                                 |
  | Re                                                                                                  | Re                                                                                                           |
  | release                                                                                             | release                                                                                                      |
  | Team docs                                                                                           | Team docs                                                                                                    |
  | Do                                                                                                  | Do                                                                                                           |
  | docs                                                                                                | docs                                                                                                         |
  | New team                                                                                            | Neues Team                                                                                                   |
  | Sam Example, account menu                                                                           | Sam Example, Kontomenü                                                                                       |
  | Sam Example                                                                                         | Sam Example                                                                                                  |
  | @sam                                                                                                | @sam                                                                                                         |

- **Markup:**

  ```html
  <div class="hx-shell-main">
    <header class="hx-shell-head">
      <span class="hx-avatar hx-avatar--pg" data-state="static" aria-hidden="true">
        <!-- penguin -->
      </span>
      <div class="hx-shell-heading">
        <h1 class="hx-shell-title">Inbox</h1>
        <span class="hx-state" data-state="idle"><span class="hx-mark" data-state="idle" aria-hidden="true"></span>ready</span>
      </div>
      <button type="button" class="hx-btn hx-btn--ghost hx-btn--icon" aria-label="Open side panel (⌘.)" title="Open side panel (⌘.)" aria-pressed="false">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
          <rect x="2" y="3" width="12" height="10" rx="2"></rect>
          <path d="M10 3v10"></path>
        </svg>
      </button>
    </header>
    <div class="hx-chat-list hx-chat-list--empty">
      <div class="hx-empty">
        <div class="hx-empty-media">
          <span class="hx-avatar hx-avatar--pg hx-avatar--xl" data-state="static" aria-hidden="true">
            <!-- penguin -->
          </span>
        </div>
        <div class="hx-empty-body">
          <h2 class="hx-empty-title">Inbox is ready</h2>
          <p class="hx-empty-text">It sorts incoming requests and hands them to the right bot. It runs on studio-mac with Claude Code.</p>
        </div>
        <div class="hx-empty-actions hx-empty-actions--stack">
          <button type="button" class="hx-btn hx-btn--outline">What can you do?</button>
          <button type="button" class="hx-btn hx-btn--outline">Summarize what the other bots did today</button>
          <button type="button" class="hx-btn hx-btn--outline">Check my open pull requests</button>
        </div>
      </div>
    </div>
    <div class="hx-chat-foot">
      <div class="hx-chat-foot-col">
        <div class="hx-composer">
          <div class="hx-composer-row">
            <div>
              <button type="button" class="hx-btn hx-btn--ghost hx-btn--icon" aria-label="Add a file, a photo or a camera picture" aria-haspopup="menu" aria-expanded="false">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
                  <path d="M8 3v10M3 8h10"></path>
                </svg>
              </button>
            </div>
            <textarea class="hx-composer-input" rows="2" aria-label="Message Inbox … type / for commands and skills" aria-autocomplete="list" placeholder="Message Inbox … type / for commands and skills" value=""></textarea>
          </div>
          <div class="hx-composer-tools">
            <div class="hx-composer-bar">
              <div>
                <button type="button" class="hx-btn hx-btn--ghost hx-btn--sm hx-composer-pick" aria-haspopup="menu" aria-expanded="false" aria-label="Model · Claude Code, current Haiku">
                  <span>Haiku</span>
                  <span class="hx-composer-caret" aria-hidden="true">▾</span>
                </button>
              </div>
              <div>
                <button type="button" class="hx-btn hx-btn--ghost hx-btn--sm hx-composer-pick" aria-haspopup="menu" aria-expanded="false" aria-label="Effort, current Low">
                  <span>Effort low</span>
                  <span class="hx-composer-caret" aria-hidden="true">▾</span>
                </button>
              </div>
              <div>
                <button type="button" class="hx-btn hx-btn--ghost hx-btn--sm hx-composer-pick" aria-haspopup="menu" aria-expanded="false" aria-label="Permissions · Claude Code, current Always ask">
                  <span>Always ask</span>
                  <span class="hx-composer-caret" aria-hidden="true">▾</span>
                </button>
              </div>
            </div>
            <button type="button" class="hx-btn hx-btn--sm hx-composer-send" title="Enter sends · Shift+Enter for a new line">Send<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2L7.2 8.8M14 2L9.6 14l-2.4-5.2L2 6.4z"></path></svg></button>
          </div>
        </div>
        <div class="hx-composer-ctx" role="meter" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" aria-label="Context used: 0 %, 0k of 200k tokens. The session restarts at 60 %." title="The session restarts at 60 % and hands over to itself.">
          <span class="hx-meter" aria-hidden="true">
            <span class="hx-meter-fill"></span>
            <span class="hx-meter-limit"></span>
          </span>
          <span>Context 0 % · 0k / 200k</span>
        </div>
      </div>
    </div>
  </div>
  ```

## Team chat

- **Artifact version:** `1795984361-438f`
- **Issue:** #60
- **What shows:** The team "release". The head shows on the left a team tile with "Re", the team name as title and "Builder, Reviewer and you" below it; on the right the side panel button. The history works as in the bot chat; mentions (`@builder`, `@reviewer`) are set in the mention colour, every bot message carries its bot name, a bot message can hold a file chip. The status line names the working bot: "Reviewer is working · Checking release-2.4.md". The composer of a team chat has no pickers and no context meter: below the text field only the hint "Enter sends · Shift+Enter for a new line" and "Send" on the right.
- **Transitions:**
  - Side panel button (or `⌘.`) → "Team chat – details open"
  - Typing `@` → "Team chat – mentioning"
  - File chip → opens the file
  - "Send" or `Enter` → sends the message

- **Copy:**

  | English                                                                                     | German                                                                                               |
  | ------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
  | Re                                                                                          | Re                                                                                                   |
  | release                                                                                     | release                                                                                              |
  | Builder, Reviewer and you                                                                   | Builder, Reviewer und du                                                                             |
  | Open side panel (⌘.)                                                                        | Seitenleiste öffnen (⌘.)                                                                             |
  | Today                                                                                       | Heute                                                                                                |
  | You, 11:20                                                                                  | Du, 11:20                                                                                            |
  | @builder                                                                                    | @builder                                                                                             |
  | the rate limiting is merged. Can you prepare the release notes for 2.4?                     | das Rate Limiting ist gemergt. Kannst du die Release Notes für 2.4 vorbereiten?                      |
  | 11:20                                                                                       | 11:20                                                                                                |
  | Builder                                                                                     | Builder                                                                                              |
  | On it. I will draft them from the merged pull requests since 2.3.                           | Mache ich. Ich entwerfe sie aus den gemergten Pull Requests seit 2.3.                                |
  | Steps                                                                                       | Schritte                                                                                             |
  | Read 9 merged pull requests                                                                 | 9 gemergte Pull Requests gelesen                                                                     |
  | Wrote data/out/release-2.4.md                                                               | data/out/release-2.4.md geschrieben                                                                  |
  | 11:23                                                                                       | 11:23                                                                                                |
  | Draft is ready.                                                                             | Der Entwurf ist fertig.                                                                              |
  | @reviewer                                                                                   | @reviewer                                                                                            |
  | please check the wording of the breaking change before it goes out.                         | prüf bitte die Formulierung des Breaking Change, bevor er rausgeht.                                  |
  | release-2.4.md                                                                              | release-2.4.md                                                                                       |
  | 3 KB                                                                                        | 3 KB                                                                                                 |
  | Reviewer                                                                                    | Reviewer                                                                                             |
  | 11:24                                                                                       | 11:24                                                                                                |
  | The breaking change is described correctly. One thing: the note should name the new header, | Der Breaking Change ist richtig beschrieben. Eine Sache: Der Hinweis sollte den neuen Header nennen, |
  | Retry-After                                                                                 | Retry-After                                                                                          |
  | .                                                                                           | .                                                                                                    |
  | can you add that?                                                                           | kannst du das ergänzen?                                                                              |
  | Reviewer is working · Checking release-2.4.md                                               | Reviewer arbeitet · Prüft release-2.4.md                                                             |
  | Add a file, a photo or a camera picture                                                     | Datei, Foto oder Kamerabild hinzufügen                                                               |
  | Message release … mention a bot with @                                                      | Nachricht an release … Bot mit @ erwähnen                                                            |
  | Enter sends · Shift+Enter for a new line                                                    | Enter sendet · Shift+Enter für eine neue Zeile                                                       |
  | Send                                                                                        | Senden                                                                                               |
  | Navigation                                                                                  | Navigation                                                                                           |
  | pulk                                                                                        | pulk                                                                                                 |
  | Collapse navigation (⌘B)                                                                    | Navigation einklappen (⌘B)                                                                           |
  | Search                                                                                      | Suchen                                                                                               |
  | ⌘                                                                                           | ⌘                                                                                                    |
  | K                                                                                           | K                                                                                                    |
  | Needs you: 4 waiting                                                                        | Braucht dich: 4 warten                                                                               |
  | Needs you, 4 waiting                                                                        | Braucht dich, 4 warten                                                                               |
  | Needs you                                                                                   | Braucht dich                                                                                         |
  | 4                                                                                           | 4                                                                                                    |
  | Bots                                                                                        | Bots                                                                                                 |
  | Reviewer, needs approval                                                                    | Reviewer, wartet auf Freigabe                                                                        |
  | needs approval                                                                              | wartet auf Freigabe                                                                                  |
  | Builder, working                                                                            | Builder, arbeitet                                                                                    |
  | working                                                                                     | arbeitet                                                                                             |
  | Researcher, has a question                                                                  | Researcher, hat eine Frage                                                                           |
  | Researcher                                                                                  | Researcher                                                                                           |
  | has a question                                                                              | hat eine Frage                                                                                       |
  | Inbox, ready                                                                                | Inbox, bereit                                                                                        |
  | Inbox                                                                                       | Inbox                                                                                                |
  | ready                                                                                       | bereit                                                                                               |
  | Deploy, blocked                                                                             | Deploy, blockiert                                                                                    |
  | Deploy                                                                                      | Deploy                                                                                               |
  | blocked                                                                                     | blockiert                                                                                            |
  | New bot                                                                                     | Neuer Bot                                                                                            |
  | +                                                                                           | +                                                                                                    |
  | Teams                                                                                       | Teams                                                                                                |
  | Team release                                                                                | Team release                                                                                         |
  | Team docs                                                                                   | Team docs                                                                                            |
  | Do                                                                                          | Do                                                                                                   |
  | docs                                                                                        | docs                                                                                                 |
  | New team                                                                                    | Neues Team                                                                                           |
  | Sam Example, account menu                                                                   | Sam Example, Kontomenü                                                                               |
  | Sam Example                                                                                 | Sam Example                                                                                          |
  | @sam                                                                                        | @sam                                                                                                 |

- **Markup:**

  ```html
  <div class="hx-shell-main">
    <header class="hx-shell-head">
      <span aria-hidden="true">Re</span>
      <div class="hx-shell-heading">
        <h1 class="hx-shell-title">release</h1>
        <span>Builder, Reviewer and you</span>
      </div>
      <button type="button" class="hx-btn hx-btn--ghost hx-btn--icon" aria-label="Open side panel (⌘.)" title="Open side panel (⌘.)" aria-pressed="false">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
          <rect x="2" y="3" width="12" height="10" rx="2"></rect>
          <path d="M10 3v10"></path>
        </svg>
      </button>
    </header>
    <div class="hx-chat-list">
      <div class="hx-chat-col">
        <div class="hx-day" role="separator">Today</div>
        <article class="hx-msg--me" aria-label="You, 11:20">
          <div class="hx-bubble"><span class="hx-mention">@builder</span> the rate limiting is merged. Can you prepare the release notes for 2.4?</div>
          <time>11:20</time>
        </article>
        <article class="hx-msg">
          <span class="hx-avatar hx-avatar--pg" data-state="static" aria-hidden="true">
            <!-- penguin -->
          </span>
          <div class="hx-msg-body">
            <div class="hx-msg-meta">
              <span>Builder</span>
              <time>11:20</time>
            </div>
            <p>On it. I will draft them from the merged pull requests since 2.3.</p>
            <ul class="hx-steps" aria-label="Steps">
              <li>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="var(--state-done)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M2.5 6.5l2.3 2.3 4.7-5.3"></path>
                </svg>
                <span>Read 9 merged pull requests</span>
              </li>
              <li>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="var(--state-done)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M2.5 6.5l2.3 2.3 4.7-5.3"></path>
                </svg>
                <span>Wrote data/out/release-2.4.md</span>
              </li>
            </ul>
          </div>
        </article>
        <article class="hx-msg">
          <span class="hx-avatar hx-avatar--pg" data-state="static" aria-hidden="true">
            <!-- penguin -->
          </span>
          <div class="hx-msg-body">
            <div class="hx-msg-meta">
              <span>Builder</span>
              <time>11:23</time>
            </div>
            <p>Draft is ready. <span class="hx-mention">@reviewer</span> please check the wording of the breaking change before it goes out.</p>
            <div>
              <button type="button" class="hx-attachment">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M4 2h5l3 3v9H4zM9 2v3h3"></path>
                </svg>
                <span>release-2.4.md</span>
                <small>3 KB</small>
              </button>
            </div>
          </div>
        </article>
        <article class="hx-msg">
          <span class="hx-avatar hx-avatar--pg" data-state="static" aria-hidden="true">
            <!-- penguin -->
          </span>
          <div class="hx-msg-body">
            <div class="hx-msg-meta">
              <span>Reviewer</span>
              <time>11:24</time>
            </div>
            <p>The breaking change is described correctly. One thing: the note should name the new header, <code class="hx-code-inline">Retry-After</code>. <span class="hx-mention">@builder</span> can you add that?</p>
          </div>
        </article>
      </div>
    </div>
    <div class="hx-chat-foot hx-chat-foot--team">
      <div class="hx-chat-foot-col">
        <div class="hx-chat-status" role="status">
          <span class="hx-mark" data-state="working" aria-hidden="true"></span>
          <span class="hx-chat-status-text">Reviewer is working · Checking release-2.4.md</span>
        </div>
        <div class="hx-composer">
          <div class="hx-composer-row">
            <div>
              <button type="button" class="hx-btn hx-btn--ghost hx-btn--icon" aria-label="Add a file, a photo or a camera picture" aria-haspopup="menu" aria-expanded="false">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
                  <path d="M8 3v10M3 8h10"></path>
                </svg>
              </button>
            </div>
            <textarea class="hx-composer-input" rows="2" aria-label="Message release … mention a bot with @" placeholder="Message release … mention a bot with @"></textarea>
          </div>
          <div class="hx-composer-tools">
            <span>Enter sends · Shift+Enter for a new line</span>
            <button type="button" class="hx-btn hx-btn--sm hx-composer-send" title="Enter sends · Shift+Enter for a new line">Send<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2L7.2 8.8M14 2L9.6 14l-2.4-5.2L2 6.4z"></path></svg></button>
          </div>
        </div>
      </div>
    </div>
  </div>
  ```

## Team chat – mentioning

- **Artifact version:** `1795984361-438f`
- **Issue:** #60
- **What shows:** As "Team chat", with "Thanks. @re" typed. Above the composer a mention list (`hx-menu--mention`) opens: one row per matching bot with a small avatar, the name, the handle in mono and an outline badge "Bot"; "Reviewer" is selected.
- **Transitions:**
  - `↑` `↓` → moves the selection
  - `Enter` or click → puts the handle into the message
  - `Esc` → closes the list

- **Copy:**

  | English                                                                                     | German                                                                                               |
  | ------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
  | Re                                                                                          | Re                                                                                                   |
  | release                                                                                     | release                                                                                              |
  | Builder, Reviewer and you                                                                   | Builder, Reviewer und du                                                                             |
  | Open side panel (⌘.)                                                                        | Seitenleiste öffnen (⌘.)                                                                             |
  | Today                                                                                       | Heute                                                                                                |
  | You, 11:20                                                                                  | Du, 11:20                                                                                            |
  | @builder                                                                                    | @builder                                                                                             |
  | the rate limiting is merged. Can you prepare the release notes for 2.4?                     | das Rate Limiting ist gemergt. Kannst du die Release Notes für 2.4 vorbereiten?                      |
  | 11:20                                                                                       | 11:20                                                                                                |
  | Builder                                                                                     | Builder                                                                                              |
  | On it. I will draft them from the merged pull requests since 2.3.                           | Mache ich. Ich entwerfe sie aus den gemergten Pull Requests seit 2.3.                                |
  | Steps                                                                                       | Schritte                                                                                             |
  | Read 9 merged pull requests                                                                 | 9 gemergte Pull Requests gelesen                                                                     |
  | Wrote data/out/release-2.4.md                                                               | data/out/release-2.4.md geschrieben                                                                  |
  | 11:23                                                                                       | 11:23                                                                                                |
  | Draft is ready.                                                                             | Der Entwurf ist fertig.                                                                              |
  | @reviewer                                                                                   | @reviewer                                                                                            |
  | please check the wording of the breaking change before it goes out.                         | prüf bitte die Formulierung des Breaking Change, bevor er rausgeht.                                  |
  | release-2.4.md                                                                              | release-2.4.md                                                                                       |
  | 3 KB                                                                                        | 3 KB                                                                                                 |
  | Reviewer                                                                                    | Reviewer                                                                                             |
  | 11:24                                                                                       | 11:24                                                                                                |
  | The breaking change is described correctly. One thing: the note should name the new header, | Der Breaking Change ist richtig beschrieben. Eine Sache: Der Hinweis sollte den neuen Header nennen, |
  | Retry-After                                                                                 | Retry-After                                                                                          |
  | .                                                                                           | .                                                                                                    |
  | can you add that?                                                                           | kannst du das ergänzen?                                                                              |
  | Reviewer is working · Checking release-2.4.md                                               | Reviewer arbeitet · Prüft release-2.4.md                                                             |
  | Mention                                                                                     | Erwähnen                                                                                             |
  | Bot                                                                                         | Bot                                                                                                  |
  | Researcher                                                                                  | Researcher                                                                                           |
  | @researcher                                                                                 | @researcher                                                                                          |
  | Add a file, a photo or a camera picture                                                     | Datei, Foto oder Kamerabild hinzufügen                                                               |
  | Message release … mention a bot with @                                                      | Nachricht an release … Bot mit @ erwähnen                                                            |
  | Thanks. @re                                                                                 | Danke. @re                                                                                           |
  | Enter sends · Shift+Enter for a new line                                                    | Enter sendet · Shift+Enter für eine neue Zeile                                                       |
  | Send                                                                                        | Senden                                                                                               |
  | Navigation                                                                                  | Navigation                                                                                           |
  | pulk                                                                                        | pulk                                                                                                 |
  | Collapse navigation (⌘B)                                                                    | Navigation einklappen (⌘B)                                                                           |
  | Search                                                                                      | Suchen                                                                                               |
  | ⌘                                                                                           | ⌘                                                                                                    |
  | K                                                                                           | K                                                                                                    |
  | Needs you: 4 waiting                                                                        | Braucht dich: 4 warten                                                                               |
  | Needs you, 4 waiting                                                                        | Braucht dich, 4 warten                                                                               |
  | Needs you                                                                                   | Braucht dich                                                                                         |
  | 4                                                                                           | 4                                                                                                    |
  | Bots                                                                                        | Bots                                                                                                 |
  | Reviewer, needs approval                                                                    | Reviewer, wartet auf Freigabe                                                                        |
  | needs approval                                                                              | wartet auf Freigabe                                                                                  |
  | Builder, working                                                                            | Builder, arbeitet                                                                                    |
  | working                                                                                     | arbeitet                                                                                             |
  | Researcher, has a question                                                                  | Researcher, hat eine Frage                                                                           |
  | has a question                                                                              | hat eine Frage                                                                                       |
  | Inbox, ready                                                                                | Inbox, bereit                                                                                        |
  | Inbox                                                                                       | Inbox                                                                                                |
  | ready                                                                                       | bereit                                                                                               |
  | Deploy, blocked                                                                             | Deploy, blockiert                                                                                    |
  | Deploy                                                                                      | Deploy                                                                                               |
  | blocked                                                                                     | blockiert                                                                                            |
  | New bot                                                                                     | Neuer Bot                                                                                            |
  | +                                                                                           | +                                                                                                    |
  | Teams                                                                                       | Teams                                                                                                |
  | Team release                                                                                | Team release                                                                                         |
  | Team docs                                                                                   | Team docs                                                                                            |
  | Do                                                                                          | Do                                                                                                   |
  | docs                                                                                        | docs                                                                                                 |
  | New team                                                                                    | Neues Team                                                                                           |
  | Sam Example, account menu                                                                   | Sam Example, Kontomenü                                                                               |
  | Sam Example                                                                                 | Sam Example                                                                                          |
  | @sam                                                                                        | @sam                                                                                                 |

- **Markup:**

  ```html
  <div class="hx-shell-main">
    <header class="hx-shell-head">
      <span aria-hidden="true">Re</span>
      <div class="hx-shell-heading">
        <h1 class="hx-shell-title">release</h1>
        <span>Builder, Reviewer and you</span>
      </div>
      <button type="button" class="hx-btn hx-btn--ghost hx-btn--icon" aria-label="Open side panel (⌘.)" title="Open side panel (⌘.)" aria-pressed="false">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
          <rect x="2" y="3" width="12" height="10" rx="2"></rect>
          <path d="M10 3v10"></path>
        </svg>
      </button>
    </header>
    <div class="hx-chat-list">
      <div class="hx-chat-col">
        <div class="hx-day" role="separator">Today</div>
        <article class="hx-msg--me" aria-label="You, 11:20">
          <div class="hx-bubble"><span class="hx-mention">@builder</span> the rate limiting is merged. Can you prepare the release notes for 2.4?</div>
          <time>11:20</time>
        </article>
        <article class="hx-msg">
          <span class="hx-avatar hx-avatar--pg" data-state="static" aria-hidden="true">
            <!-- penguin -->
          </span>
          <div class="hx-msg-body">
            <div class="hx-msg-meta">
              <span>Builder</span>
              <time>11:20</time>
            </div>
            <p>On it. I will draft them from the merged pull requests since 2.3.</p>
            <ul class="hx-steps" aria-label="Steps">
              <li>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="var(--state-done)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M2.5 6.5l2.3 2.3 4.7-5.3"></path>
                </svg>
                <span>Read 9 merged pull requests</span>
              </li>
              <li>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="var(--state-done)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M2.5 6.5l2.3 2.3 4.7-5.3"></path>
                </svg>
                <span>Wrote data/out/release-2.4.md</span>
              </li>
            </ul>
          </div>
        </article>
        <article class="hx-msg">
          <span class="hx-avatar hx-avatar--pg" data-state="static" aria-hidden="true">
            <!-- penguin -->
          </span>
          <div class="hx-msg-body">
            <div class="hx-msg-meta">
              <span>Builder</span>
              <time>11:23</time>
            </div>
            <p>Draft is ready. <span class="hx-mention">@reviewer</span> please check the wording of the breaking change before it goes out.</p>
            <div>
              <button type="button" class="hx-attachment">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M4 2h5l3 3v9H4zM9 2v3h3"></path>
                </svg>
                <span>release-2.4.md</span>
                <small>3 KB</small>
              </button>
            </div>
          </div>
        </article>
        <article class="hx-msg">
          <span class="hx-avatar hx-avatar--pg" data-state="static" aria-hidden="true">
            <!-- penguin -->
          </span>
          <div class="hx-msg-body">
            <div class="hx-msg-meta">
              <span>Reviewer</span>
              <time>11:24</time>
            </div>
            <p>The breaking change is described correctly. One thing: the note should name the new header, <code class="hx-code-inline">Retry-After</code>. <span class="hx-mention">@builder</span> can you add that?</p>
          </div>
        </article>
      </div>
    </div>
    <div class="hx-chat-foot hx-chat-foot--team">
      <div class="hx-chat-foot-col">
        <div class="hx-chat-status" role="status">
          <span class="hx-mark" data-state="working" aria-hidden="true"></span>
          <span class="hx-chat-status-text">Reviewer is working · Checking release-2.4.md</span>
        </div>
        <div class="hx-composer">
          <div class="hx-popover hx-menu hx-menu--mention" role="listbox" aria-label="Mention">
            <button type="button" role="option" aria-selected="true" class="hx-sidebar-item">
              <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
                <!-- penguin -->
              </span>
              <span class="hx-sidebar-item-name">Reviewer</span>
              <span>@reviewer</span>
              <span class="hx-badge hx-badge--outline">Bot</span>
            </button>
            <button type="button" role="option" aria-selected="false" class="hx-sidebar-item">
              <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
                <!-- penguin -->
              </span>
              <span class="hx-sidebar-item-name">Researcher</span>
              <span>@researcher</span>
              <span class="hx-badge hx-badge--outline">Bot</span>
            </button>
          </div>
          <div class="hx-composer-row">
            <div>
              <button type="button" class="hx-btn hx-btn--ghost hx-btn--icon" aria-label="Add a file, a photo or a camera picture" aria-haspopup="menu" aria-expanded="false">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
                  <path d="M8 3v10M3 8h10"></path>
                </svg>
              </button>
            </div>
            <textarea class="hx-composer-input" rows="2" aria-label="Message release … mention a bot with @" placeholder="Message release … mention a bot with @">Thanks. @re</textarea>
          </div>
          <div class="hx-composer-tools">
            <span>Enter sends · Shift+Enter for a new line</span>
            <button type="button" class="hx-btn hx-btn--sm hx-composer-send" title="Enter sends · Shift+Enter for a new line">Send<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2L7.2 8.8M14 2L9.6 14l-2.4-5.2L2 6.4z"></path></svg></button>
          </div>
        </div>
      </div>
    </div>
  </div>
  ```

## Team chat – paused

- **Artifact version:** `1795984361-438f`
- **Issue:** #60
- **What shows:** As "Team chat", but the team has paused: in place of the status line a notice box (a light, bordered box styled in the screen only) with "The team is paused" in bold, one sentence below it, and the outline button "Continue" on the right.
- **Transitions:**
  - "Continue" → the bots go on
  - Sending a message → the team goes on with your answer

- **Copy:**

  | English                                                                                     | German                                                                                               |
  | ------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
  | Re                                                                                          | Re                                                                                                   |
  | release                                                                                     | release                                                                                              |
  | Builder, Reviewer and you                                                                   | Builder, Reviewer und du                                                                             |
  | Open side panel (⌘.)                                                                        | Seitenleiste öffnen (⌘.)                                                                             |
  | Today                                                                                       | Heute                                                                                                |
  | You, 11:20                                                                                  | Du, 11:20                                                                                            |
  | @builder                                                                                    | @builder                                                                                             |
  | the rate limiting is merged. Can you prepare the release notes for 2.4?                     | das Rate Limiting ist gemergt. Kannst du die Release Notes für 2.4 vorbereiten?                      |
  | 11:20                                                                                       | 11:20                                                                                                |
  | Builder                                                                                     | Builder                                                                                              |
  | On it. I will draft them from the merged pull requests since 2.3.                           | Mache ich. Ich entwerfe sie aus den gemergten Pull Requests seit 2.3.                                |
  | Steps                                                                                       | Schritte                                                                                             |
  | Read 9 merged pull requests                                                                 | 9 gemergte Pull Requests gelesen                                                                     |
  | Wrote data/out/release-2.4.md                                                               | data/out/release-2.4.md geschrieben                                                                  |
  | 11:23                                                                                       | 11:23                                                                                                |
  | Draft is ready.                                                                             | Der Entwurf ist fertig.                                                                              |
  | @reviewer                                                                                   | @reviewer                                                                                            |
  | please check the wording of the breaking change before it goes out.                         | prüf bitte die Formulierung des Breaking Change, bevor er rausgeht.                                  |
  | release-2.4.md                                                                              | release-2.4.md                                                                                       |
  | 3 KB                                                                                        | 3 KB                                                                                                 |
  | Reviewer                                                                                    | Reviewer                                                                                             |
  | 11:24                                                                                       | 11:24                                                                                                |
  | The breaking change is described correctly. One thing: the note should name the new header, | Der Breaking Change ist richtig beschrieben. Eine Sache: Der Hinweis sollte den neuen Header nennen, |
  | Retry-After                                                                                 | Retry-After                                                                                          |
  | .                                                                                           | .                                                                                                    |
  | can you add that?                                                                           | kannst du das ergänzen?                                                                              |
  | The team is paused                                                                          | Das Team ist pausiert                                                                                |
  | 10 bot messages in a row without you. The bots wait until you answer or continue.           | 10 Bot-Nachrichten in Folge ohne dich. Die Bots warten, bis du antwortest oder fortsetzt.            |
  | Continue                                                                                    | Fortsetzen                                                                                           |
  | Add a file, a photo or a camera picture                                                     | Datei, Foto oder Kamerabild hinzufügen                                                               |
  | Message release … mention a bot with @                                                      | Nachricht an release … Bot mit @ erwähnen                                                            |
  | Enter sends · Shift+Enter for a new line                                                    | Enter sendet · Shift+Enter für eine neue Zeile                                                       |
  | Send                                                                                        | Senden                                                                                               |
  | Navigation                                                                                  | Navigation                                                                                           |
  | pulk                                                                                        | pulk                                                                                                 |
  | Collapse navigation (⌘B)                                                                    | Navigation einklappen (⌘B)                                                                           |
  | Search                                                                                      | Suchen                                                                                               |
  | ⌘                                                                                           | ⌘                                                                                                    |
  | K                                                                                           | K                                                                                                    |
  | Needs you: 4 waiting                                                                        | Braucht dich: 4 warten                                                                               |
  | Needs you, 4 waiting                                                                        | Braucht dich, 4 warten                                                                               |
  | Needs you                                                                                   | Braucht dich                                                                                         |
  | 4                                                                                           | 4                                                                                                    |
  | Bots                                                                                        | Bots                                                                                                 |
  | Reviewer, needs approval                                                                    | Reviewer, wartet auf Freigabe                                                                        |
  | needs approval                                                                              | wartet auf Freigabe                                                                                  |
  | Builder, working                                                                            | Builder, arbeitet                                                                                    |
  | working                                                                                     | arbeitet                                                                                             |
  | Researcher, has a question                                                                  | Researcher, hat eine Frage                                                                           |
  | Researcher                                                                                  | Researcher                                                                                           |
  | has a question                                                                              | hat eine Frage                                                                                       |
  | Inbox, ready                                                                                | Inbox, bereit                                                                                        |
  | Inbox                                                                                       | Inbox                                                                                                |
  | ready                                                                                       | bereit                                                                                               |
  | Deploy, blocked                                                                             | Deploy, blockiert                                                                                    |
  | Deploy                                                                                      | Deploy                                                                                               |
  | blocked                                                                                     | blockiert                                                                                            |
  | New bot                                                                                     | Neuer Bot                                                                                            |
  | +                                                                                           | +                                                                                                    |
  | Teams                                                                                       | Teams                                                                                                |
  | Team release                                                                                | Team release                                                                                         |
  | Team docs                                                                                   | Team docs                                                                                            |
  | Do                                                                                          | Do                                                                                                   |
  | docs                                                                                        | docs                                                                                                 |
  | New team                                                                                    | Neues Team                                                                                           |
  | Sam Example, account menu                                                                   | Sam Example, Kontomenü                                                                               |
  | Sam Example                                                                                 | Sam Example                                                                                          |
  | @sam                                                                                        | @sam                                                                                                 |

- **Markup:**

  ```html
  <div class="hx-shell-main">
    <header class="hx-shell-head">
      <span aria-hidden="true">Re</span>
      <div class="hx-shell-heading">
        <h1 class="hx-shell-title">release</h1>
        <span>Builder, Reviewer and you</span>
      </div>
      <button type="button" class="hx-btn hx-btn--ghost hx-btn--icon" aria-label="Open side panel (⌘.)" title="Open side panel (⌘.)" aria-pressed="false">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
          <rect x="2" y="3" width="12" height="10" rx="2"></rect>
          <path d="M10 3v10"></path>
        </svg>
      </button>
    </header>
    <div class="hx-chat-list">
      <div class="hx-chat-col">
        <div class="hx-day" role="separator">Today</div>
        <article class="hx-msg--me" aria-label="You, 11:20">
          <div class="hx-bubble"><span class="hx-mention">@builder</span> the rate limiting is merged. Can you prepare the release notes for 2.4?</div>
          <time>11:20</time>
        </article>
        <article class="hx-msg">
          <span class="hx-avatar hx-avatar--pg" data-state="static" aria-hidden="true">
            <!-- penguin -->
          </span>
          <div class="hx-msg-body">
            <div class="hx-msg-meta">
              <span>Builder</span>
              <time>11:20</time>
            </div>
            <p>On it. I will draft them from the merged pull requests since 2.3.</p>
            <ul class="hx-steps" aria-label="Steps">
              <li>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="var(--state-done)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M2.5 6.5l2.3 2.3 4.7-5.3"></path>
                </svg>
                <span>Read 9 merged pull requests</span>
              </li>
              <li>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="var(--state-done)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M2.5 6.5l2.3 2.3 4.7-5.3"></path>
                </svg>
                <span>Wrote data/out/release-2.4.md</span>
              </li>
            </ul>
          </div>
        </article>
        <article class="hx-msg">
          <span class="hx-avatar hx-avatar--pg" data-state="static" aria-hidden="true">
            <!-- penguin -->
          </span>
          <div class="hx-msg-body">
            <div class="hx-msg-meta">
              <span>Builder</span>
              <time>11:23</time>
            </div>
            <p>Draft is ready. <span class="hx-mention">@reviewer</span> please check the wording of the breaking change before it goes out.</p>
            <div>
              <button type="button" class="hx-attachment">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M4 2h5l3 3v9H4zM9 2v3h3"></path>
                </svg>
                <span>release-2.4.md</span>
                <small>3 KB</small>
              </button>
            </div>
          </div>
        </article>
        <article class="hx-msg">
          <span class="hx-avatar hx-avatar--pg" data-state="static" aria-hidden="true">
            <!-- penguin -->
          </span>
          <div class="hx-msg-body">
            <div class="hx-msg-meta">
              <span>Reviewer</span>
              <time>11:24</time>
            </div>
            <p>The breaking change is described correctly. One thing: the note should name the new header, <code class="hx-code-inline">Retry-After</code>. <span class="hx-mention">@builder</span> can you add that?</p>
          </div>
        </article>
        <div role="status">
          <div>
            <div>The team is paused</div>
            <div>10 bot messages in a row without you. The bots wait until you answer or continue.</div>
          </div>
          <button type="button" class="hx-btn hx-btn--outline">Continue</button>
        </div>
      </div>
    </div>
    <div class="hx-chat-foot hx-chat-foot--team">
      <div class="hx-chat-foot-col">
        <div class="hx-composer">
          <div class="hx-composer-row">
            <div>
              <button type="button" class="hx-btn hx-btn--ghost hx-btn--icon" aria-label="Add a file, a photo or a camera picture" aria-haspopup="menu" aria-expanded="false">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
                  <path d="M8 3v10M3 8h10"></path>
                </svg>
              </button>
            </div>
            <textarea class="hx-composer-input" rows="2" aria-label="Message release … mention a bot with @" placeholder="Message release … mention a bot with @"></textarea>
          </div>
          <div class="hx-composer-tools">
            <span>Enter sends · Shift+Enter for a new line</span>
            <button type="button" class="hx-btn hx-btn--sm hx-composer-send" title="Enter sends · Shift+Enter for a new line">Send<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2L7.2 8.8M14 2L9.6 14l-2.4-5.2L2 6.4z"></path></svg></button>
          </div>
        </div>
      </div>
    </div>
  </div>
  ```

## Team chat – details open

- **Artifact version:** `1795984361-438f`
- **Issue:** #60
- **What shows:** As "Team chat", with the side panel "Team details" open. It holds the section "Members" (one row per member: avatar, name, state as mark plus word, or "Owner" for you) with a small outline button "Add a bot" below, and the section "Rules" (bots answer, pause after, budget) as key-value rows with a hint sentence below.
- **Transitions:**
  - Close button, the head button or `⌘.` → "Team chat"
  - "Add a bot" → picks a bot to add to the team

- **Copy:**

  | English                                                                                               | German                                                                                                     |
  | ----------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
  | Re                                                                                                    | Re                                                                                                         |
  | release                                                                                               | release                                                                                                    |
  | Builder, Reviewer and you                                                                             | Builder, Reviewer und du                                                                                   |
  | Close side panel (⌘.)                                                                                 | Seitenleiste schließen (⌘.)                                                                                |
  | Today                                                                                                 | Heute                                                                                                      |
  | You, 11:20                                                                                            | Du, 11:20                                                                                                  |
  | @builder                                                                                              | @builder                                                                                                   |
  | the rate limiting is merged. Can you prepare the release notes for 2.4?                               | das Rate Limiting ist gemergt. Kannst du die Release Notes für 2.4 vorbereiten?                            |
  | 11:20                                                                                                 | 11:20                                                                                                      |
  | Builder                                                                                               | Builder                                                                                                    |
  | On it. I will draft them from the merged pull requests since 2.3.                                     | Mache ich. Ich entwerfe sie aus den gemergten Pull Requests seit 2.3.                                      |
  | Steps                                                                                                 | Schritte                                                                                                   |
  | Read 9 merged pull requests                                                                           | 9 gemergte Pull Requests gelesen                                                                           |
  | Wrote data/out/release-2.4.md                                                                         | data/out/release-2.4.md geschrieben                                                                        |
  | 11:23                                                                                                 | 11:23                                                                                                      |
  | Draft is ready.                                                                                       | Der Entwurf ist fertig.                                                                                    |
  | @reviewer                                                                                             | @reviewer                                                                                                  |
  | please check the wording of the breaking change before it goes out.                                   | prüf bitte die Formulierung des Breaking Change, bevor er rausgeht.                                        |
  | release-2.4.md                                                                                        | release-2.4.md                                                                                             |
  | 3 KB                                                                                                  | 3 KB                                                                                                       |
  | Reviewer                                                                                              | Reviewer                                                                                                   |
  | 11:24                                                                                                 | 11:24                                                                                                      |
  | The breaking change is described correctly. One thing: the note should name the new header,           | Der Breaking Change ist richtig beschrieben. Eine Sache: Der Hinweis sollte den neuen Header nennen,       |
  | Retry-After                                                                                           | Retry-After                                                                                                |
  | .                                                                                                     | .                                                                                                          |
  | can you add that?                                                                                     | kannst du das ergänzen?                                                                                    |
  | Reviewer is working · Checking release-2.4.md                                                         | Reviewer arbeitet · Prüft release-2.4.md                                                                   |
  | Add a file, a photo or a camera picture                                                               | Datei, Foto oder Kamerabild hinzufügen                                                                     |
  | Message release … mention a bot with @                                                                | Nachricht an release … Bot mit @ erwähnen                                                                  |
  | Enter sends · Shift+Enter for a new line                                                              | Enter sendet · Shift+Enter für eine neue Zeile                                                             |
  | Send                                                                                                  | Senden                                                                                                     |
  | Side panel                                                                                            | Seitenleiste                                                                                               |
  | Resize side panel                                                                                     | Seitenleiste in der Breite ändern                                                                          |
  | Team details                                                                                          | Team-Details                                                                                               |
  | Close side panel                                                                                      | Seitenleiste schließen                                                                                     |
  | Members                                                                                               | Mitglieder                                                                                                 |
  | working                                                                                               | arbeitet                                                                                                   |
  | needs approval                                                                                        | wartet auf Freigabe                                                                                        |
  | Sam Example                                                                                           | Sam Example                                                                                                |
  | Owner                                                                                                 | Besitzer                                                                                                   |
  | Add a bot                                                                                             | Bot hinzufügen                                                                                             |
  | Rules                                                                                                 | Regeln                                                                                                     |
  | Bots answer                                                                                           | Bots antworten                                                                                             |
  | when mentioned                                                                                        | wenn erwähnt                                                                                               |
  | Pause after                                                                                           | Pause nach                                                                                                 |
  | 10 bot messages                                                                                       | 10 Bot-Nachrichten                                                                                         |
  | Budget                                                                                                | Budget                                                                                                     |
  | 30 turns per hour                                                                                     | 30 Turns pro Stunde                                                                                        |
  | A bot answers only when it is mentioned. After 10 bot messages in a row without you, the team pauses. | Ein Bot antwortet nur, wenn er erwähnt wird. Nach 10 Bot-Nachrichten in Folge ohne dich pausiert das Team. |
  | Navigation                                                                                            | Navigation                                                                                                 |
  | pulk                                                                                                  | pulk                                                                                                       |
  | Collapse navigation (⌘B)                                                                              | Navigation einklappen (⌘B)                                                                                 |
  | Search                                                                                                | Suchen                                                                                                     |
  | ⌘                                                                                                     | ⌘                                                                                                          |
  | K                                                                                                     | K                                                                                                          |
  | Needs you: 4 waiting                                                                                  | Braucht dich: 4 warten                                                                                     |
  | Needs you, 4 waiting                                                                                  | Braucht dich, 4 warten                                                                                     |
  | Needs you                                                                                             | Braucht dich                                                                                               |
  | 4                                                                                                     | 4                                                                                                          |
  | Bots                                                                                                  | Bots                                                                                                       |
  | Reviewer, needs approval                                                                              | Reviewer, wartet auf Freigabe                                                                              |
  | Builder, working                                                                                      | Builder, arbeitet                                                                                          |
  | Researcher, has a question                                                                            | Researcher, hat eine Frage                                                                                 |
  | Researcher                                                                                            | Researcher                                                                                                 |
  | has a question                                                                                        | hat eine Frage                                                                                             |
  | Inbox, ready                                                                                          | Inbox, bereit                                                                                              |
  | Inbox                                                                                                 | Inbox                                                                                                      |
  | ready                                                                                                 | bereit                                                                                                     |
  | Deploy, blocked                                                                                       | Deploy, blockiert                                                                                          |
  | Deploy                                                                                                | Deploy                                                                                                     |
  | blocked                                                                                               | blockiert                                                                                                  |
  | New bot                                                                                               | Neuer Bot                                                                                                  |
  | +                                                                                                     | +                                                                                                          |
  | Teams                                                                                                 | Teams                                                                                                      |
  | Team release                                                                                          | Team release                                                                                               |
  | Team docs                                                                                             | Team docs                                                                                                  |
  | Do                                                                                                    | Do                                                                                                         |
  | docs                                                                                                  | docs                                                                                                       |
  | New team                                                                                              | Neues Team                                                                                                 |
  | Sam Example, account menu                                                                             | Sam Example, Kontomenü                                                                                     |
  | @sam                                                                                                  | @sam                                                                                                       |

- **Markup:**

  ```html
  <div class="hx-shell-main">
    <header class="hx-shell-head">
      <span aria-hidden="true">Re</span>
      <div class="hx-shell-heading">
        <h1 class="hx-shell-title">release</h1>
        <span>Builder, Reviewer and you</span>
      </div>
      <button type="button" class="hx-btn hx-btn--ghost hx-btn--icon" aria-label="Close side panel (⌘.)" title="Close side panel (⌘.)" aria-pressed="true">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
          <rect x="2" y="3" width="12" height="10" rx="2"></rect>
          <path d="M10 3v10"></path>
        </svg>
      </button>
    </header>
    <div class="hx-chat-list">
      <div class="hx-chat-col">
        <div class="hx-day" role="separator">Today</div>
        <article class="hx-msg--me" aria-label="You, 11:20">
          <div class="hx-bubble"><span class="hx-mention">@builder</span> the rate limiting is merged. Can you prepare the release notes for 2.4?</div>
          <time>11:20</time>
        </article>
        <article class="hx-msg">
          <span class="hx-avatar hx-avatar--pg" data-state="static" aria-hidden="true">
            <!-- penguin -->
          </span>
          <div class="hx-msg-body">
            <div class="hx-msg-meta">
              <span>Builder</span>
              <time>11:20</time>
            </div>
            <p>On it. I will draft them from the merged pull requests since 2.3.</p>
            <ul class="hx-steps" aria-label="Steps">
              <li>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="var(--state-done)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M2.5 6.5l2.3 2.3 4.7-5.3"></path>
                </svg>
                <span>Read 9 merged pull requests</span>
              </li>
              <li>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="var(--state-done)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M2.5 6.5l2.3 2.3 4.7-5.3"></path>
                </svg>
                <span>Wrote data/out/release-2.4.md</span>
              </li>
            </ul>
          </div>
        </article>
        <article class="hx-msg">
          <span class="hx-avatar hx-avatar--pg" data-state="static" aria-hidden="true">
            <!-- penguin -->
          </span>
          <div class="hx-msg-body">
            <div class="hx-msg-meta">
              <span>Builder</span>
              <time>11:23</time>
            </div>
            <p>Draft is ready. <span class="hx-mention">@reviewer</span> please check the wording of the breaking change before it goes out.</p>
            <div>
              <button type="button" class="hx-attachment">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M4 2h5l3 3v9H4zM9 2v3h3"></path>
                </svg>
                <span>release-2.4.md</span>
                <small>3 KB</small>
              </button>
            </div>
          </div>
        </article>
        <article class="hx-msg">
          <span class="hx-avatar hx-avatar--pg" data-state="static" aria-hidden="true">
            <!-- penguin -->
          </span>
          <div class="hx-msg-body">
            <div class="hx-msg-meta">
              <span>Reviewer</span>
              <time>11:24</time>
            </div>
            <p>The breaking change is described correctly. One thing: the note should name the new header, <code class="hx-code-inline">Retry-After</code>. <span class="hx-mention">@builder</span> can you add that?</p>
          </div>
        </article>
      </div>
    </div>
    <div class="hx-chat-foot hx-chat-foot--team">
      <div class="hx-chat-foot-col">
        <div class="hx-chat-status" role="status">
          <span class="hx-mark" data-state="working" aria-hidden="true"></span>
          <span class="hx-chat-status-text">Reviewer is working · Checking release-2.4.md</span>
        </div>
        <div class="hx-composer">
          <div class="hx-composer-row">
            <div>
              <button type="button" class="hx-btn hx-btn--ghost hx-btn--icon" aria-label="Add a file, a photo or a camera picture" aria-haspopup="menu" aria-expanded="false">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
                  <path d="M8 3v10M3 8h10"></path>
                </svg>
              </button>
            </div>
            <textarea class="hx-composer-input" rows="2" aria-label="Message release … mention a bot with @" placeholder="Message release … mention a bot with @"></textarea>
          </div>
          <div class="hx-composer-tools">
            <span>Enter sends · Shift+Enter for a new line</span>
            <button type="button" class="hx-btn hx-btn--sm hx-composer-send" title="Enter sends · Shift+Enter for a new line">Send<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2L7.2 8.8M14 2L9.6 14l-2.4-5.2L2 6.4z"></path></svg></button>
          </div>
        </div>
      </div>
    </div>
  </div>
  ```

  The side panel:

  ```html
  <aside class="hx-shell-panel" aria-label="Side panel">
    <span class="hx-grip" role="separator" aria-orientation="vertical" aria-label="Resize side panel" aria-valuemin="320" aria-valuemax="560" aria-valuenow="360" tabindex="0"></span>
    <header class="hx-shell-head">
      <span class="hx-shell-title">Team details</span>
      <span></span>
      <button type="button" class="hx-btn hx-btn--ghost hx-btn--icon" aria-label="Close side panel">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
          <path d="M3 3l8 8M11 3l-8 8"></path>
        </svg>
      </button>
    </header>
    <div>
      <section>
        <h2 class="hx-section-title">Members</h2>
        <div>
          <span class="hx-avatar hx-avatar--pg" data-state="static" aria-hidden="true">
            <!-- penguin -->
          </span>
          <span>Builder</span>
          <span class="hx-state" data-state="working"><span class="hx-mark" data-state="working" aria-hidden="true"></span>working</span>
        </div>
        <div>
          <span class="hx-avatar hx-avatar--pg" data-state="static" aria-hidden="true">
            <!-- penguin -->
          </span>
          <span>Reviewer</span>
          <span class="hx-state" data-state="waiting"><span class="hx-mark" data-state="waiting" aria-hidden="true"></span>needs approval</span>
        </div>
        <div>
          <span class="hx-avatar hx-avatar--pg" data-state="static" aria-hidden="true">
            <!-- penguin -->
          </span>
          <span>Sam Example</span>
          <span>Owner</span>
        </div>
        <div>
          <button type="button" class="hx-btn hx-btn--outline hx-btn--sm">Add a bot</button>
        </div>
      </section>
      <section>
        <h2 class="hx-section-title">Rules</h2>
        <dl class="hx-dl hx-dl--end">
          <dt>Bots answer</dt>
          <dd>when mentioned</dd>
          <dt>Pause after</dt>
          <dd>10 bot messages</dd>
          <dt>Budget</dt>
          <dd>30 turns per hour</dd>
        </dl>
        <span class="hx-hint">A bot answers only when it is mentioned. After 10 bot messages in a row without you, the team pauses.</span>
      </section>
    </div>
  </aside>
  ```

## Bot chat – tool calls

- **Artifact version:** `1796075448-d896`
- **Issue:** #60
- **What shows:** As "Bot chat – working" (head, status line, composer and context meter unchanged), with a history that shows tool calls. Under a bot message stand tool lines (`hx-tool`) close below each other, without frame or surface: each line is a button with the state mark, the tool name (medium weight), the argument in mono (muted, shortened), on the right the state word with the duration and a chevron `›`. Three lines are collapsed and done ("Read", "Edit", "Terminal … done · 6.1 s"). The failed call "Terminal · npm test · failed · 8.4 s" carries the `blocked` mark and starts open: its chevron is turned down and below it the output lies in a terminal block (`hx-terminal`, mono on `code`): the command with the `$` prompt, a muted run line, a passing file with ✓ and a failing test with ✗. A second bot message shows inline code and a code block (`hx-code`) whose head holds the file name "src/limits.ts" on the left and the ghost button "Copied" on the right, the state just after a click on "Copy"; below it the last tool line "Edit · src/routes/public.ts · running" with the `working` mark.
- **Transitions:**
  - A tool line → opens or closes its output (`aria-expanded`, `data-open`)
  - "Copy" in the code block head → copies the file content and reads "Copied" for a moment
  - Composer, pickers and "Stop" → as in "Bot chat – working"

- **Copy:**

  | English                                                                                                                       | German                                                                                                                        |
  | ----------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
  | Builder                                                                                                                       | Builder                                                                                                                       |
  | working                                                                                                                       | arbeitet                                                                                                                      |
  | Open side panel (⌘.)                                                                                                          | Seitenleiste öffnen (⌘.)                                                                                                      |
  | Today                                                                                                                         | Heute                                                                                                                         |
  | You, 09:20                                                                                                                    | Du, 09:20                                                                                                                     |
  | Run the tests and fix what fails.                                                                                             | Führ die Tests aus und behebe, was fehlschlägt.                                                                               |
  | 09:20                                                                                                                         | 09:20                                                                                                                         |
  | On it. One test fails; I am fixing it.                                                                                        | Mache ich. Ein Test schlägt fehl; ich behebe ihn.                                                                             |
  | Read                                                                                                                          | Read                                                                                                                          |
  | src/limits.ts                                                                                                                 | src/limits.ts                                                                                                                 |
  | done                                                                                                                          | fertig                                                                                                                        |
  | ›                                                                                                                             | ›                                                                                                                             |
  | 86 lines                                                                                                                      | 86 Zeilen                                                                                                                     |
  | Terminal                                                                                                                      | Terminal                                                                                                                      |
  | npm test                                                                                                                      | npm test                                                                                                                      |
  | failed · 8.4 s                                                                                                                | fehlgeschlagen · 8,4 s                                                                                                        |
  | $                                                                                                                             | $                                                                                                                             |
  | RUN v2.1.4 ~/bots/builder                                                                                                     | RUN v2.1.4 ~/bots/builder                                                                                                     |
  | ✓ limits.test.ts (12 tests)                                                                                                   | ✓ limits.test.ts (12 tests)                                                                                                   |
  | ✗ limits.header.test.ts > sends Retry-After when over the limit                                                               | ✗ limits.header.test.ts > sends Retry-After when over the limit                                                               |
  | Tests 1 failed \| 12 passed (13)                                                                                              | Tests 1 failed \| 12 passed (13)                                                                                              |
  | Edit                                                                                                                          | Edit                                                                                                                          |
  | done · +4 −1                                                                                                                  | fertig · +4 −1                                                                                                                |
  | 4 lines added, 1 removed                                                                                                      | 4 Zeilen hinzugefügt, 1 entfernt                                                                                              |
  | done · 6.1 s                                                                                                                  | fertig · 6,1 s                                                                                                                |
  | ✓ limits.header.test.ts (1 test)                                                                                              | ✓ limits.header.test.ts (1 test)                                                                                              |
  | Tests 13 passed (13)                                                                                                          | Tests 13 passed (13)                                                                                                          |
  | 09:23                                                                                                                         | 09:23                                                                                                                         |
  | The 429 response had no                                                                                                       | Der 429-Antwort fehlte der                                                                                                    |
  | Retry-After                                                                                                                   | Retry-After                                                                                                                   |
  | header. This is the change:                                                                                                   | Header. Das ist die Änderung:                                                                                                 |
  | Copied                                                                                                                        | Kopiert                                                                                                                       |
  | if (count > limit) { res.setHeader("Retry-After", String(resetIn)); return res.status(429).json({ error: "rate_limited" }); } | if (count > limit) { res.setHeader("Retry-After", String(resetIn)); return res.status(429).json({ error: "rate_limited" }); } |
  | src/routes/public.ts                                                                                                          | src/routes/public.ts                                                                                                          |
  | running                                                                                                                       | läuft                                                                                                                         |
  | Waiting for the edit …                                                                                                        | Warte auf die Änderung …                                                                                                      |
  | Editing src/routes/public.ts                                                                                                  | Bearbeitet src/routes/public.ts                                                                                               |
  | 1 queued                                                                                                                      | 1 in der Warteschlange                                                                                                        |
  | Stop                                                                                                                          | Stoppen                                                                                                                       |
  | Add a file, a photo or a camera picture                                                                                       | Datei, Foto oder Kamerabild hinzufügen                                                                                        |
  | Message Builder … type / for commands and skills                                                                              | Nachricht an Builder … / für Befehle und Skills                                                                               |
  | Model · Claude Code, current Sonnet                                                                                           | Modell · Claude Code, aktuell Sonnet                                                                                          |
  | Sonnet                                                                                                                        | Sonnet                                                                                                                        |
  | ▾                                                                                                                             | ▾                                                                                                                             |
  | Effort, current Medium                                                                                                        | Effort, aktuell mittel                                                                                                        |
  | Effort medium                                                                                                                 | Effort mittel                                                                                                                 |
  | Permissions · Claude Code, current Auto-accept edits                                                                          | Rechte · Claude Code, aktuell Änderungen automatisch annehmen                                                                 |
  | Auto-accept edits                                                                                                             | Änderungen automatisch annehmen                                                                                               |
  | Enter sends · Shift+Enter for a new line                                                                                      | Enter sendet · Shift+Enter für eine neue Zeile                                                                                |
  | Send                                                                                                                          | Senden                                                                                                                        |
  | Context used: 38 %, 76k of 200k tokens. The session restarts at 60 %.                                                         | Kontext belegt: 38 %, 76k von 200k Tokens. Die Session startet bei 60 % neu.                                                  |
  | The session restarts at 60 % and hands over to itself.                                                                        | Die Session startet bei 60 % neu und übergibt an sich selbst.                                                                 |
  | Context 38 % · 76k / 200k                                                                                                     | Kontext 38 % · 76k / 200k                                                                                                     |
  | Navigation                                                                                                                    | Navigation                                                                                                                    |
  | pulk                                                                                                                          | pulk                                                                                                                          |
  | Collapse navigation (⌘B)                                                                                                      | Navigation einklappen (⌘B)                                                                                                    |
  | Search                                                                                                                        | Suchen                                                                                                                        |
  | ⌘                                                                                                                             | ⌘                                                                                                                             |
  | K                                                                                                                             | K                                                                                                                             |
  | Needs you: 4 waiting                                                                                                          | Braucht dich: 4 warten                                                                                                        |
  | Needs you, 4 waiting                                                                                                          | Braucht dich, 4 warten                                                                                                        |
  | Needs you                                                                                                                     | Braucht dich                                                                                                                  |
  | 4                                                                                                                             | 4                                                                                                                             |
  | Bots                                                                                                                          | Bots                                                                                                                          |
  | Reviewer, needs approval                                                                                                      | Reviewer, wartet auf Freigabe                                                                                                 |
  | Reviewer                                                                                                                      | Reviewer                                                                                                                      |
  | needs approval                                                                                                                | wartet auf Freigabe                                                                                                           |
  | Builder, working                                                                                                              | Builder, arbeitet                                                                                                             |
  | Researcher, has a question                                                                                                    | Researcher, hat eine Frage                                                                                                    |
  | Researcher                                                                                                                    | Researcher                                                                                                                    |
  | has a question                                                                                                                | hat eine Frage                                                                                                                |
  | Inbox, ready                                                                                                                  | Inbox, bereit                                                                                                                 |
  | Inbox                                                                                                                         | Inbox                                                                                                                         |
  | ready                                                                                                                         | bereit                                                                                                                        |
  | Deploy, blocked                                                                                                               | Deploy, blockiert                                                                                                             |
  | Deploy                                                                                                                        | Deploy                                                                                                                        |
  | blocked                                                                                                                       | blockiert                                                                                                                     |
  | New bot                                                                                                                       | Neuer Bot                                                                                                                     |
  | +                                                                                                                             | +                                                                                                                             |
  | Teams                                                                                                                         | Teams                                                                                                                         |
  | Team release                                                                                                                  | Team release                                                                                                                  |
  | Re                                                                                                                            | Re                                                                                                                            |
  | release                                                                                                                       | release                                                                                                                       |
  | Team docs                                                                                                                     | Team docs                                                                                                                     |
  | Do                                                                                                                            | Do                                                                                                                            |
  | docs                                                                                                                          | docs                                                                                                                          |
  | New team                                                                                                                      | Neues Team                                                                                                                    |
  | Sam Example, account menu                                                                                                     | Sam Example, Kontomenü                                                                                                        |
  | Sam Example                                                                                                                   | Sam Example                                                                                                                   |
  | @sam                                                                                                                          | @sam                                                                                                                          |

- **Markup:**

  ```html
  <div class="hx-shell-main">
    <header class="hx-shell-head">
      <span class="hx-avatar hx-avatar--pg" data-state="static" aria-hidden="true">
        <!-- penguin -->
      </span>
      <div class="hx-shell-heading">
        <h1 class="hx-shell-title">Builder</h1>
        <span class="hx-state" data-state="working"><span class="hx-mark" data-state="working" aria-hidden="true"></span>working</span>
      </div>
      <button type="button" class="hx-btn hx-btn--ghost hx-btn--icon" aria-label="Open side panel (⌘.)" title="Open side panel (⌘.)" aria-pressed="false">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
          <rect x="2" y="3" width="12" height="10" rx="2"></rect>
          <path d="M10 3v10"></path>
        </svg>
      </button>
    </header>
    <div class="hx-chat-list">
      <div class="hx-chat-col">
        <div class="hx-day" role="separator">Today</div>
        <article class="hx-msg--me" aria-label="You, 09:20">
          <div class="hx-bubble">Run the tests and fix what fails.</div>
          <time>09:20</time>
        </article>
        <article class="hx-msg">
          <span class="hx-avatar hx-avatar--pg" data-state="static" aria-hidden="true">
            <!-- penguin -->
          </span>
          <div class="hx-msg-body">
            <div class="hx-msg-meta">
              <span>Builder</span>
              <time>09:20</time>
            </div>
            <p>On it. One test fails; I am fixing it.</p>
            <div>
              <div class="hx-tool" data-open="false">
                <button type="button" class="hx-tool-head" aria-expanded="false">
                  <span class="hx-mark" data-state="done" aria-hidden="true"></span>
                  <span class="hx-tool-name">Read</span>
                  <span class="hx-tool-arg">src/limits.ts</span>
                  <span class="hx-tool-meta">done</span>
                  <span class="hx-tool-chevron" aria-hidden="true">›</span>
                </button>
                <pre class="hx-terminal">
                  <span class="t-muted">86 lines</span>
                </pre>
              </div>
              <div class="hx-tool" data-open="true">
                <button type="button" class="hx-tool-head" aria-expanded="true">
                  <span class="hx-mark" data-state="blocked" aria-hidden="true"></span>
                  <span class="hx-tool-name">Terminal</span>
                  <span class="hx-tool-arg">npm test</span>
                  <span class="hx-tool-meta">failed · 8.4 s</span>
                  <span class="hx-tool-chevron" aria-hidden="true">›</span>
                </button>
                <pre class="hx-terminal"><span class="t-prompt">$</span> npm test <span class="t-muted">RUN v2.1.4 ~/bots/builder</span> <span class="t-ok">✓ limits.test.ts (12 tests)</span> <span class="t-err">✗ limits.header.test.ts &gt; sends Retry-After when over the limit</span> <span class="t-muted">Tests 1 failed | 12 passed (13)</span></pre>
              </div>
              <div class="hx-tool" data-open="false">
                <button type="button" class="hx-tool-head" aria-expanded="false">
                  <span class="hx-mark" data-state="done" aria-hidden="true"></span>
                  <span class="hx-tool-name">Edit</span>
                  <span class="hx-tool-arg">src/limits.ts</span>
                  <span class="hx-tool-meta">done · +4 −1</span>
                  <span class="hx-tool-chevron" aria-hidden="true">›</span>
                </button>
                <pre class="hx-terminal">
                  <span class="t-muted">4 lines added, 1 removed</span>
                </pre>
              </div>
              <div class="hx-tool" data-open="false">
                <button type="button" class="hx-tool-head" aria-expanded="false">
                  <span class="hx-mark" data-state="done" aria-hidden="true"></span>
                  <span class="hx-tool-name">Terminal</span>
                  <span class="hx-tool-arg">npm test</span>
                  <span class="hx-tool-meta">done · 6.1 s</span>
                  <span class="hx-tool-chevron" aria-hidden="true">›</span>
                </button>
                <pre class="hx-terminal"><span class="t-prompt">$</span> npm test <span class="t-ok">✓ limits.test.ts (12 tests)</span> <span class="t-ok">✓ limits.header.test.ts (1 test)</span> <span class="t-muted">Tests 13 passed (13)</span></pre>
              </div>
            </div>
          </div>
        </article>
        <article class="hx-msg">
          <span class="hx-avatar hx-avatar--pg" data-state="static" aria-hidden="true">
            <!-- penguin -->
          </span>
          <div class="hx-msg-body">
            <div class="hx-msg-meta">
              <span>Builder</span>
              <time>09:23</time>
            </div>
            <p>The 429 response had no <code class="hx-code-inline">Retry-After</code> header. This is the change:</p>
            <div class="hx-code">
              <div class="hx-code-head">
                <span>src/limits.ts</span>
                <button type="button" class="hx-btn hx-btn--ghost hx-btn--sm" aria-live="polite">Copied</button>
              </div>
              <pre>if (count &gt; limit) { res.setHeader("Retry-After", String(resetIn)); return res.status(429).json({ error: "rate_limited" }); }</pre>
            </div>
            <div>
              <div class="hx-tool" data-open="false">
                <button type="button" class="hx-tool-head" aria-expanded="false">
                  <span class="hx-mark" data-state="working" aria-hidden="true"></span>
                  <span class="hx-tool-name">Edit</span>
                  <span class="hx-tool-arg">src/routes/public.ts</span>
                  <span class="hx-tool-meta">running</span>
                  <span class="hx-tool-chevron" aria-hidden="true">›</span>
                </button>
                <pre class="hx-terminal">
                  <span class="t-muted">Waiting for the edit …</span>
                </pre>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
    <div class="hx-chat-foot">
      <div class="hx-chat-foot-col">
        <div class="hx-chat-status" role="status">
          <span class="hx-mark" data-state="working" aria-hidden="true"></span>
          <span class="hx-chat-status-text">Editing src/routes/public.ts</span>
          <span class="hx-badge hx-badge--outline">1 queued</span>
          <button type="button" class="hx-btn hx-btn--outline hx-btn--sm"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><rect width="10" height="10" rx="2" fill="currentColor"></rect></svg>Stop</button>
        </div>
        <div class="hx-composer">
          <div class="hx-composer-row">
            <div>
              <button type="button" class="hx-btn hx-btn--ghost hx-btn--icon" aria-label="Add a file, a photo or a camera picture" aria-haspopup="menu" aria-expanded="false">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
                  <path d="M8 3v10M3 8h10"></path>
                </svg>
              </button>
            </div>
            <textarea class="hx-composer-input" rows="2" aria-label="Message Builder … type / for commands and skills" aria-autocomplete="list" placeholder="Message Builder … type / for commands and skills" value=""></textarea>
          </div>
          <div class="hx-composer-tools">
            <div class="hx-composer-bar">
              <div>
                <button type="button" class="hx-btn hx-btn--ghost hx-btn--sm hx-composer-pick" aria-haspopup="menu" aria-expanded="false" aria-label="Model · Claude Code, current Sonnet">
                  <span>Sonnet</span>
                  <span class="hx-composer-caret" aria-hidden="true">▾</span>
                </button>
              </div>
              <div>
                <button type="button" class="hx-btn hx-btn--ghost hx-btn--sm hx-composer-pick" aria-haspopup="menu" aria-expanded="false" aria-label="Effort, current Medium">
                  <span>Effort medium</span>
                  <span class="hx-composer-caret" aria-hidden="true">▾</span>
                </button>
              </div>
              <div>
                <button type="button" class="hx-btn hx-btn--ghost hx-btn--sm hx-composer-pick" aria-haspopup="menu" aria-expanded="false" aria-label="Permissions · Claude Code, current Auto-accept edits">
                  <span>Auto-accept edits</span>
                  <span class="hx-composer-caret" aria-hidden="true">▾</span>
                </button>
              </div>
            </div>
            <button type="button" class="hx-btn hx-btn--sm hx-composer-send" title="Enter sends · Shift+Enter for a new line">Send<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2L7.2 8.8M14 2L9.6 14l-2.4-5.2L2 6.4z"></path></svg></button>
          </div>
        </div>
        <div class="hx-composer-ctx" role="meter" aria-valuemin="0" aria-valuemax="100" aria-valuenow="38" aria-label="Context used: 38 %, 76k of 200k tokens. The session restarts at 60 %." title="The session restarts at 60 % and hands over to itself.">
          <span class="hx-meter" aria-hidden="true">
            <span class="hx-meter-fill"></span>
            <span class="hx-meter-limit"></span>
          </span>
          <span>Context 38 % · 76k / 200k</span>
        </div>
      </div>
    </div>
  </div>
  ```

## Devices

- **Desktop** (`data-device="desktop"`): as the states above. The navigation is open on the left; the side panel sits next to the chat and pushes it.
- **Tablet** (`data-device="tablet"`): the navigation is a rail of 56px (icons only; the words of the rows are hidden). The side panel lies over the chat instead of next to it. Every control, icon button and menu row is at least 44px high (touch rule G1 of the design system); the composer text field is 44px. The rest of the layout is as on the desktop.
- **Phone** (`data-device="mobile"`): the navigation is a drawer behind a menu button in the head. The side panel fills the screen. The composer is one row: `+`, a one-line text field ("Message Builder …", without the hint on `/`) and an icon-only "Send" button; below it the pickers and, inline at their end, a small context meter. Model and effort share one picker ("Sonnet · Medium"): it opens a menu "Model and effort" with a group per setting (Opus, Sonnet, Haiku; Low, Medium, High) and an outline button "Done" in a menu footer (`hx-menu-foot`), the board "Chat · Phone · Bot chat · Model and effort menu". Paddings shrink to 16px.
- **Tool calls on tablet and phone** (boards "Chat · Tablet · Bot chat · Tool calls" and "Chat · Phone · Bot chat · Tool calls"): the same lines and code block; the tool lines and "Copy" follow the touch rule G1 of the design system; a long argument is cut with an ellipsis.
