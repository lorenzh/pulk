---

title: Needs you screens
description: The screens of the "Needs you" page, exported from the Screens artifact, with layout, transitions, copy in English and German, and markup per state.
tags: [screens, ui, needs, design-system]
keywords: [needs you, need card, approval card, question, blocked, team paused, filter tabs, empty state, loading, error]
---

# Needs you

Status: current

The page "Needs you" collects everything that waits for you, from all bots and teams, oldest first: approvals, questions, blocked bots and paused teams. You can decide most of them right here; each entry disappears once it is answered, here or in the chat.

Entry points: the first row "Needs you" of the navigation (with the number of waiting entries), the page "Needs you" in the command menu (`⌘K`), and a notification.

The states below show the main region (`hx-shell-main`) of the app shell. The navigation on the left is the frame; the copy tables list the frame's rows after the region's rows. Template values (names, times, counts) are the screens' examples.

The German copy was translated by the exporter and is confirmed at Spec approval.

## Needs you – all

- **Artifact version:** `1795984361-438f`
- **Issue:** #60
- **What shows:** The head (56px, a fine line below) holds only the title "Needs you" on the left. Below it a centred page column (at most 760px). On top a line of tabs (`hx-tabs--line`) as filter: All, Approvals, Questions, Blocked, Teams, each with its count in small type; "All" is selected. Below them the list of four cards, oldest first. Each entry is a card (`hx-need`) with a top line (small avatar or team tile, name, state as mark plus word, the time, and on the right a small ghost icon button "Open chat with …" / "Open team release") and its content: "Deploy" (blocked) with the cause in one sentence; "Reviewer" (needs approval) with the approval sentence, the command in a code block and the actions "Approve" (primary), "Deny" (outline) and, on the right, the ghost "Always allow git push"; "Researcher" (has a question) with the question, two small outline buttons as suggested answers, and a reply row (text field and primary "Send"); the team "release" (paused) with one sentence and the outline button "Continue". Below the list a muted hint: "Oldest first. …".
- **Transitions:**
  - A filter tab → shows only that kind ("Needs you – approvals only" for "Approvals")
  - "Open chat with …" → the chat of that bot (area `chat`); "Open team release" → the team chat
  - "Approve" → "Needs you – just approved"; if the machine does not answer → "Needs you – approval could not be sent"
  - "Deny" → the card disappears; the bot continues without the command
  - "Always allow git push" → approves and allows the command from now on
  - A suggested answer → puts it into the reply field
  - Typing in the reply field → "Needs you – answering a question"; "Send" → sends the answer, the card disappears
  - "Continue" → the team goes on, the card disappears

- **Copy:**

  | English                                                                                              | German                                                                                                           |
  | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
  | Needs you                                                                                            | Braucht dich                                                                                                     |
  | Filter                                                                                               | Filter                                                                                                           |
  | All                                                                                                  | Alle                                                                                                             |
  | 4                                                                                                    | 4                                                                                                                |
  | Approvals                                                                                            | Freigaben                                                                                                        |
  | 1                                                                                                    | 1                                                                                                                |
  | Questions                                                                                            | Fragen                                                                                                           |
  | Blocked                                                                                              | Blockiert                                                                                                        |
  | Teams                                                                                                | Teams                                                                                                            |
  | Deploy is blocked                                                                                    | Deploy ist blockiert                                                                                             |
  | Deploy                                                                                               | Deploy                                                                                                           |
  | blocked                                                                                              | blockiert                                                                                                        |
  | 08:12                                                                                                | 08:12                                                                                                            |
  | Open chat with Deploy                                                                                | Chat mit Deploy öffnen                                                                                           |
  | The deploy key for production expired yesterday. I cannot continue the release until it is replaced. | Der Deploy-Key für Produktion ist gestern abgelaufen. Ich kann das Release erst fortsetzen, wenn er ersetzt ist. |
  | Reviewer asks for approval                                                                           | Reviewer bittet um Freigabe                                                                                      |
  | Reviewer                                                                                             | Reviewer                                                                                                         |
  | needs approval                                                                                       | wartet auf Freigabe                                                                                              |
  | 10:06                                                                                                | 10:06                                                                                                            |
  | Open chat with Reviewer                                                                              | Chat mit Reviewer öffnen                                                                                         |
  | Push the branch with the review fixes to the remote.                                                 | Den Branch mit den Review-Korrekturen zum Remote pushen.                                                         |
  | $                                                                                                    | $                                                                                                                |
  | git push origin review/rate-limit                                                                    | git push origin review/rate-limit                                                                                |
  | Approve                                                                                              | Erlauben                                                                                                         |
  | Deny                                                                                                 | Ablehnen                                                                                                         |
  | Always allow git push                                                                                | git push immer erlauben                                                                                          |
  | Researcher asks a question                                                                           | Researcher hat eine Frage                                                                                        |
  | Researcher                                                                                           | Researcher                                                                                                       |
  | has a question                                                                                       | hat eine Frage                                                                                                   |
  | 10:31                                                                                                | 10:31                                                                                                            |
  | Open chat with Researcher                                                                            | Chat mit Researcher öffnen                                                                                       |
  | Should the comparison cover only open-source harnesses, or the paid ones too?                        | Soll der Vergleich nur Open-Source-Harnesses abdecken oder auch die kostenpflichtigen?                           |
  | Suggested answers                                                                                    | Antwortvorschläge                                                                                                |
  | Only open-source                                                                                     | Nur Open Source                                                                                                  |
  | Include the paid ones                                                                                | Kostenpflichtige einbeziehen                                                                                     |
  | Answer Researcher                                                                                    | Researcher antworten                                                                                             |
  | Answer Researcher …                                                                                  | Researcher antworten …                                                                                           |
  | Send                                                                                                 | Senden                                                                                                           |
  | Team release is paused                                                                               | Team release ist pausiert                                                                                        |
  | Re                                                                                                   | Re                                                                                                               |
  | release                                                                                              | release                                                                                                          |
  | paused                                                                                               | pausiert                                                                                                         |
  | 11:40                                                                                                | 11:40                                                                                                            |
  | Open team release                                                                                    | Team release öffnen                                                                                              |
  | 10 bot messages in a row without you. Builder and Reviewer wait until you answer or continue.        | 10 Bot-Nachrichten in Folge ohne dich. Builder und Reviewer warten, bis du antwortest oder fortsetzt.            |
  | Continue                                                                                             | Fortsetzen                                                                                                       |
  | Oldest first. Each entry disappears once you have answered it, here or in the chat.                  | Älteste zuerst. Jeder Eintrag verschwindet, sobald du ihn beantwortet hast, hier oder im Chat.                   |
  | Navigation                                                                                           | Navigation                                                                                                       |
  | pulk                                                                                                 | pulk                                                                                                             |
  | Collapse navigation (⌘B)                                                                             | Navigation einklappen (⌘B)                                                                                       |
  | Search                                                                                               | Suchen                                                                                                           |
  | ⌘                                                                                                    | ⌘                                                                                                                |
  | K                                                                                                    | K                                                                                                                |
  | Needs you: 4 waiting                                                                                 | Braucht dich: 4 warten                                                                                           |
  | Needs you, 4 waiting                                                                                 | Braucht dich, 4 warten                                                                                           |
  | Bots                                                                                                 | Bots                                                                                                             |
  | Reviewer, needs approval                                                                             | Reviewer, wartet auf Freigabe                                                                                    |
  | Builder, working                                                                                     | Builder, arbeitet                                                                                                |
  | Builder                                                                                              | Builder                                                                                                          |
  | working                                                                                              | arbeitet                                                                                                         |
  | Researcher, has a question                                                                           | Researcher, hat eine Frage                                                                                       |
  | Inbox, ready                                                                                         | Inbox, bereit                                                                                                    |
  | Inbox                                                                                                | Inbox                                                                                                            |
  | ready                                                                                                | bereit                                                                                                           |
  | Deploy, blocked                                                                                      | Deploy, blockiert                                                                                                |
  | New bot                                                                                              | Neuer Bot                                                                                                        |
  | +                                                                                                    | +                                                                                                                |
  | Team release                                                                                         | Team release                                                                                                     |
  | Team docs                                                                                            | Team docs                                                                                                        |
  | Do                                                                                                   | Do                                                                                                               |
  | docs                                                                                                 | docs                                                                                                             |
  | New team                                                                                             | Neues Team                                                                                                       |
  | Sam Example, account menu                                                                            | Sam Example, Kontomenü                                                                                           |
  | Sam Example                                                                                          | Sam Example                                                                                                      |
  | @sam                                                                                                 | @sam                                                                                                             |

- **Markup:**

  ```html
  <div class="hx-shell-main">
    <header class="hx-shell-head">
      <div class="hx-shell-heading">
        <h1 class="hx-shell-title">Needs you</h1>
      </div>
    </header>
    <div class="hx-page-scroll">
      <div class="hx-page-col hx-page-col--needs">
        <div class="hx-tabs hx-tabs--line hx-need-tabs" role="tablist" aria-label="Filter">
          <button type="button" role="tab" class="hx-tab" aria-selected="true">All<small>4</small></button>
          <button type="button" role="tab" class="hx-tab" aria-selected="false">Approvals<small>1</small></button>
          <button type="button" role="tab" class="hx-tab" aria-selected="false">Questions<small>1</small></button>
          <button type="button" role="tab" class="hx-tab" aria-selected="false">Blocked<small>1</small></button>
          <button type="button" role="tab" class="hx-tab" aria-selected="false">Teams<small>1</small></button>
        </div>
        <div class="hx-need-list">
          <article class="hx-need" aria-label="Deploy is blocked">
            <div class="hx-need-top">
              <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
                <!-- penguin -->
              </span>
              <span class="hx-need-who">Deploy</span>
              <span class="hx-state" data-state="blocked"><span class="hx-mark" data-state="blocked" aria-hidden="true"></span>blocked</span>
              <time class="hx-need-time">08:12</time>
              <button type="button" class="hx-btn hx-btn--ghost hx-btn--icon hx-btn--sm" aria-label="Open chat with Deploy" title="Open chat with Deploy">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M4.5 3l3 3-3 3"></path>
                </svg>
              </button>
            </div>
            <p class="hx-need-text">The deploy key for production expired yesterday. I cannot continue the release until it is replaced.</p>
          </article>
          <article class="hx-need" aria-label="Reviewer asks for approval">
            <div class="hx-need-top">
              <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
                <!-- penguin -->
              </span>
              <span class="hx-need-who">Reviewer</span>
              <span class="hx-state" data-state="waiting"><span class="hx-mark" data-state="waiting" aria-hidden="true"></span>needs approval</span>
              <time class="hx-need-time">10:06</time>
              <button type="button" class="hx-btn hx-btn--ghost hx-btn--icon hx-btn--sm" aria-label="Open chat with Reviewer" title="Open chat with Reviewer">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M4.5 3l3 3-3 3"></path>
                </svg>
              </button>
            </div>
            <p class="hx-approval-text">Push the branch with the review fixes to the remote.</p>
            <div class="hx-code">
              <pre><span class="t-prompt">$</span> git push origin review/rate-limit</pre>
            </div>
            <div class="hx-approval-actions">
              <button type="button" class="hx-btn">Approve</button>
              <button type="button" class="hx-btn hx-btn--outline">Deny</button>
              <button type="button" class="hx-btn hx-btn--ghost hx-approval-always">Always allow git push</button>
            </div>
          </article>
          <article class="hx-need" aria-label="Researcher asks a question">
            <div class="hx-need-top">
              <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
                <!-- penguin -->
              </span>
              <span class="hx-need-who">Researcher</span>
              <span class="hx-state" data-state="waiting"><span class="hx-mark" data-state="waiting" aria-hidden="true"></span>has a question</span>
              <time class="hx-need-time">10:31</time>
              <button type="button" class="hx-btn hx-btn--ghost hx-btn--icon hx-btn--sm" aria-label="Open chat with Researcher" title="Open chat with Researcher">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M4.5 3l3 3-3 3"></path>
                </svg>
              </button>
            </div>
            <p class="hx-need-text">Should the comparison cover only open-source harnesses, or the paid ones too?</p>
            <div class="hx-chips" aria-label="Suggested answers">
              <button type="button" class="hx-btn hx-btn--outline hx-btn--sm">Only open-source</button>
              <button type="button" class="hx-btn hx-btn--outline hx-btn--sm">Include the paid ones</button>
            </div>
            <div class="hx-need-reply">
              <input class="hx-input" aria-label="Answer Researcher" placeholder="Answer Researcher …" value="">
              <button type="button" class="hx-btn">Send</button>
            </div>
          </article>
          <article class="hx-need" aria-label="Team release is paused">
            <div class="hx-need-top">
              <span class="hx-team-tile" aria-hidden="true">Re</span>
              <span class="hx-need-who">release</span>
              <span class="hx-state" data-state="idle"><span class="hx-mark" data-state="idle" aria-hidden="true"></span>paused</span>
              <time class="hx-need-time">11:40</time>
              <button type="button" class="hx-btn hx-btn--ghost hx-btn--icon hx-btn--sm" aria-label="Open team release" title="Open team release">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M4.5 3l3 3-3 3"></path>
                </svg>
              </button>
            </div>
            <p class="hx-need-text">10 bot messages in a row without you. Builder and Reviewer wait until you answer or continue.</p>
            <div class="hx-need-actions">
              <button type="button" class="hx-btn hx-btn--outline">Continue</button>
            </div>
          </article>
        </div>
        <p class="hx-hint">Oldest first. Each entry disappears once you have answered it, here or in the chat.</p>
      </div>
    </div>
  </div>
  ```

## Needs you – approvals only

- **Artifact version:** `1795984361-438f`
- **Issue:** #60
- **What shows:** As "Needs you – all", with the tab "Approvals" selected: the list holds only the approval card of "Reviewer".
- **Transitions:**
  - "All" → "Needs you – all"
  - "Approve", "Deny", "Always allow git push" → as in "Needs you – all"

- **Copy:**

  | English                                                                             | German                                                                                         |
  | ----------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
  | Needs you                                                                           | Braucht dich                                                                                   |
  | Filter                                                                              | Filter                                                                                         |
  | All                                                                                 | Alle                                                                                           |
  | 4                                                                                   | 4                                                                                              |
  | Approvals                                                                           | Freigaben                                                                                      |
  | 1                                                                                   | 1                                                                                              |
  | Questions                                                                           | Fragen                                                                                         |
  | Blocked                                                                             | Blockiert                                                                                      |
  | Teams                                                                               | Teams                                                                                          |
  | Reviewer asks for approval                                                          | Reviewer bittet um Freigabe                                                                    |
  | Reviewer                                                                            | Reviewer                                                                                       |
  | needs approval                                                                      | wartet auf Freigabe                                                                            |
  | 10:06                                                                               | 10:06                                                                                          |
  | Open chat with Reviewer                                                             | Chat mit Reviewer öffnen                                                                       |
  | Push the branch with the review fixes to the remote.                                | Den Branch mit den Review-Korrekturen zum Remote pushen.                                       |
  | $                                                                                   | $                                                                                              |
  | git push origin review/rate-limit                                                   | git push origin review/rate-limit                                                              |
  | Approve                                                                             | Erlauben                                                                                       |
  | Deny                                                                                | Ablehnen                                                                                       |
  | Always allow git push                                                               | git push immer erlauben                                                                        |
  | Oldest first. Each entry disappears once you have answered it, here or in the chat. | Älteste zuerst. Jeder Eintrag verschwindet, sobald du ihn beantwortet hast, hier oder im Chat. |
  | Navigation                                                                          | Navigation                                                                                     |
  | pulk                                                                                | pulk                                                                                           |
  | Collapse navigation (⌘B)                                                            | Navigation einklappen (⌘B)                                                                     |
  | Search                                                                              | Suchen                                                                                         |
  | ⌘                                                                                   | ⌘                                                                                              |
  | K                                                                                   | K                                                                                              |
  | Needs you: 4 waiting                                                                | Braucht dich: 4 warten                                                                         |
  | Needs you, 4 waiting                                                                | Braucht dich, 4 warten                                                                         |
  | Bots                                                                                | Bots                                                                                           |
  | Reviewer, needs approval                                                            | Reviewer, wartet auf Freigabe                                                                  |
  | Builder, working                                                                    | Builder, arbeitet                                                                              |
  | Builder                                                                             | Builder                                                                                        |
  | working                                                                             | arbeitet                                                                                       |
  | Researcher, has a question                                                          | Researcher, hat eine Frage                                                                     |
  | Researcher                                                                          | Researcher                                                                                     |
  | has a question                                                                      | hat eine Frage                                                                                 |
  | Inbox, ready                                                                        | Inbox, bereit                                                                                  |
  | Inbox                                                                               | Inbox                                                                                          |
  | ready                                                                               | bereit                                                                                         |
  | Deploy, blocked                                                                     | Deploy, blockiert                                                                              |
  | Deploy                                                                              | Deploy                                                                                         |
  | blocked                                                                             | blockiert                                                                                      |
  | New bot                                                                             | Neuer Bot                                                                                      |
  | +                                                                                   | +                                                                                              |
  | Team release                                                                        | Team release                                                                                   |
  | Re                                                                                  | Re                                                                                             |
  | release                                                                             | release                                                                                        |
  | Team docs                                                                           | Team docs                                                                                      |
  | Do                                                                                  | Do                                                                                             |
  | docs                                                                                | docs                                                                                           |
  | New team                                                                            | Neues Team                                                                                     |
  | Sam Example, account menu                                                           | Sam Example, Kontomenü                                                                         |
  | Sam Example                                                                         | Sam Example                                                                                    |
  | @sam                                                                                | @sam                                                                                           |

- **Markup:**

  ```html
  <div class="hx-shell-main">
    <header class="hx-shell-head">
      <div class="hx-shell-heading">
        <h1 class="hx-shell-title">Needs you</h1>
      </div>
    </header>
    <div class="hx-page-scroll">
      <div class="hx-page-col hx-page-col--needs">
        <div class="hx-tabs hx-tabs--line hx-need-tabs" role="tablist" aria-label="Filter">
          <button type="button" role="tab" class="hx-tab" aria-selected="false">All<small>4</small></button>
          <button type="button" role="tab" class="hx-tab" aria-selected="true">Approvals<small>1</small></button>
          <button type="button" role="tab" class="hx-tab" aria-selected="false">Questions<small>1</small></button>
          <button type="button" role="tab" class="hx-tab" aria-selected="false">Blocked<small>1</small></button>
          <button type="button" role="tab" class="hx-tab" aria-selected="false">Teams<small>1</small></button>
        </div>
        <div class="hx-need-list">
          <article class="hx-need" aria-label="Reviewer asks for approval">
            <div class="hx-need-top">
              <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
                <!-- penguin -->
              </span>
              <span class="hx-need-who">Reviewer</span>
              <span class="hx-state" data-state="waiting"><span class="hx-mark" data-state="waiting" aria-hidden="true"></span>needs approval</span>
              <time class="hx-need-time">10:06</time>
              <button type="button" class="hx-btn hx-btn--ghost hx-btn--icon hx-btn--sm" aria-label="Open chat with Reviewer" title="Open chat with Reviewer">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M4.5 3l3 3-3 3"></path>
                </svg>
              </button>
            </div>
            <p class="hx-approval-text">Push the branch with the review fixes to the remote.</p>
            <div class="hx-code">
              <pre><span class="t-prompt">$</span> git push origin review/rate-limit</pre>
            </div>
            <div class="hx-approval-actions">
              <button type="button" class="hx-btn">Approve</button>
              <button type="button" class="hx-btn hx-btn--outline">Deny</button>
              <button type="button" class="hx-btn hx-btn--ghost hx-approval-always">Always allow git push</button>
            </div>
          </article>
        </div>
        <p class="hx-hint">Oldest first. Each entry disappears once you have answered it, here or in the chat.</p>
      </div>
    </div>
  </div>
  ```

## Needs you – answering a question

- **Artifact version:** `1795984361-438f`
- **Issue:** #60
- **What shows:** As "Needs you – all", with an answer typed into the reply field of "Researcher": "Include the paid ones, but mark them.".
- **Transitions:**
  - "Send" or `Enter` → sends the answer; the card disappears and the counts go down

- **Copy:**

  | English                                                                                              | German                                                                                                           |
  | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
  | Needs you                                                                                            | Braucht dich                                                                                                     |
  | Filter                                                                                               | Filter                                                                                                           |
  | All                                                                                                  | Alle                                                                                                             |
  | 4                                                                                                    | 4                                                                                                                |
  | Approvals                                                                                            | Freigaben                                                                                                        |
  | 1                                                                                                    | 1                                                                                                                |
  | Questions                                                                                            | Fragen                                                                                                           |
  | Blocked                                                                                              | Blockiert                                                                                                        |
  | Teams                                                                                                | Teams                                                                                                            |
  | Deploy is blocked                                                                                    | Deploy ist blockiert                                                                                             |
  | Deploy                                                                                               | Deploy                                                                                                           |
  | blocked                                                                                              | blockiert                                                                                                        |
  | 08:12                                                                                                | 08:12                                                                                                            |
  | Open chat with Deploy                                                                                | Chat mit Deploy öffnen                                                                                           |
  | The deploy key for production expired yesterday. I cannot continue the release until it is replaced. | Der Deploy-Key für Produktion ist gestern abgelaufen. Ich kann das Release erst fortsetzen, wenn er ersetzt ist. |
  | Reviewer asks for approval                                                                           | Reviewer bittet um Freigabe                                                                                      |
  | Reviewer                                                                                             | Reviewer                                                                                                         |
  | needs approval                                                                                       | wartet auf Freigabe                                                                                              |
  | 10:06                                                                                                | 10:06                                                                                                            |
  | Open chat with Reviewer                                                                              | Chat mit Reviewer öffnen                                                                                         |
  | Push the branch with the review fixes to the remote.                                                 | Den Branch mit den Review-Korrekturen zum Remote pushen.                                                         |
  | $                                                                                                    | $                                                                                                                |
  | git push origin review/rate-limit                                                                    | git push origin review/rate-limit                                                                                |
  | Approve                                                                                              | Erlauben                                                                                                         |
  | Deny                                                                                                 | Ablehnen                                                                                                         |
  | Always allow git push                                                                                | git push immer erlauben                                                                                          |
  | Researcher asks a question                                                                           | Researcher hat eine Frage                                                                                        |
  | Researcher                                                                                           | Researcher                                                                                                       |
  | has a question                                                                                       | hat eine Frage                                                                                                   |
  | 10:31                                                                                                | 10:31                                                                                                            |
  | Open chat with Researcher                                                                            | Chat mit Researcher öffnen                                                                                       |
  | Should the comparison cover only open-source harnesses, or the paid ones too?                        | Soll der Vergleich nur Open-Source-Harnesses abdecken oder auch die kostenpflichtigen?                           |
  | Suggested answers                                                                                    | Antwortvorschläge                                                                                                |
  | Only open-source                                                                                     | Nur Open Source                                                                                                  |
  | Include the paid ones                                                                                | Kostenpflichtige einbeziehen                                                                                     |
  | Answer Researcher                                                                                    | Researcher antworten                                                                                             |
  | Answer Researcher …                                                                                  | Researcher antworten …                                                                                           |
  | Send                                                                                                 | Senden                                                                                                           |
  | Team release is paused                                                                               | Team release ist pausiert                                                                                        |
  | Re                                                                                                   | Re                                                                                                               |
  | release                                                                                              | release                                                                                                          |
  | paused                                                                                               | pausiert                                                                                                         |
  | 11:40                                                                                                | 11:40                                                                                                            |
  | Open team release                                                                                    | Team release öffnen                                                                                              |
  | 10 bot messages in a row without you. Builder and Reviewer wait until you answer or continue.        | 10 Bot-Nachrichten in Folge ohne dich. Builder und Reviewer warten, bis du antwortest oder fortsetzt.            |
  | Continue                                                                                             | Fortsetzen                                                                                                       |
  | Oldest first. Each entry disappears once you have answered it, here or in the chat.                  | Älteste zuerst. Jeder Eintrag verschwindet, sobald du ihn beantwortet hast, hier oder im Chat.                   |
  | Include the paid ones, but mark them.                                                                | Kostenpflichtige einbeziehen, aber kennzeichnen.                                                                 |
  | Navigation                                                                                           | Navigation                                                                                                       |
  | pulk                                                                                                 | pulk                                                                                                             |
  | Collapse navigation (⌘B)                                                                             | Navigation einklappen (⌘B)                                                                                       |
  | Search                                                                                               | Suchen                                                                                                           |
  | ⌘                                                                                                    | ⌘                                                                                                                |
  | K                                                                                                    | K                                                                                                                |
  | Needs you: 4 waiting                                                                                 | Braucht dich: 4 warten                                                                                           |
  | Needs you, 4 waiting                                                                                 | Braucht dich, 4 warten                                                                                           |
  | Bots                                                                                                 | Bots                                                                                                             |
  | Reviewer, needs approval                                                                             | Reviewer, wartet auf Freigabe                                                                                    |
  | Builder, working                                                                                     | Builder, arbeitet                                                                                                |
  | Builder                                                                                              | Builder                                                                                                          |
  | working                                                                                              | arbeitet                                                                                                         |
  | Researcher, has a question                                                                           | Researcher, hat eine Frage                                                                                       |
  | Inbox, ready                                                                                         | Inbox, bereit                                                                                                    |
  | Inbox                                                                                                | Inbox                                                                                                            |
  | ready                                                                                                | bereit                                                                                                           |
  | Deploy, blocked                                                                                      | Deploy, blockiert                                                                                                |
  | New bot                                                                                              | Neuer Bot                                                                                                        |
  | +                                                                                                    | +                                                                                                                |
  | Team release                                                                                         | Team release                                                                                                     |
  | Team docs                                                                                            | Team docs                                                                                                        |
  | Do                                                                                                   | Do                                                                                                               |
  | docs                                                                                                 | docs                                                                                                             |
  | New team                                                                                             | Neues Team                                                                                                       |
  | Sam Example, account menu                                                                            | Sam Example, Kontomenü                                                                                           |
  | Sam Example                                                                                          | Sam Example                                                                                                      |
  | @sam                                                                                                 | @sam                                                                                                             |

- **Markup:**

  ```html
  <div class="hx-shell-main">
    <header class="hx-shell-head">
      <div class="hx-shell-heading">
        <h1 class="hx-shell-title">Needs you</h1>
      </div>
    </header>
    <div class="hx-page-scroll">
      <div class="hx-page-col hx-page-col--needs">
        <div class="hx-tabs hx-tabs--line hx-need-tabs" role="tablist" aria-label="Filter">
          <button type="button" role="tab" class="hx-tab" aria-selected="true">All<small>4</small></button>
          <button type="button" role="tab" class="hx-tab" aria-selected="false">Approvals<small>1</small></button>
          <button type="button" role="tab" class="hx-tab" aria-selected="false">Questions<small>1</small></button>
          <button type="button" role="tab" class="hx-tab" aria-selected="false">Blocked<small>1</small></button>
          <button type="button" role="tab" class="hx-tab" aria-selected="false">Teams<small>1</small></button>
        </div>
        <div class="hx-need-list">
          <article class="hx-need" aria-label="Deploy is blocked">
            <div class="hx-need-top">
              <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
                <!-- penguin -->
              </span>
              <span class="hx-need-who">Deploy</span>
              <span class="hx-state" data-state="blocked"><span class="hx-mark" data-state="blocked" aria-hidden="true"></span>blocked</span>
              <time class="hx-need-time">08:12</time>
              <button type="button" class="hx-btn hx-btn--ghost hx-btn--icon hx-btn--sm" aria-label="Open chat with Deploy" title="Open chat with Deploy">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M4.5 3l3 3-3 3"></path>
                </svg>
              </button>
            </div>
            <p class="hx-need-text">The deploy key for production expired yesterday. I cannot continue the release until it is replaced.</p>
          </article>
          <article class="hx-need" aria-label="Reviewer asks for approval">
            <div class="hx-need-top">
              <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
                <!-- penguin -->
              </span>
              <span class="hx-need-who">Reviewer</span>
              <span class="hx-state" data-state="waiting"><span class="hx-mark" data-state="waiting" aria-hidden="true"></span>needs approval</span>
              <time class="hx-need-time">10:06</time>
              <button type="button" class="hx-btn hx-btn--ghost hx-btn--icon hx-btn--sm" aria-label="Open chat with Reviewer" title="Open chat with Reviewer">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M4.5 3l3 3-3 3"></path>
                </svg>
              </button>
            </div>
            <p class="hx-approval-text">Push the branch with the review fixes to the remote.</p>
            <div class="hx-code">
              <pre><span class="t-prompt">$</span> git push origin review/rate-limit</pre>
            </div>
            <div class="hx-approval-actions">
              <button type="button" class="hx-btn">Approve</button>
              <button type="button" class="hx-btn hx-btn--outline">Deny</button>
              <button type="button" class="hx-btn hx-btn--ghost hx-approval-always">Always allow git push</button>
            </div>
          </article>
          <article class="hx-need" aria-label="Researcher asks a question">
            <div class="hx-need-top">
              <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
                <!-- penguin -->
              </span>
              <span class="hx-need-who">Researcher</span>
              <span class="hx-state" data-state="waiting"><span class="hx-mark" data-state="waiting" aria-hidden="true"></span>has a question</span>
              <time class="hx-need-time">10:31</time>
              <button type="button" class="hx-btn hx-btn--ghost hx-btn--icon hx-btn--sm" aria-label="Open chat with Researcher" title="Open chat with Researcher">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M4.5 3l3 3-3 3"></path>
                </svg>
              </button>
            </div>
            <p class="hx-need-text">Should the comparison cover only open-source harnesses, or the paid ones too?</p>
            <div class="hx-chips" aria-label="Suggested answers">
              <button type="button" class="hx-btn hx-btn--outline hx-btn--sm">Only open-source</button>
              <button type="button" class="hx-btn hx-btn--outline hx-btn--sm">Include the paid ones</button>
            </div>
            <div class="hx-need-reply">
              <input class="hx-input" aria-label="Answer Researcher" placeholder="Answer Researcher …" value="Include the paid ones, but mark them.">
              <button type="button" class="hx-btn">Send</button>
            </div>
          </article>
          <article class="hx-need" aria-label="Team release is paused">
            <div class="hx-need-top">
              <span class="hx-team-tile" aria-hidden="true">Re</span>
              <span class="hx-need-who">release</span>
              <span class="hx-state" data-state="idle"><span class="hx-mark" data-state="idle" aria-hidden="true"></span>paused</span>
              <time class="hx-need-time">11:40</time>
              <button type="button" class="hx-btn hx-btn--ghost hx-btn--icon hx-btn--sm" aria-label="Open team release" title="Open team release">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M4.5 3l3 3-3 3"></path>
                </svg>
              </button>
            </div>
            <p class="hx-need-text">10 bot messages in a row without you. Builder and Reviewer wait until you answer or continue.</p>
            <div class="hx-need-actions">
              <button type="button" class="hx-btn hx-btn--outline">Continue</button>
            </div>
          </article>
        </div>
        <p class="hx-hint">Oldest first. Each entry disappears once you have answered it, here or in the chat.</p>
      </div>
    </div>
  </div>
  ```

## Needs you – just approved

- **Artifact version:** `1795984361-438f`
- **Issue:** #60
- **What shows:** As "Needs you – all" after "Approve" on the card of "Reviewer": the counts are "All 3" and "Approvals 0", and in place of the card a single done line (`hx-need-done`, a dashed box with a `done` mark): "You approved `git push` for Reviewer. It continues.", the command in inline code.
- **Transitions:**
  - The done line stays until the page is left or reloaded
  - The other cards → as in "Needs you – all"

- **Copy:**

  | English                                                                                              | German                                                                                                           |
  | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
  | Needs you                                                                                            | Braucht dich                                                                                                     |
  | Filter                                                                                               | Filter                                                                                                           |
  | All                                                                                                  | Alle                                                                                                             |
  | 3                                                                                                    | 3                                                                                                                |
  | Approvals                                                                                            | Freigaben                                                                                                        |
  | 0                                                                                                    | 0                                                                                                                |
  | Questions                                                                                            | Fragen                                                                                                           |
  | 1                                                                                                    | 1                                                                                                                |
  | Blocked                                                                                              | Blockiert                                                                                                        |
  | Teams                                                                                                | Teams                                                                                                            |
  | Deploy is blocked                                                                                    | Deploy ist blockiert                                                                                             |
  | Deploy                                                                                               | Deploy                                                                                                           |
  | blocked                                                                                              | blockiert                                                                                                        |
  | 08:12                                                                                                | 08:12                                                                                                            |
  | Open chat with Deploy                                                                                | Chat mit Deploy öffnen                                                                                           |
  | The deploy key for production expired yesterday. I cannot continue the release until it is replaced. | Der Deploy-Key für Produktion ist gestern abgelaufen. Ich kann das Release erst fortsetzen, wenn er ersetzt ist. |
  | You approved                                                                                         | Du hast                                                                                                          |
  | git push                                                                                             | git push                                                                                                         |
  | for Reviewer. It continues.                                                                          | für Reviewer erlaubt. Er macht weiter.                                                                           |
  | Researcher asks a question                                                                           | Researcher hat eine Frage                                                                                        |
  | Researcher                                                                                           | Researcher                                                                                                       |
  | has a question                                                                                       | hat eine Frage                                                                                                   |
  | 10:31                                                                                                | 10:31                                                                                                            |
  | Open chat with Researcher                                                                            | Chat mit Researcher öffnen                                                                                       |
  | Should the comparison cover only open-source harnesses, or the paid ones too?                        | Soll der Vergleich nur Open-Source-Harnesses abdecken oder auch die kostenpflichtigen?                           |
  | Suggested answers                                                                                    | Antwortvorschläge                                                                                                |
  | Only open-source                                                                                     | Nur Open Source                                                                                                  |
  | Include the paid ones                                                                                | Kostenpflichtige einbeziehen                                                                                     |
  | Answer Researcher                                                                                    | Researcher antworten                                                                                             |
  | Answer Researcher …                                                                                  | Researcher antworten …                                                                                           |
  | Send                                                                                                 | Senden                                                                                                           |
  | Team release is paused                                                                               | Team release ist pausiert                                                                                        |
  | Re                                                                                                   | Re                                                                                                               |
  | release                                                                                              | release                                                                                                          |
  | paused                                                                                               | pausiert                                                                                                         |
  | 11:40                                                                                                | 11:40                                                                                                            |
  | Open team release                                                                                    | Team release öffnen                                                                                              |
  | 10 bot messages in a row without you. Builder and Reviewer wait until you answer or continue.        | 10 Bot-Nachrichten in Folge ohne dich. Builder und Reviewer warten, bis du antwortest oder fortsetzt.            |
  | Continue                                                                                             | Fortsetzen                                                                                                       |
  | Oldest first. Each entry disappears once you have answered it, here or in the chat.                  | Älteste zuerst. Jeder Eintrag verschwindet, sobald du ihn beantwortet hast, hier oder im Chat.                   |
  | Navigation                                                                                           | Navigation                                                                                                       |
  | pulk                                                                                                 | pulk                                                                                                             |
  | Collapse navigation (⌘B)                                                                             | Navigation einklappen (⌘B)                                                                                       |
  | Search                                                                                               | Suchen                                                                                                           |
  | ⌘                                                                                                    | ⌘                                                                                                                |
  | K                                                                                                    | K                                                                                                                |
  | Needs you: 3 waiting                                                                                 | Braucht dich: 3 warten                                                                                           |
  | Needs you, 3 waiting                                                                                 | Braucht dich, 3 warten                                                                                           |
  | Bots                                                                                                 | Bots                                                                                                             |
  | Reviewer, working                                                                                    | Reviewer, arbeitet                                                                                               |
  | Reviewer                                                                                             | Reviewer                                                                                                         |
  | working                                                                                              | arbeitet                                                                                                         |
  | Builder, working                                                                                     | Builder, arbeitet                                                                                                |
  | Builder                                                                                              | Builder                                                                                                          |
  | Researcher, has a question                                                                           | Researcher, hat eine Frage                                                                                       |
  | Inbox, ready                                                                                         | Inbox, bereit                                                                                                    |
  | Inbox                                                                                                | Inbox                                                                                                            |
  | ready                                                                                                | bereit                                                                                                           |
  | Deploy, blocked                                                                                      | Deploy, blockiert                                                                                                |
  | New bot                                                                                              | Neuer Bot                                                                                                        |
  | +                                                                                                    | +                                                                                                                |
  | Team release                                                                                         | Team release                                                                                                     |
  | Team docs                                                                                            | Team docs                                                                                                        |
  | Do                                                                                                   | Do                                                                                                               |
  | docs                                                                                                 | docs                                                                                                             |
  | New team                                                                                             | Neues Team                                                                                                       |
  | Sam Example, account menu                                                                            | Sam Example, Kontomenü                                                                                           |
  | Sam Example                                                                                          | Sam Example                                                                                                      |
  | @sam                                                                                                 | @sam                                                                                                             |

- **Markup:**

  ```html
  <div class="hx-shell-main">
    <header class="hx-shell-head">
      <div class="hx-shell-heading">
        <h1 class="hx-shell-title">Needs you</h1>
      </div>
    </header>
    <div class="hx-page-scroll">
      <div class="hx-page-col hx-page-col--needs">
        <div class="hx-tabs hx-tabs--line hx-need-tabs" role="tablist" aria-label="Filter">
          <button type="button" role="tab" class="hx-tab" aria-selected="true">All<small>3</small></button>
          <button type="button" role="tab" class="hx-tab" aria-selected="false">Approvals<small>0</small></button>
          <button type="button" role="tab" class="hx-tab" aria-selected="false">Questions<small>1</small></button>
          <button type="button" role="tab" class="hx-tab" aria-selected="false">Blocked<small>1</small></button>
          <button type="button" role="tab" class="hx-tab" aria-selected="false">Teams<small>1</small></button>
        </div>
        <div class="hx-need-list">
          <article class="hx-need" aria-label="Deploy is blocked">
            <div class="hx-need-top">
              <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
                <!-- penguin -->
              </span>
              <span class="hx-need-who">Deploy</span>
              <span class="hx-state" data-state="blocked"><span class="hx-mark" data-state="blocked" aria-hidden="true"></span>blocked</span>
              <time class="hx-need-time">08:12</time>
              <button type="button" class="hx-btn hx-btn--ghost hx-btn--icon hx-btn--sm" aria-label="Open chat with Deploy" title="Open chat with Deploy">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M4.5 3l3 3-3 3"></path>
                </svg>
              </button>
            </div>
            <p class="hx-need-text">The deploy key for production expired yesterday. I cannot continue the release until it is replaced.</p>
          </article>
          <div class="hx-need-done" role="status">
            <span>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="var(--state-done)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M2.5 6.5l2.3 2.3 4.7-5.3"></path>
              </svg>
            </span>
            <span>You approved <span>git push</span> for Reviewer. It continues.</span>
          </div>
          <article class="hx-need" aria-label="Researcher asks a question">
            <div class="hx-need-top">
              <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
                <!-- penguin -->
              </span>
              <span class="hx-need-who">Researcher</span>
              <span class="hx-state" data-state="waiting"><span class="hx-mark" data-state="waiting" aria-hidden="true"></span>has a question</span>
              <time class="hx-need-time">10:31</time>
              <button type="button" class="hx-btn hx-btn--ghost hx-btn--icon hx-btn--sm" aria-label="Open chat with Researcher" title="Open chat with Researcher">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M4.5 3l3 3-3 3"></path>
                </svg>
              </button>
            </div>
            <p class="hx-need-text">Should the comparison cover only open-source harnesses, or the paid ones too?</p>
            <div class="hx-chips" aria-label="Suggested answers">
              <button type="button" class="hx-btn hx-btn--outline hx-btn--sm">Only open-source</button>
              <button type="button" class="hx-btn hx-btn--outline hx-btn--sm">Include the paid ones</button>
            </div>
            <div class="hx-need-reply">
              <input class="hx-input" aria-label="Answer Researcher" placeholder="Answer Researcher …" value="">
              <button type="button" class="hx-btn">Send</button>
            </div>
          </article>
          <article class="hx-need" aria-label="Team release is paused">
            <div class="hx-need-top">
              <span class="hx-team-tile" aria-hidden="true">Re</span>
              <span class="hx-need-who">release</span>
              <span class="hx-state" data-state="idle"><span class="hx-mark" data-state="idle" aria-hidden="true"></span>paused</span>
              <time class="hx-need-time">11:40</time>
              <button type="button" class="hx-btn hx-btn--ghost hx-btn--icon hx-btn--sm" aria-label="Open team release" title="Open team release">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M4.5 3l3 3-3 3"></path>
                </svg>
              </button>
            </div>
            <p class="hx-need-text">10 bot messages in a row without you. Builder and Reviewer wait until you answer or continue.</p>
            <div class="hx-need-actions">
              <button type="button" class="hx-btn hx-btn--outline">Continue</button>
            </div>
          </article>
        </div>
        <p class="hx-hint">Oldest first. Each entry disappears once you have answered it, here or in the chat.</p>
      </div>
    </div>
  </div>
  ```

## Needs you – approval could not be sent

- **Artifact version:** `1795984361-438f`
- **Issue:** #60
- **What shows:** As "Needs you – all", but the approval of "Reviewer" did not arrive: the card shows an error line (`hx-approval-error`, in the destructive colour) above the code block, "Your approval did not reach Reviewer. build-box is not answering. Nothing was pushed.", and the primary action reads "Try again" in place of "Approve".
- **Transitions:**
  - "Try again" → sends the approval again; on success → "Needs you – just approved"
  - "Deny" and "Always allow git push" → as in "Needs you – all"

- **Copy:**

  | English                                                                                              | German                                                                                                           |
  | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
  | Needs you                                                                                            | Braucht dich                                                                                                     |
  | Filter                                                                                               | Filter                                                                                                           |
  | All                                                                                                  | Alle                                                                                                             |
  | 4                                                                                                    | 4                                                                                                                |
  | Approvals                                                                                            | Freigaben                                                                                                        |
  | 1                                                                                                    | 1                                                                                                                |
  | Questions                                                                                            | Fragen                                                                                                           |
  | Blocked                                                                                              | Blockiert                                                                                                        |
  | Teams                                                                                                | Teams                                                                                                            |
  | Deploy is blocked                                                                                    | Deploy ist blockiert                                                                                             |
  | Deploy                                                                                               | Deploy                                                                                                           |
  | blocked                                                                                              | blockiert                                                                                                        |
  | 08:12                                                                                                | 08:12                                                                                                            |
  | Open chat with Deploy                                                                                | Chat mit Deploy öffnen                                                                                           |
  | The deploy key for production expired yesterday. I cannot continue the release until it is replaced. | Der Deploy-Key für Produktion ist gestern abgelaufen. Ich kann das Release erst fortsetzen, wenn er ersetzt ist. |
  | Reviewer asks for approval                                                                           | Reviewer bittet um Freigabe                                                                                      |
  | Reviewer                                                                                             | Reviewer                                                                                                         |
  | needs approval                                                                                       | wartet auf Freigabe                                                                                              |
  | 10:06                                                                                                | 10:06                                                                                                            |
  | Open chat with Reviewer                                                                              | Chat mit Reviewer öffnen                                                                                         |
  | Push the branch with the review fixes to the remote.                                                 | Den Branch mit den Review-Korrekturen zum Remote pushen.                                                         |
  | $                                                                                                    | $                                                                                                                |
  | git push origin review/rate-limit                                                                    | git push origin review/rate-limit                                                                                |
  | Your approval did not reach Reviewer. build-box is not answering. Nothing was pushed.                | Deine Freigabe hat Reviewer nicht erreicht. build-box antwortet nicht. Es wurde nichts gepusht.                  |
  | Try again                                                                                            | Erneut versuchen                                                                                                 |
  | Deny                                                                                                 | Ablehnen                                                                                                         |
  | Always allow git push                                                                                | git push immer erlauben                                                                                          |
  | Researcher asks a question                                                                           | Researcher hat eine Frage                                                                                        |
  | Researcher                                                                                           | Researcher                                                                                                       |
  | has a question                                                                                       | hat eine Frage                                                                                                   |
  | 10:31                                                                                                | 10:31                                                                                                            |
  | Open chat with Researcher                                                                            | Chat mit Researcher öffnen                                                                                       |
  | Should the comparison cover only open-source harnesses, or the paid ones too?                        | Soll der Vergleich nur Open-Source-Harnesses abdecken oder auch die kostenpflichtigen?                           |
  | Suggested answers                                                                                    | Antwortvorschläge                                                                                                |
  | Only open-source                                                                                     | Nur Open Source                                                                                                  |
  | Include the paid ones                                                                                | Kostenpflichtige einbeziehen                                                                                     |
  | Answer Researcher                                                                                    | Researcher antworten                                                                                             |
  | Answer Researcher …                                                                                  | Researcher antworten …                                                                                           |
  | Send                                                                                                 | Senden                                                                                                           |
  | Team release is paused                                                                               | Team release ist pausiert                                                                                        |
  | Re                                                                                                   | Re                                                                                                               |
  | release                                                                                              | release                                                                                                          |
  | paused                                                                                               | pausiert                                                                                                         |
  | 11:40                                                                                                | 11:40                                                                                                            |
  | Open team release                                                                                    | Team release öffnen                                                                                              |
  | 10 bot messages in a row without you. Builder and Reviewer wait until you answer or continue.        | 10 Bot-Nachrichten in Folge ohne dich. Builder und Reviewer warten, bis du antwortest oder fortsetzt.            |
  | Continue                                                                                             | Fortsetzen                                                                                                       |
  | Oldest first. Each entry disappears once you have answered it, here or in the chat.                  | Älteste zuerst. Jeder Eintrag verschwindet, sobald du ihn beantwortet hast, hier oder im Chat.                   |
  | Navigation                                                                                           | Navigation                                                                                                       |
  | pulk                                                                                                 | pulk                                                                                                             |
  | Collapse navigation (⌘B)                                                                             | Navigation einklappen (⌘B)                                                                                       |
  | Search                                                                                               | Suchen                                                                                                           |
  | ⌘                                                                                                    | ⌘                                                                                                                |
  | K                                                                                                    | K                                                                                                                |
  | Needs you: 4 waiting                                                                                 | Braucht dich: 4 warten                                                                                           |
  | Needs you, 4 waiting                                                                                 | Braucht dich, 4 warten                                                                                           |
  | Bots                                                                                                 | Bots                                                                                                             |
  | Reviewer, needs approval                                                                             | Reviewer, wartet auf Freigabe                                                                                    |
  | Builder, working                                                                                     | Builder, arbeitet                                                                                                |
  | Builder                                                                                              | Builder                                                                                                          |
  | working                                                                                              | arbeitet                                                                                                         |
  | Researcher, has a question                                                                           | Researcher, hat eine Frage                                                                                       |
  | Inbox, ready                                                                                         | Inbox, bereit                                                                                                    |
  | Inbox                                                                                                | Inbox                                                                                                            |
  | ready                                                                                                | bereit                                                                                                           |
  | Deploy, blocked                                                                                      | Deploy, blockiert                                                                                                |
  | New bot                                                                                              | Neuer Bot                                                                                                        |
  | +                                                                                                    | +                                                                                                                |
  | Team release                                                                                         | Team release                                                                                                     |
  | Team docs                                                                                            | Team docs                                                                                                        |
  | Do                                                                                                   | Do                                                                                                               |
  | docs                                                                                                 | docs                                                                                                             |
  | New team                                                                                             | Neues Team                                                                                                       |
  | Sam Example, account menu                                                                            | Sam Example, Kontomenü                                                                                           |
  | Sam Example                                                                                          | Sam Example                                                                                                      |
  | @sam                                                                                                 | @sam                                                                                                             |

- **Markup:**

  ```html
  <div class="hx-shell-main">
    <header class="hx-shell-head">
      <div class="hx-shell-heading">
        <h1 class="hx-shell-title">Needs you</h1>
      </div>
    </header>
    <div class="hx-page-scroll">
      <div class="hx-page-col hx-page-col--needs">
        <div class="hx-tabs hx-tabs--line hx-need-tabs" role="tablist" aria-label="Filter">
          <button type="button" role="tab" class="hx-tab" aria-selected="true">All<small>4</small></button>
          <button type="button" role="tab" class="hx-tab" aria-selected="false">Approvals<small>1</small></button>
          <button type="button" role="tab" class="hx-tab" aria-selected="false">Questions<small>1</small></button>
          <button type="button" role="tab" class="hx-tab" aria-selected="false">Blocked<small>1</small></button>
          <button type="button" role="tab" class="hx-tab" aria-selected="false">Teams<small>1</small></button>
        </div>
        <div class="hx-need-list">
          <article class="hx-need" aria-label="Deploy is blocked">
            <div class="hx-need-top">
              <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
                <!-- penguin -->
              </span>
              <span class="hx-need-who">Deploy</span>
              <span class="hx-state" data-state="blocked"><span class="hx-mark" data-state="blocked" aria-hidden="true"></span>blocked</span>
              <time class="hx-need-time">08:12</time>
              <button type="button" class="hx-btn hx-btn--ghost hx-btn--icon hx-btn--sm" aria-label="Open chat with Deploy" title="Open chat with Deploy">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M4.5 3l3 3-3 3"></path>
                </svg>
              </button>
            </div>
            <p class="hx-need-text">The deploy key for production expired yesterday. I cannot continue the release until it is replaced.</p>
          </article>
          <article class="hx-need" aria-label="Reviewer asks for approval">
            <div class="hx-need-top">
              <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
                <!-- penguin -->
              </span>
              <span class="hx-need-who">Reviewer</span>
              <span class="hx-state" data-state="waiting"><span class="hx-mark" data-state="waiting" aria-hidden="true"></span>needs approval</span>
              <time class="hx-need-time">10:06</time>
              <button type="button" class="hx-btn hx-btn--ghost hx-btn--icon hx-btn--sm" aria-label="Open chat with Reviewer" title="Open chat with Reviewer">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M4.5 3l3 3-3 3"></path>
                </svg>
              </button>
            </div>
            <p class="hx-approval-text">Push the branch with the review fixes to the remote.</p>
            <div class="hx-code">
              <pre><span class="t-prompt">$</span> git push origin review/rate-limit</pre>
            </div>
            <p class="hx-approval-error" role="alert">Your approval did not reach Reviewer. build-box is not answering. Nothing was pushed.</p>
            <div class="hx-approval-actions">
              <button type="button" class="hx-btn">Try again</button>
              <button type="button" class="hx-btn hx-btn--outline">Deny</button>
              <button type="button" class="hx-btn hx-btn--ghost hx-approval-always">Always allow git push</button>
            </div>
          </article>
          <article class="hx-need" aria-label="Researcher asks a question">
            <div class="hx-need-top">
              <span class="hx-avatar hx-avatar--pg hx-avatar--sm" data-state="static" aria-hidden="true">
                <!-- penguin -->
              </span>
              <span class="hx-need-who">Researcher</span>
              <span class="hx-state" data-state="waiting"><span class="hx-mark" data-state="waiting" aria-hidden="true"></span>has a question</span>
              <time class="hx-need-time">10:31</time>
              <button type="button" class="hx-btn hx-btn--ghost hx-btn--icon hx-btn--sm" aria-label="Open chat with Researcher" title="Open chat with Researcher">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M4.5 3l3 3-3 3"></path>
                </svg>
              </button>
            </div>
            <p class="hx-need-text">Should the comparison cover only open-source harnesses, or the paid ones too?</p>
            <div class="hx-chips" aria-label="Suggested answers">
              <button type="button" class="hx-btn hx-btn--outline hx-btn--sm">Only open-source</button>
              <button type="button" class="hx-btn hx-btn--outline hx-btn--sm">Include the paid ones</button>
            </div>
            <div class="hx-need-reply">
              <input class="hx-input" aria-label="Answer Researcher" placeholder="Answer Researcher …" value="">
              <button type="button" class="hx-btn">Send</button>
            </div>
          </article>
          <article class="hx-need" aria-label="Team release is paused">
            <div class="hx-need-top">
              <span class="hx-team-tile" aria-hidden="true">Re</span>
              <span class="hx-need-who">release</span>
              <span class="hx-state" data-state="idle"><span class="hx-mark" data-state="idle" aria-hidden="true"></span>paused</span>
              <time class="hx-need-time">11:40</time>
              <button type="button" class="hx-btn hx-btn--ghost hx-btn--icon hx-btn--sm" aria-label="Open team release" title="Open team release">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M4.5 3l3 3-3 3"></path>
                </svg>
              </button>
            </div>
            <p class="hx-need-text">10 bot messages in a row without you. Builder and Reviewer wait until you answer or continue.</p>
            <div class="hx-need-actions">
              <button type="button" class="hx-btn hx-btn--outline">Continue</button>
            </div>
          </article>
        </div>
        <p class="hx-hint">Oldest first. Each entry disappears once you have answered it, here or in the chat.</p>
      </div>
    </div>
  </div>
  ```

## Needs you – loading

- **Artifact version:** `1795984361-438f`
- **Issue:** #60
- **What shows:** The head (56px, a fine line below) holds only the title "Needs you" on the left. Below it a centred page column (at most 760px). No tabs. The list shows three placeholder cards with skeleton bars (`hx-skel`): a short line on top with two bars, then two text bars. The list is a status region named "Loading".
- **Transitions:**
  - Loaded → "Needs you – all", or "Needs you – nothing waiting" when the list is empty
  - The hub does not answer → "Needs you – could not load"

- **Copy:**

  | English                    | German                        |
  | -------------------------- | ----------------------------- |
  | Needs you                  | Braucht dich                  |
  | Loading                    | Lädt                          |
  | Navigation                 | Navigation                    |
  | pulk                       | pulk                          |
  | Collapse navigation (⌘B)   | Navigation einklappen (⌘B)    |
  | Search                     | Suchen                        |
  | ⌘                          | ⌘                             |
  | K                          | K                             |
  | Needs you: 4 waiting       | Braucht dich: 4 warten        |
  | Needs you, 4 waiting       | Braucht dich, 4 warten        |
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
        <h1 class="hx-shell-title">Needs you</h1>
      </div>
    </header>
    <div class="hx-page-scroll">
      <div class="hx-page-col hx-page-col--needs">
        <div class="hx-need-list" role="status" aria-label="Loading">
          <div class="hx-need" aria-hidden="true">
            <div>
              <span class="hx-skel"></span>
              <span class="hx-skel"></span>
            </div>
            <span class="hx-skel"></span>
            <span class="hx-skel"></span>
          </div>
          <div class="hx-need" aria-hidden="true">
            <div>
              <span class="hx-skel"></span>
              <span class="hx-skel"></span>
            </div>
            <span class="hx-skel"></span>
            <span class="hx-skel"></span>
          </div>
          <div class="hx-need" aria-hidden="true">
            <div>
              <span class="hx-skel"></span>
              <span class="hx-skel"></span>
            </div>
            <span class="hx-skel"></span>
            <span class="hx-skel"></span>
          </div>
        </div>
      </div>
    </div>
  </div>
  ```

## Needs you – could not load

- **Artifact version:** `1795984361-438f`
- **Issue:** #60
- **What shows:** The head (56px, a fine line below) holds only the title "Needs you" on the left. Below it a centred page column (at most 760px). No tabs and no list. An alert box (`hx-alert`) holds "This list could not be loaded." in bold followed by "The hub did not answer. Your bots keep waiting for you.", and on its right the outline button "Try again".
- **Transitions:**
  - "Try again" → "Needs you – loading"

- **Copy:**

  | English                                                 | German                                                            |
  | ------------------------------------------------------- | ----------------------------------------------------------------- |
  | Needs you                                               | Braucht dich                                                      |
  | This list could not be loaded.                          | Diese Liste konnte nicht geladen werden.                          |
  | The hub did not answer. Your bots keep waiting for you. | Der Hub hat nicht geantwortet. Deine Bots warten weiter auf dich. |
  | Try again                                               | Erneut versuchen                                                  |
  | Navigation                                              | Navigation                                                        |
  | pulk                                                    | pulk                                                              |
  | Collapse navigation (⌘B)                                | Navigation einklappen (⌘B)                                        |
  | Search                                                  | Suchen                                                            |
  | ⌘                                                       | ⌘                                                                 |
  | K                                                       | K                                                                 |
  | Needs you: 4 waiting                                    | Braucht dich: 4 warten                                            |
  | Needs you, 4 waiting                                    | Braucht dich, 4 warten                                            |
  | 4                                                       | 4                                                                 |
  | Bots                                                    | Bots                                                              |
  | Reviewer, needs approval                                | Reviewer, wartet auf Freigabe                                     |
  | Reviewer                                                | Reviewer                                                          |
  | needs approval                                          | wartet auf Freigabe                                               |
  | Builder, working                                        | Builder, arbeitet                                                 |
  | Builder                                                 | Builder                                                           |
  | working                                                 | arbeitet                                                          |
  | Researcher, has a question                              | Researcher, hat eine Frage                                        |
  | Researcher                                              | Researcher                                                        |
  | has a question                                          | hat eine Frage                                                    |
  | Inbox, ready                                            | Inbox, bereit                                                     |
  | Inbox                                                   | Inbox                                                             |
  | ready                                                   | bereit                                                            |
  | Deploy, blocked                                         | Deploy, blockiert                                                 |
  | Deploy                                                  | Deploy                                                            |
  | blocked                                                 | blockiert                                                         |
  | New bot                                                 | Neuer Bot                                                         |
  | +                                                       | +                                                                 |
  | Teams                                                   | Teams                                                             |
  | Team release                                            | Team release                                                      |
  | Re                                                      | Re                                                                |
  | release                                                 | release                                                           |
  | Team docs                                               | Team docs                                                         |
  | Do                                                      | Do                                                                |
  | docs                                                    | docs                                                              |
  | New team                                                | Neues Team                                                        |
  | Sam Example, account menu                               | Sam Example, Kontomenü                                            |
  | Sam Example                                             | Sam Example                                                       |
  | @sam                                                    | @sam                                                              |

- **Markup:**

  ```html
  <div class="hx-shell-main">
    <header class="hx-shell-head">
      <div class="hx-shell-heading">
        <h1 class="hx-shell-title">Needs you</h1>
      </div>
    </header>
    <div class="hx-page-scroll">
      <div class="hx-page-col hx-page-col--needs">
        <div class="hx-alert" role="alert">
          <div><b>This list could not be loaded.</b> The hub did not answer. Your bots keep waiting for you.</div>
          <button type="button" class="hx-btn hx-btn--outline">Try again</button>
        </div>
      </div>
    </div>
  </div>
  ```

## Needs you – nothing waiting

- **Artifact version:** `1795984361-438f`
- **Issue:** #60
- **What shows:** The head (56px, a fine line below) holds only the title "Needs you" on the left. Below it a centred page column (at most 760px). No tabs. A centred empty state (`hx-empty--center`) with the `done` mark at double size as media, the title "Nothing needs you" and one sentence. The navigation row reads "Needs you, nothing waiting" and shows no count.
- **Transitions:**
  - No actions on the page; the navigation leads elsewhere

- **Copy:**

  | English                                                                                    | German                                                                                                            |
  | ------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------- |
  | Needs you                                                                                  | Braucht dich                                                                                                      |
  | Nothing needs you                                                                          | Nichts braucht dich                                                                                               |
  | Bots ask here when they need an approval, an answer or help. Teams appear when they pause. | Bots fragen hier, wenn sie eine Freigabe, eine Antwort oder Hilfe brauchen. Teams erscheinen, wenn sie pausieren. |
  | Navigation                                                                                 | Navigation                                                                                                        |
  | pulk                                                                                       | pulk                                                                                                              |
  | Collapse navigation (⌘B)                                                                   | Navigation einklappen (⌘B)                                                                                        |
  | Search                                                                                     | Suchen                                                                                                            |
  | ⌘                                                                                          | ⌘                                                                                                                 |
  | K                                                                                          | K                                                                                                                 |
  | Needs you, nothing waiting                                                                 | Braucht dich, nichts wartet                                                                                       |
  | Bots                                                                                       | Bots                                                                                                              |
  | Reviewer, working                                                                          | Reviewer, arbeitet                                                                                                |
  | Reviewer                                                                                   | Reviewer                                                                                                          |
  | working                                                                                    | arbeitet                                                                                                          |
  | Builder, working                                                                           | Builder, arbeitet                                                                                                 |
  | Builder                                                                                    | Builder                                                                                                           |
  | Researcher, thinking                                                                       | Researcher, denkt nach                                                                                            |
  | Researcher                                                                                 | Researcher                                                                                                        |
  | thinking                                                                                   | denkt nach                                                                                                        |
  | Inbox, ready                                                                               | Inbox, bereit                                                                                                     |
  | Inbox                                                                                      | Inbox                                                                                                             |
  | ready                                                                                      | bereit                                                                                                            |
  | Deploy, working                                                                            | Deploy, arbeitet                                                                                                  |
  | Deploy                                                                                     | Deploy                                                                                                            |
  | New bot                                                                                    | Neuer Bot                                                                                                         |
  | +                                                                                          | +                                                                                                                 |
  | Teams                                                                                      | Teams                                                                                                             |
  | Team release                                                                               | Team release                                                                                                      |
  | Re                                                                                         | Re                                                                                                                |
  | release                                                                                    | release                                                                                                           |
  | Team docs                                                                                  | Team docs                                                                                                         |
  | Do                                                                                         | Do                                                                                                                |
  | docs                                                                                       | docs                                                                                                              |
  | New team                                                                                   | Neues Team                                                                                                        |
  | Sam Example, account menu                                                                  | Sam Example, Kontomenü                                                                                            |
  | Sam Example                                                                                | Sam Example                                                                                                       |
  | @sam                                                                                       | @sam                                                                                                              |

- **Markup:**

  ```html
  <div class="hx-shell-main">
    <header class="hx-shell-head">
      <div class="hx-shell-heading">
        <h1 class="hx-shell-title">Needs you</h1>
      </div>
    </header>
    <div class="hx-page-scroll">
      <div class="hx-page-col hx-page-col--needs">
        <div class="hx-empty hx-empty--center">
          <div class="hx-empty-media">
            <span class="hx-mark" data-state="done" aria-hidden="true"></span>
          </div>
          <div class="hx-empty-body">
            <h2 class="hx-empty-title">Nothing needs you</h2>
            <p class="hx-empty-text">Bots ask here when they need an approval, an answer or help. Teams appear when they pause.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
  ```

## Devices

- **Desktop** (`data-device="desktop"`): as the states above.
- **Tablet** (`data-device="tablet"`): the navigation is a rail of 56px. The page column, the tabs and the cards are as on the desktop; the filter tabs, the row actions (small buttons included) and the button "Open chat with …" are at least 44px high, icon buttons 44 × 44px (touch rule G1).
- **Phone** (`data-device="mobile"`): the navigation is a drawer, opened through a menu button on the left of the head. Paddings shrink to 16px. In the approval card "Approve" and "Deny" share the width and "Always allow git push" stands below them. Touch sizes as on the tablet.
