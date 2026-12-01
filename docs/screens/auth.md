---

title: Auth screens
description: The screens of sign-in, password reset and sign-up, exported from the Screens artifact, with layout, transitions, copy in English and German, and markup per state.
tags: [screens, ui, auth, design-system]
keywords: [sign in, sign up, passkey, authenticator code, recovery code, password reset, invitation, avatar, auth card, language menu]
---

# Auth

Status: current

Everything before the app shell: signing in (passkey, or email and password followed by an authenticator code), resetting the password, creating an account (by sign-up or by an invitation), confirming the email, and choosing an avatar.

Entry points: opening the hub without a session leads to "Sign in"; a reset link from the email leads to "New password"; an invitation link leads to "Accept invitation"; "Create account" on the sign-in card leads to the sign-up.

Every state is one page (`hx-auth`, `data-device` on the root): top right the tools (`hx-auth-tools`: a small ghost button "English" with a globe icon and a caret that opens the language menu, and a small ghost icon button that switches the theme), centred above the card the logo with the word mark "pulk" (`hx-auth-brand`), and below it the card (`main.hx-auth-card`, 400px on the desktop). The states below show the card; the copy tables list the card's rows first, then the frame's. Headings in the card carry no class; the hint below a heading is `p.hx-hint`. Template values (names, addresses, codes) are the screens' examples.

The German copy was translated by the exporter and is confirmed at Spec approval.

## Sign in

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** The card holds the heading "Sign in" with the hint "With a passkey or with email and password.", the outline button "Sign in with a passkey" (key icon, full width), the separator "or" (`hx-or`, a line on both sides), the fields Email and Password, the primary "Continue" (full width) and a line of two links spread apart (`hx-auth-links`): "Forgot password?" on the left, "Create account" on the right.
- **Transitions:**
  - "Sign in with a passkey" → "Confirm passkey"
  - "Continue" → "Authenticator code"; wrong email or password → "Sign in – error"
  - "Forgot password?" → "Reset password"
  - "Create account" → "Create account"
  - "English" (language button) → "Sign in – language menu"
  - Theme button → switches between light and dark theme

- **Copy:**

  | English                                    | German                                          |
  | ------------------------------------------ | ----------------------------------------------- |
  | Sign in                                    | Anmelden                                        |
  | With a passkey or with email and password. | Mit einem Passkey oder mit E-Mail und Passwort. |
  | Sign in with a passkey                     | Mit Passkey anmelden                            |
  | or                                         | oder                                            |
  | Email                                      | E-Mail                                          |
  | Password                                   | Passwort                                        |
  | Continue                                   | Weiter                                          |
  | Forgot password?                           | Passwort vergessen?                             |
  | Create account                             | Konto erstellen                                 |
  | sam@example.com                            | sam@example.com                                 |
  | Language: English                          | Sprache: Deutsch                                |
  | English                                    | English                                         |
  | Switch to dark theme                       | Zum dunklen Theme wechseln                      |
  | pulk                                       | pulk                                            |

- **Markup:**

  ```html
  <main class="hx-auth-card">
    <div>
      <h1>Sign in</h1>
      <p class="hx-hint">With a passkey or with email and password.</p>
    </div>
    <a class="hx-btn hx-btn--outline" href="login-desktop-passkey.dc.html"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="5.5" cy="6" r="3"></circle><path d="M8 8l6 0M11.5 8v2.5M14 8v2"></path></svg>Sign in with a passkey</a>
    <div class="hx-or">or</div>
    <label class="hx-field">
      <span class="hx-label">Email</span>
      <input class="hx-input" type="email" autocomplete="username webauthn" value="sam@example.com">
    </label>
    <label class="hx-field">
      <span class="hx-label">Password</span>
      <input class="hx-input" type="password" autocomplete="current-password" value="">
    </label>
    <a class="hx-btn" href="login-desktop-code.dc.html">Continue</a>
    <div class="hx-auth-links">
      <a class="hx-link" href="login-desktop-reset.dc.html">Forgot password?</a>
      <a class="hx-link" href="signup-desktop-form.dc.html">Create account</a>
    </div>
  </main>
  ```

## Sign in – signing in

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** As "Sign in", after "Continue": both fields are disabled (the email filled in, the password as dots) and the primary button is busy (`hx-btn--busy`, disabled, `aria-busy`) with a mark walking through the states and "Signing in …". The passkey button and the links stay.
- **Transitions:**
  - Success → "Authenticator code"
  - Wrong email or password → "Sign in – error"

- **Copy:**

  | English                                    | German                                          |
  | ------------------------------------------ | ----------------------------------------------- |
  | Sign in                                    | Anmelden                                        |
  | With a passkey or with email and password. | Mit einem Passkey oder mit E-Mail und Passwort. |
  | Sign in with a passkey                     | Mit Passkey anmelden                            |
  | or                                         | oder                                            |
  | Email                                      | E-Mail                                          |
  | Password                                   | Passwort                                        |
  | Signing in …                               | Meldet an …                                     |
  | Forgot password?                           | Passwort vergessen?                             |
  | Create account                             | Konto erstellen                                 |
  | sam@example.com                            | sam@example.com                                 |
  | Language: English                          | Sprache: Deutsch                                |
  | English                                    | English                                         |
  | Switch to dark theme                       | Zum dunklen Theme wechseln                      |
  | pulk                                       | pulk                                            |

- **Markup:**

  ```html
  <main class="hx-auth-card">
    <div>
      <h1>Sign in</h1>
      <p class="hx-hint">With a passkey or with email and password.</p>
    </div>
    <a class="hx-btn hx-btn--outline" href="login-desktop-passkey.dc.html"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="5.5" cy="6" r="3"></circle><path d="M8 8l6 0M11.5 8v2.5M14 8v2"></path></svg>Sign in with a passkey</a>
    <div class="hx-or">or</div>
    <label class="hx-field">
      <span class="hx-label">Email</span>
      <input class="hx-input" type="email" autocomplete="username webauthn" value="sam@example.com" disabled>
    </label>
    <label class="hx-field">
      <span class="hx-label">Password</span>
      <input class="hx-input" type="password" autocomplete="current-password" value="correct-horse-12" disabled>
    </label>
    <button type="button" class="hx-btn hx-btn--busy" disabled aria-busy="true"><span class="hx-mark" data-state="thinking" aria-hidden="true"></span>Signing in …</button>
    <div class="hx-auth-links">
      <a class="hx-link" href="login-desktop-reset.dc.html">Forgot password?</a>
      <a class="hx-link" href="signup-desktop-form.dc.html">Create account</a>
    </div>
  </main>
  ```

## Sign in – error

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** As "Sign in", with an error box (`hx-auth-error`, an alert in the destructive colour) between the separator "or" and the fields: "Email or password is incorrect.". The email stays filled in, the password is empty.
- **Transitions:**
  - "Continue" → "Authenticator code"; wrong email or password → "Sign in – error"
  - "Forgot password?" → "Reset password"
  - After several failures → "Sign in – too many attempts"

- **Copy:**

  | English                                    | German                                          |
  | ------------------------------------------ | ----------------------------------------------- |
  | Sign in                                    | Anmelden                                        |
  | With a passkey or with email and password. | Mit einem Passkey oder mit E-Mail und Passwort. |
  | Sign in with a passkey                     | Mit Passkey anmelden                            |
  | or                                         | oder                                            |
  | Email or password is incorrect.            | E-Mail oder Passwort stimmt nicht.              |
  | Email                                      | E-Mail                                          |
  | Password                                   | Passwort                                        |
  | Continue                                   | Weiter                                          |
  | Forgot password?                           | Passwort vergessen?                             |
  | Create account                             | Konto erstellen                                 |
  | sam@example.com                            | sam@example.com                                 |
  | Language: English                          | Sprache: Deutsch                                |
  | English                                    | English                                         |
  | Switch to dark theme                       | Zum dunklen Theme wechseln                      |
  | pulk                                       | pulk                                            |

- **Markup:**

  ```html
  <main class="hx-auth-card">
    <div>
      <h1>Sign in</h1>
      <p class="hx-hint">With a passkey or with email and password.</p>
    </div>
    <a class="hx-btn hx-btn--outline" href="login-desktop-passkey.dc.html"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="5.5" cy="6" r="3"></circle><path d="M8 8l6 0M11.5 8v2.5M14 8v2"></path></svg>Sign in with a passkey</a>
    <div class="hx-or">or</div>
    <div class="hx-auth-error" role="alert">Email or password is incorrect.</div>
    <label class="hx-field">
      <span class="hx-label">Email</span>
      <input class="hx-input" type="email" autocomplete="username webauthn" value="sam@example.com">
    </label>
    <label class="hx-field">
      <span class="hx-label">Password</span>
      <input class="hx-input" type="password" autocomplete="current-password" value="">
    </label>
    <a class="hx-btn" href="login-desktop-code.dc.html">Continue</a>
    <div class="hx-auth-links">
      <a class="hx-link" href="login-desktop-reset.dc.html">Forgot password?</a>
      <a class="hx-link" href="signup-desktop-form.dc.html">Create account</a>
    </div>
  </main>
  ```

## Sign in – too many attempts

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** As "Sign in – error", with the error box "Too many attempts. Try again in 15 minutes, or reset your password." and the primary "Continue" disabled.
- **Transitions:**
  - "Forgot password?" → "Reset password"
  - "Sign in with a passkey" → "Confirm passkey"
  - "Create account" → "Create account"

- **Copy:**

  | English                                                             | German                                                                             |
  | ------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
  | Sign in                                                             | Anmelden                                                                           |
  | With a passkey or with email and password.                          | Mit einem Passkey oder mit E-Mail und Passwort.                                    |
  | Sign in with a passkey                                              | Mit Passkey anmelden                                                               |
  | or                                                                  | oder                                                                               |
  | Too many attempts. Try again in 15 minutes, or reset your password. | Zu viele Versuche. Versuch es in 15 Minuten erneut oder setz dein Passwort zurück. |
  | Email                                                               | E-Mail                                                                             |
  | Password                                                            | Passwort                                                                           |
  | Continue                                                            | Weiter                                                                             |
  | Forgot password?                                                    | Passwort vergessen?                                                                |
  | Create account                                                      | Konto erstellen                                                                    |
  | sam@example.com                                                     | sam@example.com                                                                    |
  | Language: English                                                   | Sprache: Deutsch                                                                   |
  | English                                                             | English                                                                            |
  | Switch to dark theme                                                | Zum dunklen Theme wechseln                                                         |
  | pulk                                                                | pulk                                                                               |

- **Markup:**

  ```html
  <main class="hx-auth-card">
    <div>
      <h1>Sign in</h1>
      <p class="hx-hint">With a passkey or with email and password.</p>
    </div>
    <a class="hx-btn hx-btn--outline" href="login-desktop-passkey.dc.html"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="5.5" cy="6" r="3"></circle><path d="M8 8l6 0M11.5 8v2.5M14 8v2"></path></svg>Sign in with a passkey</a>
    <div class="hx-or">or</div>
    <div class="hx-auth-error" role="alert">Too many attempts. Try again in 15 minutes, or reset your password.</div>
    <label class="hx-field">
      <span class="hx-label">Email</span>
      <input class="hx-input" type="email" autocomplete="username webauthn" value="sam@example.com">
    </label>
    <label class="hx-field">
      <span class="hx-label">Password</span>
      <input class="hx-input" type="password" autocomplete="current-password" value="">
    </label>
    <button type="button" class="hx-btn" disabled>Continue</button>
    <div class="hx-auth-links">
      <a class="hx-link" href="login-desktop-reset.dc.html">Forgot password?</a>
      <a class="hx-link" href="signup-desktop-form.dc.html">Create account</a>
    </div>
  </main>
  ```

## Sign in – language menu

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** As "Sign in", with the language button expanded: a menu (`hx-popover hx-menu`, at least 184px wide) opens below it, aligned right, with two radio rows (`hx-menu-item`): "English" (checked, a blue check mark at the end) and "Deutsch".
- **Transitions:**
  - "Deutsch" → switches the interface to German and closes the menu
  - "English" or `Esc` → closes the menu

- **Copy:**

  | English                                    | German                                          |
  | ------------------------------------------ | ----------------------------------------------- |
  | Sign in                                    | Anmelden                                        |
  | With a passkey or with email and password. | Mit einem Passkey oder mit E-Mail und Passwort. |
  | Sign in with a passkey                     | Mit Passkey anmelden                            |
  | or                                         | oder                                            |
  | Email                                      | E-Mail                                          |
  | Password                                   | Passwort                                        |
  | Continue                                   | Weiter                                          |
  | Forgot password?                           | Passwort vergessen?                             |
  | Create account                             | Konto erstellen                                 |
  | sam@example.com                            | sam@example.com                                 |
  | Language: English                          | Sprache: Deutsch                                |
  | English                                    | English                                         |
  | Switch to dark theme                       | Zum dunklen Theme wechseln                      |
  | Language                                   | Sprache                                         |
  | Deutsch                                    | Deutsch                                         |
  | pulk                                       | pulk                                            |

- **Markup:**

  ```html
  <main class="hx-auth-card">
    <div>
      <h1>Sign in</h1>
      <p class="hx-hint">With a passkey or with email and password.</p>
    </div>
    <a class="hx-btn hx-btn--outline" href="login-desktop-passkey.dc.html"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="5.5" cy="6" r="3"></circle><path d="M8 8l6 0M11.5 8v2.5M14 8v2"></path></svg>Sign in with a passkey</a>
    <div class="hx-or">or</div>
    <label class="hx-field">
      <span class="hx-label">Email</span>
      <input class="hx-input" type="email" autocomplete="username webauthn" value="sam@example.com">
    </label>
    <label class="hx-field">
      <span class="hx-label">Password</span>
      <input class="hx-input" type="password" autocomplete="current-password" value="">
    </label>
    <a class="hx-btn" href="login-desktop-code.dc.html">Continue</a>
    <div class="hx-auth-links">
      <a class="hx-link" href="login-desktop-reset.dc.html">Forgot password?</a>
      <a class="hx-link" href="signup-desktop-form.dc.html">Create account</a>
    </div>
  </main>
  ```

## Sign in – sign-up closed

- **Artifact version:** `1796091092-8b90`
- **Issue:** #68
- **What shows:** As "Sign in", for a hub whose configuration takes no new accounts (`auth.signup: closed` once the first user exists): the line of links below "Continue" holds only "Forgot password?" on the left; the link "Create account" is gone.
- **Transitions:**
  - "Sign in with a passkey" → "Confirm passkey"
  - "Continue" → "Authenticator code"; wrong email or password → "Sign in – error"
  - "Forgot password?" → "Reset password"
  - "English" (language button) → "Sign in – language menu"
  - Theme button → switches between light and dark theme

- **Copy:**

  | English                                    | German                                          |
  | ------------------------------------------ | ----------------------------------------------- |
  | Sign in                                    | Anmelden                                        |
  | With a passkey or with email and password. | Mit einem Passkey oder mit E-Mail und Passwort. |
  | Sign in with a passkey                     | Mit Passkey anmelden                            |
  | or                                         | oder                                            |
  | Email                                      | E-Mail                                          |
  | Password                                   | Passwort                                        |
  | Continue                                   | Fortsetzen                                      |
  | Forgot password?                           | Passwort vergessen?                             |
  | sam@example.com                            | sam@example.com                                 |
  | Language: English                          | Sprache: Deutsch                                |
  | English                                    | English                                         |
  | Switch to dark theme                       | Zum dunklen Theme wechseln                      |
  | pulk                                       | pulk                                            |

- **Markup:**

  ```html
  <main class="hx-auth-card">
    <div>
      <h1>Sign in</h1>
      <p class="hx-hint">With a passkey or with email and password.</p>
    </div>
    <a class="hx-btn hx-btn--outline" href="login-desktop-passkey.dc.html"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="5.5" cy="6" r="3"></circle><path d="M8 8l6 0M11.5 8v2.5M14 8v2"></path></svg>Sign in with a passkey</a>
    <div class="hx-or">or</div>
    <label class="hx-field">
      <span class="hx-label">Email</span>
      <input class="hx-input" type="email" autocomplete="username webauthn" value="sam@example.com">
    </label>
    <label class="hx-field">
      <span class="hx-label">Password</span>
      <input class="hx-input" type="password" autocomplete="current-password" value="">
    </label>
    <a class="hx-btn" href="login-desktop-code.dc.html">Continue</a>
    <div class="hx-auth-links">
      <a class="hx-link" href="login-desktop-reset.dc.html">Forgot password?</a>
    </div>
  </main>
  ```

## Confirm passkey

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** The card holds the heading "Confirm your passkey" with the hint "Your device is now asking for your fingerprint, face or PIN.", below it, centred with 20px space above and below, a status line (`hx-state`) with a mark walking through the states and "Waiting for your device …", and the link "Sign in with a password instead". The browser shows its own passkey prompt.
- **Transitions:**
  - The device confirms → signed in, the app opens
  - Cancelled or timed out → "Passkey – did not work"
  - "Sign in with a password instead" → "Sign in"

- **Copy:**

  | English                                                      | German                                                       |
  | ------------------------------------------------------------ | ------------------------------------------------------------ |
  | Confirm your passkey                                         | Passkey bestätigen                                           |
  | Your device is now asking for your fingerprint, face or PIN. | Dein Gerät fragt jetzt nach Fingerabdruck, Gesicht oder PIN. |
  | Waiting for your device …                                    | Wartet auf dein Gerät …                                      |
  | Sign in with a password instead                              | Stattdessen mit Passwort anmelden                            |
  | Language: English                                            | Sprache: Deutsch                                             |
  | English                                                      | English                                                      |
  | Switch to dark theme                                         | Zum dunklen Theme wechseln                                   |
  | pulk                                                         | pulk                                                         |

- **Markup:**

  ```html
  <main class="hx-auth-card">
    <div>
      <h1>Confirm your passkey</h1>
      <p class="hx-hint">Your device is now asking for your fingerprint, face or PIN.</p>
    </div>
    <div>
      <span class="hx-state" role="status"><span class="hx-mark" data-state="thinking" aria-hidden="true"></span>Waiting for your device …</span>
    </div>
    <a class="hx-link" href="login-desktop-sign-in.dc.html">Sign in with a password instead</a>
  </main>
  ```

## Passkey – did not work

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** The card holds the heading "Passkey sign-in did not work" with the hint "The request was cancelled or timed out. Nothing was changed.", the primary "Try again" (with the key icon, full width) and the link "Sign in with a password instead".
- **Transitions:**
  - "Try again" → "Confirm passkey"
  - "Sign in with a password instead" → "Sign in"

- **Copy:**

  | English                                                      | German                                                                       |
  | ------------------------------------------------------------ | ---------------------------------------------------------------------------- |
  | Passkey sign-in did not work                                 | Anmelden mit Passkey hat nicht geklappt                                      |
  | The request was cancelled or timed out. Nothing was changed. | Die Anfrage wurde abgebrochen oder ist abgelaufen. Es wurde nichts geändert. |
  | Try again                                                    | Erneut versuchen                                                             |
  | Sign in with a password instead                              | Stattdessen mit Passwort anmelden                                            |
  | Language: English                                            | Sprache: Deutsch                                                             |
  | English                                                      | English                                                                      |
  | Switch to dark theme                                         | Zum dunklen Theme wechseln                                                   |
  | pulk                                                         | pulk                                                                         |

- **Markup:**

  ```html
  <main class="hx-auth-card">
    <div>
      <h1>Passkey sign-in did not work</h1>
      <p class="hx-hint">The request was cancelled or timed out. Nothing was changed.</p>
    </div>
    <a class="hx-btn" href="login-desktop-passkey.dc.html"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="5.5" cy="6" r="3"></circle><path d="M8 8l6 0M11.5 8v2.5M14 8v2"></path></svg>Try again</a>
    <a class="hx-link" href="login-desktop-sign-in.dc.html">Sign in with a password instead</a>
  </main>
  ```

## Authenticator code

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** The card holds the heading "Enter your code" with the hint "The six-digit code from your authenticator app.", the field "Code" (`hx-input--code`, placeholder "000000"), the primary "Sign in" (disabled until six digits are entered) and a line of two links: "Use a recovery code" and "Back".
- **Transitions:**
  - Six digits entered → "Authenticator code – entered"
  - "Use a recovery code" → "Recovery code"
  - "Back" → "Sign in"

- **Copy:**

  | English                                         | German                                               |
  | ----------------------------------------------- | ---------------------------------------------------- |
  | Enter your code                                 | Code eingeben                                        |
  | The six-digit code from your authenticator app. | Der sechsstellige Code aus deiner Authenticator-App. |
  | Code                                            | Code                                                 |
  | 000000                                          | 000000                                               |
  | Sign in                                         | Anmelden                                             |
  | Use a recovery code                             | Wiederherstellungscode verwenden                     |
  | Back                                            | Zurück                                               |
  | Language: English                               | Sprache: Deutsch                                     |
  | English                                         | English                                              |
  | Switch to dark theme                            | Zum dunklen Theme wechseln                           |
  | pulk                                            | pulk                                                 |

- **Markup:**

  ```html
  <main class="hx-auth-card">
    <div>
      <h1>Enter your code</h1>
      <p class="hx-hint">The six-digit code from your authenticator app.</p>
    </div>
    <label class="hx-field">
      <span class="hx-label">Code</span>
      <input class="hx-input hx-input--mono hx-input--code" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="000000" value="">
    </label>
    <button type="button" class="hx-btn" disabled>Sign in</button>
    <div class="hx-auth-links">
      <a class="hx-link" href="login-desktop-recovery.dc.html">Use a recovery code</a>
      <a class="hx-link" href="login-desktop-sign-in.dc.html">Back</a>
    </div>
  </main>
  ```

## Authenticator code – entered

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** As "Authenticator code", with "482913" in the field and the primary "Sign in" enabled.
- **Transitions:**
  - "Sign in" → signed in, the app opens; a wrong code → "Authenticator code – wrong code"
  - "Use a recovery code" → "Recovery code"
  - "Back" → "Sign in"

- **Copy:**

  | English                                         | German                                               |
  | ----------------------------------------------- | ---------------------------------------------------- |
  | Enter your code                                 | Code eingeben                                        |
  | The six-digit code from your authenticator app. | Der sechsstellige Code aus deiner Authenticator-App. |
  | Code                                            | Code                                                 |
  | Sign in                                         | Anmelden                                             |
  | Use a recovery code                             | Wiederherstellungscode verwenden                     |
  | Back                                            | Zurück                                               |
  | 482913                                          | 482913                                               |
  | Language: English                               | Sprache: Deutsch                                     |
  | English                                         | English                                              |
  | Switch to dark theme                            | Zum dunklen Theme wechseln                           |
  | pulk                                            | pulk                                                 |

- **Markup:**

  ```html
  <main class="hx-auth-card">
    <div>
      <h1>Enter your code</h1>
      <p class="hx-hint">The six-digit code from your authenticator app.</p>
    </div>
    <label class="hx-field">
      <span class="hx-label">Code</span>
      <input class="hx-input hx-input--mono hx-input--code" inputmode="numeric" autocomplete="one-time-code" maxlength="6" value="482913">
    </label>
    <button type="button" class="hx-btn">Sign in</button>
    <div class="hx-auth-links">
      <a class="hx-link" href="login-desktop-recovery.dc.html">Use a recovery code</a>
      <a class="hx-link" href="login-desktop-sign-in.dc.html">Back</a>
    </div>
  </main>
  ```

## Authenticator code – wrong code

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** As "Authenticator code – entered", with the field marked invalid (`aria-invalid`) and the error hint (`hx-hint--error`) below it: "That code is not correct. Codes change every 30 seconds.".
- **Transitions:**
  - Changing the code and "Sign in" → tries again
  - "Use a recovery code" → "Recovery code"
  - "Back" → "Sign in"

- **Copy:**

  | English                                                  | German                                                  |
  | -------------------------------------------------------- | ------------------------------------------------------- |
  | Enter your code                                          | Code eingeben                                           |
  | The six-digit code from your authenticator app.          | Der sechsstellige Code aus deiner Authenticator-App.    |
  | Code                                                     | Code                                                    |
  | That code is not correct. Codes change every 30 seconds. | Der Code stimmt nicht. Codes wechseln alle 30 Sekunden. |
  | Sign in                                                  | Anmelden                                                |
  | Use a recovery code                                      | Wiederherstellungscode verwenden                        |
  | Back                                                     | Zurück                                                  |
  | 482913                                                   | 482913                                                  |
  | Language: English                                        | Sprache: Deutsch                                        |
  | English                                                  | English                                                 |
  | Switch to dark theme                                     | Zum dunklen Theme wechseln                              |
  | pulk                                                     | pulk                                                    |

- **Markup:**

  ```html
  <main class="hx-auth-card">
    <div>
      <h1>Enter your code</h1>
      <p class="hx-hint">The six-digit code from your authenticator app.</p>
    </div>
    <label class="hx-field">
      <span class="hx-label">Code</span>
      <input class="hx-input hx-input--mono hx-input--code" inputmode="numeric" autocomplete="one-time-code" maxlength="6" value="482913" aria-invalid="true">
      <span class="hx-hint hx-hint--error" role="alert">That code is not correct. Codes change every 30 seconds.</span>
    </label>
    <button type="button" class="hx-btn">Sign in</button>
    <div class="hx-auth-links">
      <a class="hx-link" href="login-desktop-recovery.dc.html">Use a recovery code</a>
      <a class="hx-link" href="login-desktop-sign-in.dc.html">Back</a>
    </div>
  </main>
  ```

## Recovery code

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** The card holds the heading "Recovery code" with the hint "One of the codes you received when you set up your authenticator app. Each code works once.", the field "Code" (mono, placeholder "XXXX-XXXX"), the primary "Sign in" (disabled while empty) and the link "Back to the authenticator code".
- **Transitions:**
  - "Sign in" → signed in, the app opens
  - "Back to the authenticator code" → "Authenticator code"

- **Copy:**

  | English                                                                                     | German                                                                                                          |
  | ------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
  | Recovery code                                                                               | Wiederherstellungscode                                                                                          |
  | One of the codes you received when you set up your authenticator app. Each code works once. | Einer der Codes, die du beim Einrichten deiner Authenticator-App bekommen hast. Jeder Code funktioniert einmal. |
  | Code                                                                                        | Code                                                                                                            |
  | XXXX-XXXX                                                                                   | XXXX-XXXX                                                                                                       |
  | Sign in                                                                                     | Anmelden                                                                                                        |
  | Back to the authenticator code                                                              | Zurück zum Authenticator-Code                                                                                   |
  | Language: English                                                                           | Sprache: Deutsch                                                                                                |
  | English                                                                                     | English                                                                                                         |
  | Switch to dark theme                                                                        | Zum dunklen Theme wechseln                                                                                      |
  | pulk                                                                                        | pulk                                                                                                            |

- **Markup:**

  ```html
  <main class="hx-auth-card">
    <div>
      <h1>Recovery code</h1>
      <p class="hx-hint">One of the codes you received when you set up your authenticator app. Each code works once.</p>
    </div>
    <label class="hx-field">
      <span class="hx-label">Code</span>
      <input class="hx-input hx-input--mono" placeholder="XXXX-XXXX" autocomplete="off" value="">
    </label>
    <button type="button" class="hx-btn" disabled>Sign in</button>
    <a class="hx-link" href="login-desktop-code.dc.html">Back to the authenticator code</a>
  </main>
  ```

## Reset password

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** The card holds the heading "Reset your password" with the hint "We will send you a link to set a new password.", the field Email (placeholder "you@example.com"), the primary "Send link" (disabled while empty) and the link "Back to sign in".
- **Transitions:**
  - Email entered → "Reset password – filled in"
  - "Back to sign in" → "Sign in"

- **Copy:**

  | English                                        | German                                                            |
  | ---------------------------------------------- | ----------------------------------------------------------------- |
  | Reset your password                            | Passwort zurücksetzen                                             |
  | We will send you a link to set a new password. | Wir schicken dir einen Link, mit dem du ein neues Passwort setzt. |
  | Email                                          | E-Mail                                                            |
  | you@example.com                                | you@example.com                                                   |
  | Send link                                      | Link senden                                                       |
  | Back to sign in                                | Zurück zum Anmelden                                               |
  | Language: English                              | Sprache: Deutsch                                                  |
  | English                                        | English                                                           |
  | Switch to dark theme                           | Zum dunklen Theme wechseln                                        |
  | pulk                                           | pulk                                                              |

- **Markup:**

  ```html
  <main class="hx-auth-card">
    <div>
      <h1>Reset your password</h1>
      <p class="hx-hint">We will send you a link to set a new password.</p>
    </div>
    <label class="hx-field">
      <span class="hx-label">Email</span>
      <input class="hx-input" type="email" autocomplete="username" placeholder="you@example.com" value="">
    </label>
    <button type="button" class="hx-btn" disabled>Send link</button>
    <a class="hx-link" href="login-desktop-sign-in.dc.html">Back to sign in</a>
  </main>
  ```

## Reset password – filled in

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** As "Reset password", with "sam@example.com" in the field and "Send link" enabled.
- **Transitions:**
  - "Send link" → "Reset password – sending", then "Reset – link sent"; without an email service on the hub → "Reset – no email service"
  - "Back to sign in" → "Sign in"

- **Copy:**

  | English                                        | German                                                            |
  | ---------------------------------------------- | ----------------------------------------------------------------- |
  | Reset your password                            | Passwort zurücksetzen                                             |
  | We will send you a link to set a new password. | Wir schicken dir einen Link, mit dem du ein neues Passwort setzt. |
  | Email                                          | E-Mail                                                            |
  | Send link                                      | Link senden                                                       |
  | Back to sign in                                | Zurück zum Anmelden                                               |
  | sam@example.com                                | sam@example.com                                                   |
  | Language: English                              | Sprache: Deutsch                                                  |
  | English                                        | English                                                           |
  | Switch to dark theme                           | Zum dunklen Theme wechseln                                        |
  | pulk                                           | pulk                                                              |

- **Markup:**

  ```html
  <main class="hx-auth-card">
    <div>
      <h1>Reset your password</h1>
      <p class="hx-hint">We will send you a link to set a new password.</p>
    </div>
    <label class="hx-field">
      <span class="hx-label">Email</span>
      <input class="hx-input" type="email" autocomplete="username" value="sam@example.com">
    </label>
    <a class="hx-btn" href="login-desktop-reset-sent.dc.html">Send link</a>
    <a class="hx-link" href="login-desktop-sign-in.dc.html">Back to sign in</a>
  </main>
  ```

## Reset password – sending

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** As "Reset password – filled in", with the field disabled and the primary button busy: a walking mark and "Sending link …".
- **Transitions:**
  - Sent → "Reset – link sent"

- **Copy:**

  | English                                        | German                                                            |
  | ---------------------------------------------- | ----------------------------------------------------------------- |
  | Reset your password                            | Passwort zurücksetzen                                             |
  | We will send you a link to set a new password. | Wir schicken dir einen Link, mit dem du ein neues Passwort setzt. |
  | Email                                          | E-Mail                                                            |
  | Sending link …                                 | Sendet Link …                                                     |
  | Back to sign in                                | Zurück zum Anmelden                                               |
  | sam@example.com                                | sam@example.com                                                   |
  | Language: English                              | Sprache: Deutsch                                                  |
  | English                                        | English                                                           |
  | Switch to dark theme                           | Zum dunklen Theme wechseln                                        |
  | pulk                                           | pulk                                                              |

- **Markup:**

  ```html
  <main class="hx-auth-card">
    <div>
      <h1>Reset your password</h1>
      <p class="hx-hint">We will send you a link to set a new password.</p>
    </div>
    <label class="hx-field">
      <span class="hx-label">Email</span>
      <input class="hx-input" type="email" autocomplete="username" value="sam@example.com" disabled>
    </label>
    <button type="button" class="hx-btn hx-btn--busy" disabled aria-busy="true"><span class="hx-mark" data-state="thinking" aria-hidden="true"></span>Sending link …</button>
    <a class="hx-link" href="login-desktop-sign-in.dc.html">Back to sign in</a>
  </main>
  ```

## Reset – link sent

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** The card holds the heading "Check your inbox" with the hint "If an account exists for that address, we have sent a link. It is valid for 30 minutes and works once." and one line (`hx-auth-links`): on the left the status hint "You can send it again in 42 seconds." (counting down), on the right the link "Back to sign in". No button.
- **Transitions:**
  - The countdown ends → "Reset – link sent, can resend"
  - The link in the email → "Reset – new password"; an expired link → "Reset – link expired"
  - "Back to sign in" → "Sign in"

- **Copy:**

  | English                                                                                                | German                                                                                                                |
  | ------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------- |
  | Check your inbox                                                                                       | Schau in dein Postfach                                                                                                |
  | If an account exists for that address, we have sent a link. It is valid for 30 minutes and works once. | Wenn es ein Konto für diese Adresse gibt, haben wir einen Link geschickt. Er gilt 30 Minuten und funktioniert einmal. |
  | You can send it again in 42 seconds.                                                                   | Du kannst ihn in 42 Sekunden erneut senden.                                                                           |
  | Back to sign in                                                                                        | Zurück zum Anmelden                                                                                                   |
  | Language: English                                                                                      | Sprache: Deutsch                                                                                                      |
  | English                                                                                                | English                                                                                                               |
  | Switch to dark theme                                                                                   | Zum dunklen Theme wechseln                                                                                            |
  | pulk                                                                                                   | pulk                                                                                                                  |

- **Markup:**

  ```html
  <main class="hx-auth-card">
    <div>
      <h1>Check your inbox</h1>
      <p class="hx-hint">If an account exists for that address, we have sent a link. It is valid for 30 minutes and works once.</p>
    </div>
    <div class="hx-auth-links">
      <span class="hx-hint" role="status">You can send it again in 42 seconds.</span>
      <a class="hx-link" href="login-desktop-sign-in.dc.html">Back to sign in</a>
    </div>
  </main>
  ```

## Reset – link sent, can resend

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** As "Reset – link sent", with the link "Send the link again" in place of the countdown.
- **Transitions:**
  - "Send the link again" → "Reset – link sent" (the countdown starts again)
  - "Back to sign in" → "Sign in"

- **Copy:**

  | English                                                                                                | German                                                                                                                |
  | ------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------- |
  | Check your inbox                                                                                       | Schau in dein Postfach                                                                                                |
  | If an account exists for that address, we have sent a link. It is valid for 30 minutes and works once. | Wenn es ein Konto für diese Adresse gibt, haben wir einen Link geschickt. Er gilt 30 Minuten und funktioniert einmal. |
  | Send the link again                                                                                    | Link erneut senden                                                                                                    |
  | Back to sign in                                                                                        | Zurück zum Anmelden                                                                                                   |
  | Language: English                                                                                      | Sprache: Deutsch                                                                                                      |
  | English                                                                                                | English                                                                                                               |
  | Switch to dark theme                                                                                   | Zum dunklen Theme wechseln                                                                                            |
  | pulk                                                                                                   | pulk                                                                                                                  |

- **Markup:**

  ```html
  <main class="hx-auth-card">
    <div>
      <h1>Check your inbox</h1>
      <p class="hx-hint">If an account exists for that address, we have sent a link. It is valid for 30 minutes and works once.</p>
    </div>
    <div class="hx-auth-links">
      <a class="hx-link" href="login-desktop-reset-sent.dc.html">Send the link again</a>
      <a class="hx-link" href="login-desktop-sign-in.dc.html">Back to sign in</a>
    </div>
  </main>
  ```

## Reset – new password

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** The card holds the heading "New password" with the hint naming the account (sam@example.com) and that all other sessions will be ended, the fields "New password" (placeholder "At least 12 characters") and "Repeat password", and the primary "Save password" (disabled while empty). No link.
- **Transitions:**
  - Both fields filled → "Reset – new password, filled in"; too short → "Reset – new password, too short"; different → "Reset – new password, no match"

- **Copy:**

  | English                                                                                                 | German                                                                                                |
  | ------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
  | New password                                                                                            | Neues Passwort                                                                                        |
  | For the account sam@example.com. You will sign in with it afterwards; all other sessions will be ended. | Für das Konto sam@example.com. Du meldest dich danach damit an; alle anderen Sessions werden beendet. |
  | At least 12 characters                                                                                  | Mindestens 12 Zeichen                                                                                 |
  | Repeat password                                                                                         | Passwort wiederholen                                                                                  |
  | Save password                                                                                           | Passwort speichern                                                                                    |
  | Language: English                                                                                       | Sprache: Deutsch                                                                                      |
  | English                                                                                                 | English                                                                                               |
  | Switch to dark theme                                                                                    | Zum dunklen Theme wechseln                                                                            |
  | pulk                                                                                                    | pulk                                                                                                  |

- **Markup:**

  ```html
  <main class="hx-auth-card">
    <div>
      <h1>New password</h1>
      <p class="hx-hint">For the account sam@example.com. You will sign in with it afterwards; all other sessions will be ended.</p>
    </div>
    <label class="hx-field">
      <span class="hx-label">New password</span>
      <input class="hx-input" type="password" autocomplete="new-password" placeholder="At least 12 characters" value="">
    </label>
    <label class="hx-field">
      <span class="hx-label">Repeat password</span>
      <input class="hx-input" type="password" autocomplete="new-password" value="">
    </label>
    <button type="button" class="hx-btn" disabled>Save password</button>
  </main>
  ```

## Reset – new password, filled in

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** As "Reset – new password", with both fields filled (shown as dots) and "Save password" enabled.
- **Transitions:**
  - "Save password" → "Reset – new password, saving", then "Reset – password changed"

- **Copy:**

  | English                                                                                                 | German                                                                                                |
  | ------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
  | New password                                                                                            | Neues Passwort                                                                                        |
  | For the account sam@example.com. You will sign in with it afterwards; all other sessions will be ended. | Für das Konto sam@example.com. Du meldest dich danach damit an; alle anderen Sessions werden beendet. |
  | At least 12 characters                                                                                  | Mindestens 12 Zeichen                                                                                 |
  | Repeat password                                                                                         | Passwort wiederholen                                                                                  |
  | Save password                                                                                           | Passwort speichern                                                                                    |
  | Language: English                                                                                       | Sprache: Deutsch                                                                                      |
  | English                                                                                                 | English                                                                                               |
  | Switch to dark theme                                                                                    | Zum dunklen Theme wechseln                                                                            |
  | pulk                                                                                                    | pulk                                                                                                  |

- **Markup:**

  ```html
  <main class="hx-auth-card">
    <div>
      <h1>New password</h1>
      <p class="hx-hint">For the account sam@example.com. You will sign in with it afterwards; all other sessions will be ended.</p>
    </div>
    <label class="hx-field">
      <span class="hx-label">New password</span>
      <input class="hx-input" type="password" autocomplete="new-password" placeholder="At least 12 characters" value="correct-horse-12">
    </label>
    <label class="hx-field">
      <span class="hx-label">Repeat password</span>
      <input class="hx-input" type="password" autocomplete="new-password" value="correct-horse-12">
    </label>
    <a class="hx-btn" href="login-desktop-reset-done.dc.html">Save password</a>
  </main>
  ```

## Reset – new password, too short

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** As "Reset – new password", with the first field marked invalid and the error hint below it: "5 more characters. The password needs at least 12.".
- **Transitions:**
  - A longer password → the error goes away

- **Copy:**

  | English                                                                                                 | German                                                                                                |
  | ------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
  | New password                                                                                            | Neues Passwort                                                                                        |
  | For the account sam@example.com. You will sign in with it afterwards; all other sessions will be ended. | Für das Konto sam@example.com. Du meldest dich danach damit an; alle anderen Sessions werden beendet. |
  | At least 12 characters                                                                                  | Mindestens 12 Zeichen                                                                                 |
  | 5 more characters. The password needs at least 12.                                                      | Noch 5 Zeichen. Das Passwort braucht mindestens 12.                                                   |
  | Repeat password                                                                                         | Passwort wiederholen                                                                                  |
  | Save password                                                                                           | Passwort speichern                                                                                    |
  | Language: English                                                                                       | Sprache: Deutsch                                                                                      |
  | English                                                                                                 | English                                                                                               |
  | Switch to dark theme                                                                                    | Zum dunklen Theme wechseln                                                                            |
  | pulk                                                                                                    | pulk                                                                                                  |

- **Markup:**

  ```html
  <main class="hx-auth-card">
    <div>
      <h1>New password</h1>
      <p class="hx-hint">For the account sam@example.com. You will sign in with it afterwards; all other sessions will be ended.</p>
    </div>
    <label class="hx-field">
      <span class="hx-label">New password</span>
      <input class="hx-input" type="password" autocomplete="new-password" placeholder="At least 12 characters" value="short12" aria-invalid="true">
      <span class="hx-hint hx-hint--error" role="alert">5 more characters. The password needs at least 12.</span>
    </label>
    <label class="hx-field">
      <span class="hx-label">Repeat password</span>
      <input class="hx-input" type="password" autocomplete="new-password" value="short12">
    </label>
    <button type="button" class="hx-btn" disabled>Save password</button>
  </main>
  ```

## Reset – new password, no match

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** As "Reset – new password", with the second field marked invalid and the error hint below it: "The two passwords do not match.".
- **Transitions:**
  - Matching passwords → the error goes away

- **Copy:**

  | English                                                                                                 | German                                                                                                |
  | ------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
  | New password                                                                                            | Neues Passwort                                                                                        |
  | For the account sam@example.com. You will sign in with it afterwards; all other sessions will be ended. | Für das Konto sam@example.com. Du meldest dich danach damit an; alle anderen Sessions werden beendet. |
  | At least 12 characters                                                                                  | Mindestens 12 Zeichen                                                                                 |
  | Repeat password                                                                                         | Passwort wiederholen                                                                                  |
  | The two passwords do not match.                                                                         | Die beiden Passwörter stimmen nicht überein.                                                          |
  | Save password                                                                                           | Passwort speichern                                                                                    |
  | Language: English                                                                                       | Sprache: Deutsch                                                                                      |
  | English                                                                                                 | English                                                                                               |
  | Switch to dark theme                                                                                    | Zum dunklen Theme wechseln                                                                            |
  | pulk                                                                                                    | pulk                                                                                                  |

- **Markup:**

  ```html
  <main class="hx-auth-card">
    <div>
      <h1>New password</h1>
      <p class="hx-hint">For the account sam@example.com. You will sign in with it afterwards; all other sessions will be ended.</p>
    </div>
    <label class="hx-field">
      <span class="hx-label">New password</span>
      <input class="hx-input" type="password" autocomplete="new-password" placeholder="At least 12 characters" value="correct-horse-12">
    </label>
    <label class="hx-field">
      <span class="hx-label">Repeat password</span>
      <input class="hx-input" type="password" autocomplete="new-password" value="correct-horse-21" aria-invalid="true">
      <span class="hx-hint hx-hint--error" role="alert">The two passwords do not match.</span>
    </label>
    <button type="button" class="hx-btn" disabled>Save password</button>
  </main>
  ```

## Reset – new password, saving

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** As "Reset – new password, filled in", with both fields disabled and the primary button busy: a mark and "Saving …".
- **Transitions:**
  - Saved → "Reset – password changed"

- **Copy:**

  | English                                                                                                 | German                                                                                                |
  | ------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
  | New password                                                                                            | Neues Passwort                                                                                        |
  | For the account sam@example.com. You will sign in with it afterwards; all other sessions will be ended. | Für das Konto sam@example.com. Du meldest dich danach damit an; alle anderen Sessions werden beendet. |
  | At least 12 characters                                                                                  | Mindestens 12 Zeichen                                                                                 |
  | Repeat password                                                                                         | Passwort wiederholen                                                                                  |
  | Saving …                                                                                                | Speichert …                                                                                           |
  | Language: English                                                                                       | Sprache: Deutsch                                                                                      |
  | English                                                                                                 | English                                                                                               |
  | Switch to dark theme                                                                                    | Zum dunklen Theme wechseln                                                                            |
  | pulk                                                                                                    | pulk                                                                                                  |

- **Markup:**

  ```html
  <main class="hx-auth-card">
    <div>
      <h1>New password</h1>
      <p class="hx-hint">For the account sam@example.com. You will sign in with it afterwards; all other sessions will be ended.</p>
    </div>
    <label class="hx-field">
      <span class="hx-label">New password</span>
      <input class="hx-input" type="password" autocomplete="new-password" placeholder="At least 12 characters" value="correct-horse-12" disabled>
    </label>
    <label class="hx-field">
      <span class="hx-label">Repeat password</span>
      <input class="hx-input" type="password" autocomplete="new-password" value="correct-horse-12" disabled>
    </label>
    <button type="button" class="hx-btn hx-btn--busy" disabled aria-busy="true"><span class="hx-mark" data-state="thinking" aria-hidden="true"></span>Saving …</button>
  </main>
  ```

## Reset – password changed

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** The card holds, in one row, a check-circle icon (24px, in the `state-done` colour, styled in the screen only) to the left of the heading "Password changed" and its hint "All other sessions have been ended. If you use an authenticator app, you will still be asked for its code."; below them the primary "Sign in" (full width).
- **Transitions:**
  - "Sign in" → "Sign in"

- **Copy:**

  | English                                                                                                    | German                                                                                                             |
  | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
  | Password changed                                                                                           | Passwort geändert                                                                                                  |
  | All other sessions have been ended. If you use an authenticator app, you will still be asked for its code. | Alle anderen Sessions wurden beendet. Nutzt du eine Authenticator-App, wirst du weiterhin nach ihrem Code gefragt. |
  | Sign in                                                                                                    | Anmelden                                                                                                           |
  | Language: English                                                                                          | Sprache: Deutsch                                                                                                   |
  | English                                                                                                    | English                                                                                                            |
  | Switch to dark theme                                                                                       | Zum dunklen Theme wechseln                                                                                         |
  | pulk                                                                                                       | pulk                                                                                                               |

- **Markup:**

  ```html
  <main class="hx-auth-card">
    <div>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--state-done)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9"></circle>
        <path d="M8 12.5l2.8 2.8L16 9.6"></path>
      </svg>
      <div>
        <h1>Password changed</h1>
        <p class="hx-hint">All other sessions have been ended. If you use an authenticator app, you will still be asked for its code.</p>
      </div>
    </div>
    <a class="hx-btn" href="login-desktop-sign-in.dc.html">Sign in</a>
  </main>
  ```

## Reset – link expired

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** The card holds the heading "This link has expired" with the hint "Reset links are valid for 30 minutes and work once.", the primary "Request a new link" (full width) and the link "Back to sign in".
- **Transitions:**
  - "Request a new link" → "Reset password"
  - "Back to sign in" → "Sign in"

- **Copy:**

  | English                                             | German                                                             |
  | --------------------------------------------------- | ------------------------------------------------------------------ |
  | This link has expired                               | Dieser Link ist abgelaufen                                         |
  | Reset links are valid for 30 minutes and work once. | Links zum Zurücksetzen gelten 30 Minuten und funktionieren einmal. |
  | Request a new link                                  | Neuen Link anfordern                                               |
  | Back to sign in                                     | Zurück zum Anmelden                                                |
  | Language: English                                   | Sprache: Deutsch                                                   |
  | English                                             | English                                                            |
  | Switch to dark theme                                | Zum dunklen Theme wechseln                                         |
  | pulk                                                | pulk                                                               |

- **Markup:**

  ```html
  <main class="hx-auth-card">
    <div>
      <h1>This link has expired</h1>
      <p class="hx-hint">Reset links are valid for 30 minutes and work once.</p>
    </div>
    <a class="hx-btn" href="login-desktop-reset.dc.html">Request a new link</a>
    <a class="hx-link" href="login-desktop-sign-in.dc.html">Back to sign in</a>
  </main>
  ```

## Reset – no email service

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** The card holds the heading "Reset your password" with the hint "No email service is set up on this hub. Reset the password on the machine the hub runs on.", a code block (`hx-code`) with the head "Terminal on the hub" and the command `$ pulk hub reset-password sam@example.com`, and the link "Back to sign in".
- **Transitions:**
  - "Back to sign in" → "Sign in"

- **Copy:**

  | English                                                                                    | German                                                                                                                |
  | ------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------- |
  | Reset your password                                                                        | Passwort zurücksetzen                                                                                                 |
  | No email service is set up on this hub. Reset the password on the machine the hub runs on. | Auf diesem Hub ist kein E-Mail-Dienst eingerichtet. Setz das Passwort auf der Maschine zurück, auf der der Hub läuft. |
  | Terminal on the hub                                                                        | Terminal auf dem Hub                                                                                                  |
  | $                                                                                          | $                                                                                                                     |
  | pulk hub reset-password sam@example.com                                                    | pulk hub reset-password sam@example.com                                                                               |
  | Back to sign in                                                                            | Zurück zum Anmelden                                                                                                   |
  | Language: English                                                                          | Sprache: Deutsch                                                                                                      |
  | English                                                                                    | English                                                                                                               |
  | Switch to dark theme                                                                       | Zum dunklen Theme wechseln                                                                                            |
  | pulk                                                                                       | pulk                                                                                                                  |

- **Markup:**

  ```html
  <main class="hx-auth-card">
    <div>
      <h1>Reset your password</h1>
      <p class="hx-hint">No email service is set up on this hub. Reset the password on the machine the hub runs on.</p>
    </div>
    <div class="hx-code">
      <div class="hx-code-head">
        <span>Terminal on the hub</span>
      </div>
      <pre><span class="t-prompt">$</span> pulk hub reset-password sam@example.com</pre>
    </div>
    <a class="hx-link" href="login-desktop-sign-in.dc.html">Back to sign in</a>
  </main>
  ```

## Create account

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** The card holds the heading "Create account" with the hint "You get your own space on this hub.", the fields Name, Handle (mono, with the hint about @handle below), Email (with the hint "We send a code to confirm it.") and Password, the consent checkbox (`hx-check`) "I agree to the Terms of Service and the Privacy Policy.", the primary "Create account" (full width), and below it the hint "Already have an account?" with the link "Sign in".
- **Transitions:**
  - "Create account" → "Create account – creating", then "Confirm email"; invalid fields → "Create account – error"
  - The checkbox → toggles the consent
  - "Sign in" → "Sign in"
  - "English" (language button) → "Sign in – language menu"
  - Theme button → switches between light and dark theme

- **Copy:**

  | English                                                                 | German                                                                       |
  | ----------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
  | Create account                                                          | Konto erstellen                                                              |
  | You get your own space on this hub.                                     | Du bekommst deinen eigenen Bereich auf diesem Hub.                           |
  | Name                                                                    | Name                                                                         |
  | What's your name?                                                       | Wie heißt du?                                                                |
  | Handle                                                                  | Handle                                                                       |
  | e.g. jo                                                                 | z. B. jo                                                                     |
  | Others mention you with @handle. Lowercase letters, digits and hyphens. | Andere erwähnen dich mit @handle. Kleinbuchstaben, Ziffern und Bindestriche. |
  | Email                                                                   | E-Mail                                                                       |
  | you@example.com                                                         | you@example.com                                                              |
  | We send a code to confirm it.                                           | Wir schicken einen Code zur Bestätigung.                                     |
  | Password                                                                | Passwort                                                                     |
  | At least 12 characters                                                  | Mindestens 12 Zeichen                                                        |
  | I agree to the Terms of Service and the Privacy Policy.                 | Ich stimme den Nutzungsbedingungen und der Datenschutzerklärung zu.          |
  | Already have an account?                                                | Du hast schon ein Konto?                                                     |
  | Sign in                                                                 | Anmelden                                                                     |
  | Language: English                                                       | Sprache: Deutsch                                                             |
  | English                                                                 | English                                                                      |
  | Switch to dark theme                                                    | Zum dunklen Theme wechseln                                                   |
  | pulk                                                                    | pulk                                                                         |

- **Markup:**

  ```html
  <main class="hx-auth-card">
    <div>
      <h1>Create account</h1>
      <p class="hx-hint">You get your own space on this hub.</p>
    </div>
    <label class="hx-field">
      <span class="hx-label">Name</span>
      <input class="hx-input" autocomplete="name" placeholder="What's your name?" value="">
    </label>
    <label class="hx-field">
      <span class="hx-label">Handle</span>
      <input class="hx-input hx-input--mono" autocomplete="username" placeholder="e.g. jo" value="">
      <span class="hx-hint">Others mention you with @handle. Lowercase letters, digits and hyphens.</span>
    </label>
    <label class="hx-field">
      <span class="hx-label">Email</span>
      <input class="hx-input" type="email" autocomplete="email" placeholder="you@example.com" value="">
      <span class="hx-hint">We send a code to confirm it.</span>
    </label>
    <label class="hx-field">
      <span class="hx-label">Password</span>
      <input class="hx-input" type="password" autocomplete="new-password" placeholder="At least 12 characters" value="">
    </label>
    <button type="button" role="checkbox" aria-checked="false" class="hx-check">
      <span class="hx-checkbox" aria-hidden="true"></span>
      <span>I agree to the Terms of Service and the Privacy Policy.</span>
    </button>
    <a class="hx-btn" href="signup-desktop-verify.dc.html">Create account</a>
    <span class="hx-hint">Already have an account? <a class="hx-link" href="login-desktop-sign-in.dc.html">Sign in</a></span>
  </main>
  ```

## Create account – creating

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** As "Create account", with all fields filled and disabled (Jo Example, jo, jo@example.com, the password as dots), the checkbox checked, and the primary button busy: a walking mark and "Creating account …".
- **Transitions:**
  - Created → "Confirm email"

- **Copy:**

  | English                                                 | German                                                              |
  | ------------------------------------------------------- | ------------------------------------------------------------------- |
  | Create account                                          | Konto erstellen                                                     |
  | You get your own space on this hub.                     | Du bekommst deinen eigenen Bereich auf diesem Hub.                  |
  | Name                                                    | Name                                                                |
  | Handle                                                  | Handle                                                              |
  | Email                                                   | E-Mail                                                              |
  | Password                                                | Passwort                                                            |
  | I agree to the Terms of Service and the Privacy Policy. | Ich stimme den Nutzungsbedingungen und der Datenschutzerklärung zu. |
  | Creating account …                                      | Erstellt Konto …                                                    |
  | Already have an account?                                | Du hast schon ein Konto?                                            |
  | Sign in                                                 | Anmelden                                                            |
  | Jo Example                                              | Jo Example                                                          |
  | jo                                                      | jo                                                                  |
  | jo@example.com                                          | jo@example.com                                                      |
  | Language: English                                       | Sprache: Deutsch                                                    |
  | English                                                 | English                                                             |
  | Switch to dark theme                                    | Zum dunklen Theme wechseln                                          |
  | pulk                                                    | pulk                                                                |

- **Markup:**

  ```html
  <main class="hx-auth-card">
    <div>
      <h1>Create account</h1>
      <p class="hx-hint">You get your own space on this hub.</p>
    </div>
    <label class="hx-field">
      <span class="hx-label">Name</span>
      <input class="hx-input" autocomplete="name" value="Jo Example" disabled>
    </label>
    <label class="hx-field">
      <span class="hx-label">Handle</span>
      <input class="hx-input hx-input--mono" autocomplete="username" value="jo" disabled>
    </label>
    <label class="hx-field">
      <span class="hx-label">Email</span>
      <input class="hx-input" type="email" autocomplete="email" value="jo@example.com" disabled>
    </label>
    <label class="hx-field">
      <span class="hx-label">Password</span>
      <input class="hx-input" type="password" autocomplete="new-password" value="correct-horse-12" disabled>
    </label>
    <button type="button" role="checkbox" aria-checked="true" class="hx-check">
      <span class="hx-checkbox" aria-hidden="true"></span>
      <span>I agree to the Terms of Service and the Privacy Policy.</span>
    </button>
    <button type="button" class="hx-btn hx-btn--busy" disabled aria-busy="true"><span class="hx-mark" data-state="thinking" aria-hidden="true"></span>Creating account …</button>
    <span class="hx-hint">Already have an account? <a class="hx-link" href="login-desktop-sign-in.dc.html">Sign in</a></span>
  </main>
  ```

## Create account – error

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** As "Create account", filled in with three invalid fields, each marked invalid with an error hint (`hx-hint--error`) below it in place of its normal hint: Handle "sam" → "@sam is already taken.", Email "jo@example" → "This email address does not look right.", Password → "5 more characters. The password needs at least 12.". The checkbox is checked.
- **Transitions:**
  - Correcting the fields and "Create account" → "Create account – creating"
  - "Sign in" → "Sign in"

- **Copy:**

  | English                                                 | German                                                              |
  | ------------------------------------------------------- | ------------------------------------------------------------------- |
  | Create account                                          | Konto erstellen                                                     |
  | You get your own space on this hub.                     | Du bekommst deinen eigenen Bereich auf diesem Hub.                  |
  | Name                                                    | Name                                                                |
  | Handle                                                  | Handle                                                              |
  | @sam is already taken.                                  | @sam ist schon vergeben.                                            |
  | Email                                                   | E-Mail                                                              |
  | This email address does not look right.                 | Diese E-Mail-Adresse sieht nicht richtig aus.                       |
  | Password                                                | Passwort                                                            |
  | 5 more characters. The password needs at least 12.      | Noch 5 Zeichen. Das Passwort braucht mindestens 12.                 |
  | I agree to the Terms of Service and the Privacy Policy. | Ich stimme den Nutzungsbedingungen und der Datenschutzerklärung zu. |
  | Already have an account?                                | Du hast schon ein Konto?                                            |
  | Sign in                                                 | Anmelden                                                            |
  | Jo Example                                              | Jo Example                                                          |
  | sam                                                     | sam                                                                 |
  | jo@example                                              | jo@example                                                          |
  | Language: English                                       | Sprache: Deutsch                                                    |
  | English                                                 | English                                                             |
  | Switch to dark theme                                    | Zum dunklen Theme wechseln                                          |
  | pulk                                                    | pulk                                                                |

- **Markup:**

  ```html
  <main class="hx-auth-card">
    <div>
      <h1>Create account</h1>
      <p class="hx-hint">You get your own space on this hub.</p>
    </div>
    <label class="hx-field">
      <span class="hx-label">Name</span>
      <input class="hx-input" autocomplete="name" value="Jo Example">
    </label>
    <label class="hx-field">
      <span class="hx-label">Handle</span>
      <input class="hx-input hx-input--mono" autocomplete="username" value="sam" aria-invalid="true">
      <span class="hx-hint hx-hint--error" role="alert">@sam is already taken.</span>
    </label>
    <label class="hx-field">
      <span class="hx-label">Email</span>
      <input class="hx-input" type="email" autocomplete="email" value="jo@example" aria-invalid="true">
      <span class="hx-hint hx-hint--error" role="alert">This email address does not look right.</span>
    </label>
    <label class="hx-field">
      <span class="hx-label">Password</span>
      <input class="hx-input" type="password" autocomplete="new-password" value="short12" aria-invalid="true">
      <span class="hx-hint hx-hint--error" role="alert">5 more characters. The password needs at least 12.</span>
    </label>
    <button type="button" role="checkbox" aria-checked="true" class="hx-check">
      <span class="hx-checkbox" aria-hidden="true"></span>
      <span>I agree to the Terms of Service and the Privacy Policy.</span>
    </button>
    <a class="hx-btn" href="signup-desktop-verify.dc.html">Create account</a>
    <span class="hx-hint">Already have an account? <a class="hx-link" href="login-desktop-sign-in.dc.html">Sign in</a></span>
  </main>
  ```

## Confirm email

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** The card holds the heading "Confirm your email" with the hint naming the address and the 15 minutes, a field "Code" (`hx-input--code`: mono, 20px, wide letter spacing, centred, placeholder "000000"), the primary "Confirm" and a line of two links: "Send the code again" and "Change email". "Confirm" is disabled while the field is empty.
- **Transitions:**
  - Six digits entered → "Confirm email – code entered"
  - "Send the code again" → sends a new code ("Confirm email")
  - "Change email" → "Create account"

- **Copy:**

  | English                                                                      | German                                                                               |
  | ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
  | Confirm your email                                                           | E-Mail bestätigen                                                                    |
  | We have sent a six-digit code to jo@example.com. It is valid for 15 minutes. | Wir haben einen sechsstelligen Code an jo@example.com geschickt. Er gilt 15 Minuten. |
  | Code                                                                         | Code                                                                                 |
  | 000000                                                                       | 000000                                                                               |
  | Confirm                                                                      | Bestätigen                                                                           |
  | Send the code again                                                          | Code erneut senden                                                                   |
  | Change email                                                                 | E-Mail ändern                                                                        |
  | Language: English                                                            | Sprache: Deutsch                                                                     |
  | English                                                                      | English                                                                              |
  | Switch to dark theme                                                         | Zum dunklen Theme wechseln                                                           |
  | pulk                                                                         | pulk                                                                                 |

- **Markup:**

  ```html
  <main class="hx-auth-card">
    <div>
      <h1>Confirm your email</h1>
      <p class="hx-hint">We have sent a six-digit code to jo@example.com. It is valid for 15 minutes.</p>
    </div>
    <label class="hx-field">
      <span class="hx-label">Code</span>
      <input class="hx-input hx-input--mono hx-input--code" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="000000" value="">
    </label>
    <button type="button" class="hx-btn" disabled>Confirm</button>
    <div class="hx-auth-links">
      <a class="hx-link" href="signup-desktop-verify.dc.html">Send the code again</a>
      <a class="hx-link" href="signup-desktop-form.dc.html">Change email</a>
    </div>
  </main>
  ```

## Confirm email – code entered

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** As "Confirm email", with "482913" in the field and "Confirm" enabled.
- **Transitions:**
  - "Confirm" → "Avatar – penguin editor"; a wrong code → "Confirm email – wrong code"; an expired code → "Confirm email – code expired"
  - "Send the code again" → "Confirm email"
  - "Change email" → "Create account"

- **Copy:**

  | English                                                                      | German                                                                               |
  | ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
  | Confirm your email                                                           | E-Mail bestätigen                                                                    |
  | We have sent a six-digit code to jo@example.com. It is valid for 15 minutes. | Wir haben einen sechsstelligen Code an jo@example.com geschickt. Er gilt 15 Minuten. |
  | Code                                                                         | Code                                                                                 |
  | Confirm                                                                      | Bestätigen                                                                           |
  | Send the code again                                                          | Code erneut senden                                                                   |
  | Change email                                                                 | E-Mail ändern                                                                        |
  | 482913                                                                       | 482913                                                                               |
  | Language: English                                                            | Sprache: Deutsch                                                                     |
  | English                                                                      | English                                                                              |
  | Switch to dark theme                                                         | Zum dunklen Theme wechseln                                                           |
  | pulk                                                                         | pulk                                                                                 |

- **Markup:**

  ```html
  <main class="hx-auth-card">
    <div>
      <h1>Confirm your email</h1>
      <p class="hx-hint">We have sent a six-digit code to jo@example.com. It is valid for 15 minutes.</p>
    </div>
    <label class="hx-field">
      <span class="hx-label">Code</span>
      <input class="hx-input hx-input--mono hx-input--code" inputmode="numeric" autocomplete="one-time-code" maxlength="6" value="482913">
    </label>
    <a class="hx-btn" href="signup-desktop-avatar.dc.html">Confirm</a>
    <div class="hx-auth-links">
      <a class="hx-link" href="signup-desktop-verify.dc.html">Send the code again</a>
      <a class="hx-link" href="signup-desktop-form.dc.html">Change email</a>
    </div>
  </main>
  ```

## Confirm email – wrong code

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** As "Confirm email – code entered", with the field marked invalid and the error hint below it: "That code is not correct. Check the email and try again.".
- **Transitions:**
  - "Confirm" → "Avatar – penguin editor" once the code is right
  - "Send the code again" → "Confirm email"
  - "Change email" → "Create account"

- **Copy:**

  | English                                                                      | German                                                                               |
  | ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
  | Confirm your email                                                           | E-Mail bestätigen                                                                    |
  | We have sent a six-digit code to jo@example.com. It is valid for 15 minutes. | Wir haben einen sechsstelligen Code an jo@example.com geschickt. Er gilt 15 Minuten. |
  | Code                                                                         | Code                                                                                 |
  | That code is not correct. Check the email and try again.                     | Der Code stimmt nicht. Prüf die E-Mail und versuch es erneut.                        |
  | Confirm                                                                      | Bestätigen                                                                           |
  | Send the code again                                                          | Code erneut senden                                                                   |
  | Change email                                                                 | E-Mail ändern                                                                        |
  | 482913                                                                       | 482913                                                                               |
  | Language: English                                                            | Sprache: Deutsch                                                                     |
  | English                                                                      | English                                                                              |
  | Switch to dark theme                                                         | Zum dunklen Theme wechseln                                                           |
  | pulk                                                                         | pulk                                                                                 |

- **Markup:**

  ```html
  <main class="hx-auth-card">
    <div>
      <h1>Confirm your email</h1>
      <p class="hx-hint">We have sent a six-digit code to jo@example.com. It is valid for 15 minutes.</p>
    </div>
    <label class="hx-field">
      <span class="hx-label">Code</span>
      <input class="hx-input hx-input--mono hx-input--code" inputmode="numeric" autocomplete="one-time-code" maxlength="6" value="482913" aria-invalid="true">
      <span class="hx-hint hx-hint--error" role="alert">That code is not correct. Check the email and try again.</span>
    </label>
    <a class="hx-btn" href="signup-desktop-avatar.dc.html">Confirm</a>
    <div class="hx-auth-links">
      <a class="hx-link" href="signup-desktop-verify.dc.html">Send the code again</a>
      <a class="hx-link" href="signup-desktop-form.dc.html">Change email</a>
    </div>
  </main>
  ```

## Confirm email – code expired

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** The card holds the heading "Confirm your email" with its hint, an error box (`hx-auth-error`) "This code has expired.", the primary "Send a new code" (full width) and the link "Change email". No code field.
- **Transitions:**
  - "Send a new code" → "Confirm email"
  - "Change email" → "Create account"

- **Copy:**

  | English                                                                      | German                                                                               |
  | ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
  | Confirm your email                                                           | E-Mail bestätigen                                                                    |
  | We have sent a six-digit code to jo@example.com. It is valid for 15 minutes. | Wir haben einen sechsstelligen Code an jo@example.com geschickt. Er gilt 15 Minuten. |
  | This code has expired.                                                       | Dieser Code ist abgelaufen.                                                          |
  | Send a new code                                                              | Neuen Code senden                                                                    |
  | Change email                                                                 | E-Mail ändern                                                                        |
  | Language: English                                                            | Sprache: Deutsch                                                                     |
  | English                                                                      | English                                                                              |
  | Switch to dark theme                                                         | Zum dunklen Theme wechseln                                                           |
  | pulk                                                                         | pulk                                                                                 |

- **Markup:**

  ```html
  <main class="hx-auth-card">
    <div>
      <h1>Confirm your email</h1>
      <p class="hx-hint">We have sent a six-digit code to jo@example.com. It is valid for 15 minutes.</p>
    </div>
    <div class="hx-auth-error" role="alert">This code has expired.</div>
    <a class="hx-btn" href="signup-desktop-verify.dc.html">Send a new code</a>
    <div class="hx-auth-links">
      <a class="hx-link" href="signup-desktop-form.dc.html">Change email</a>
    </div>
  </main>
  ```

## Accept invitation

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** The card holds the heading "Accept invitation" with the hint "Sam has invited you to this hub. The invitation is valid for 6 more days.", the fields Name, Handle (with its hint), Email and Password, the primary "Join" (full width), and the hint "Already have an account?" with the link "Sign in". There is no consent checkbox. "Join" is disabled while the fields are empty.
- **Transitions:**
  - All fields filled → "Accept invitation – filled in"
  - "Sign in" → "Sign in"
  - "English" (language button) → "Sign in – language menu"
  - Theme button → switches between light and dark theme

- **Copy:**

  | English                                                                   | German                                                                       |
  | ------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
  | Accept invitation                                                         | Einladung annehmen                                                           |
  | Sam has invited you to this hub. The invitation is valid for 6 more days. | Sam hat dich auf diesen Hub eingeladen. Die Einladung gilt noch 6 Tage.      |
  | Name                                                                      | Name                                                                         |
  | What's your name?                                                         | Wie heißt du?                                                                |
  | Handle                                                                    | Handle                                                                       |
  | e.g. jo                                                                   | z. B. jo                                                                     |
  | Others mention you with @handle. Lowercase letters, digits and hyphens.   | Andere erwähnen dich mit @handle. Kleinbuchstaben, Ziffern und Bindestriche. |
  | Email                                                                     | E-Mail                                                                       |
  | you@example.com                                                           | you@example.com                                                              |
  | Password                                                                  | Passwort                                                                     |
  | At least 12 characters                                                    | Mindestens 12 Zeichen                                                        |
  | Join                                                                      | Beitreten                                                                    |
  | Already have an account?                                                  | Du hast schon ein Konto?                                                     |
  | Sign in                                                                   | Anmelden                                                                     |
  | Language: English                                                         | Sprache: Deutsch                                                             |
  | English                                                                   | English                                                                      |
  | Switch to dark theme                                                      | Zum dunklen Theme wechseln                                                   |
  | pulk                                                                      | pulk                                                                         |

- **Markup:**

  ```html
  <main class="hx-auth-card">
    <div>
      <h1>Accept invitation</h1>
      <p class="hx-hint">Sam has invited you to this hub. The invitation is valid for 6 more days.</p>
    </div>
    <label class="hx-field">
      <span class="hx-label">Name</span>
      <input class="hx-input" autocomplete="name" placeholder="What's your name?" value="">
    </label>
    <label class="hx-field">
      <span class="hx-label">Handle</span>
      <input class="hx-input hx-input--mono" autocomplete="username" placeholder="e.g. jo" value="">
      <span class="hx-hint">Others mention you with @handle. Lowercase letters, digits and hyphens.</span>
    </label>
    <label class="hx-field">
      <span class="hx-label">Email</span>
      <input class="hx-input" type="email" autocomplete="email" placeholder="you@example.com" value="">
    </label>
    <label class="hx-field">
      <span class="hx-label">Password</span>
      <input class="hx-input" type="password" autocomplete="new-password" placeholder="At least 12 characters" value="">
    </label>
    <button type="button" class="hx-btn" disabled>Join</button>
    <span class="hx-hint">Already have an account? <a class="hx-link" href="login-desktop-sign-in.dc.html">Sign in</a></span>
  </main>
  ```

## Accept invitation – filled in

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** As "Accept invitation", with the fields filled (Jo Example, jo, jo@example.com, the password as dots) and "Join" enabled.
- **Transitions:**
  - "Join" → "Avatar – penguin editor" (an invited address needs no email code)
  - "Sign in" → "Sign in"

- **Copy:**

  | English                                                                   | German                                                                       |
  | ------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
  | Accept invitation                                                         | Einladung annehmen                                                           |
  | Sam has invited you to this hub. The invitation is valid for 6 more days. | Sam hat dich auf diesen Hub eingeladen. Die Einladung gilt noch 6 Tage.      |
  | Name                                                                      | Name                                                                         |
  | Handle                                                                    | Handle                                                                       |
  | Others mention you with @handle. Lowercase letters, digits and hyphens.   | Andere erwähnen dich mit @handle. Kleinbuchstaben, Ziffern und Bindestriche. |
  | Email                                                                     | E-Mail                                                                       |
  | Password                                                                  | Passwort                                                                     |
  | Join                                                                      | Beitreten                                                                    |
  | Already have an account?                                                  | Du hast schon ein Konto?                                                     |
  | Sign in                                                                   | Anmelden                                                                     |
  | Jo Example                                                                | Jo Example                                                                   |
  | jo                                                                        | jo                                                                           |
  | jo@example.com                                                            | jo@example.com                                                               |
  | Language: English                                                         | Sprache: Deutsch                                                             |
  | English                                                                   | English                                                                      |
  | Switch to dark theme                                                      | Zum dunklen Theme wechseln                                                   |
  | pulk                                                                      | pulk                                                                         |

- **Markup:**

  ```html
  <main class="hx-auth-card">
    <div>
      <h1>Accept invitation</h1>
      <p class="hx-hint">Sam has invited you to this hub. The invitation is valid for 6 more days.</p>
    </div>
    <label class="hx-field">
      <span class="hx-label">Name</span>
      <input class="hx-input" autocomplete="name" value="Jo Example">
    </label>
    <label class="hx-field">
      <span class="hx-label">Handle</span>
      <input class="hx-input hx-input--mono" autocomplete="username" value="jo">
      <span class="hx-hint">Others mention you with @handle. Lowercase letters, digits and hyphens.</span>
    </label>
    <label class="hx-field">
      <span class="hx-label">Email</span>
      <input class="hx-input" type="email" autocomplete="email" value="jo@example.com">
    </label>
    <label class="hx-field">
      <span class="hx-label">Password</span>
      <input class="hx-input" type="password" autocomplete="new-password" value="correct-horse-12">
    </label>
    <a class="hx-btn" href="signup-desktop-avatar.dc.html">Join</a>
    <span class="hx-hint">Already have an account? <a class="hx-link" href="login-desktop-sign-in.dc.html">Sign in</a></span>
  </main>
  ```

## Invitation – expired

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** The card holds the heading "This invitation has expired" with the hint "Ask the person who invited you to send a new one." and the link "Back to sign in". No button.
- **Transitions:**
  - "Back to sign in" → "Sign in"

- **Copy:**

  | English                                           | German                                                   |
  | ------------------------------------------------- | -------------------------------------------------------- |
  | This invitation has expired                       | Diese Einladung ist abgelaufen                           |
  | Ask the person who invited you to send a new one. | Bitte die Person, die dich eingeladen hat, um eine neue. |
  | Back to sign in                                   | Zurück zum Anmelden                                      |
  | Language: English                                 | Sprache: Deutsch                                         |
  | English                                           | English                                                  |
  | Switch to dark theme                              | Zum dunklen Theme wechseln                               |
  | pulk                                              | pulk                                                     |

- **Markup:**

  ```html
  <main class="hx-auth-card">
    <div>
      <h1>This invitation has expired</h1>
      <p class="hx-hint">Ask the person who invited you to send a new one.</p>
    </div>
    <a class="hx-link" href="login-desktop-sign-in.dc.html">Back to sign in</a>
  </main>
  ```

## Sign-up closed

- **Artifact version:** `1796091092-8b90`
- **Issue:** #68
- **What shows:** What the sign-up address shows while the hub takes no new accounts (`auth.signup: closed` once the first user exists). The card holds the heading "Sign-up is closed" with the hint "This hub takes no new accounts. Ask the person who runs it for access." and the link "Back to sign in". No form and no button, built like "Invitation – expired".
- **Transitions:**
  - "Back to sign in" → "Sign in – sign-up closed"
  - "English" (language button) → the language menu
  - Theme button → switches between light and dark theme

- **Copy:**

  | English                                                                | German                                                                                        |
  | ---------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
  | Sign-up is closed                                                      | Registrierung geschlossen                                                                     |
  | This hub takes no new accounts. Ask the person who runs it for access. | Dieser Hub nimmt keine neuen Konten an. Frag die Person, die ihn betreibt, nach einem Zugang. |
  | Back to sign in                                                        | Zurück zum Anmelden                                                                           |
  | Language: English                                                      | Sprache: Deutsch                                                                              |
  | English                                                                | English                                                                                       |
  | Switch to dark theme                                                   | Zum dunklen Theme wechseln                                                                    |
  | pulk                                                                   | pulk                                                                                          |

- **Markup:**

  ```html
  <main class="hx-auth-card">
    <div>
      <h1>Sign-up is closed</h1>
      <p class="hx-hint">This hub takes no new accounts. Ask the person who runs it for access.</p>
    </div>
    <a class="hx-link" href="login-desktop-sign-in.dc.html">Back to sign in</a>
  </main>
  ```

## Avatar – penguin editor

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** The card holds the heading "Choose your avatar" with its hint, then a large preview of the avatar centred (a penguin with hard hat on glacier ground, an image named "Penguin, hard hat, glacier background") with a small "Shuffle" button, then a segmented pair of small buttons "Penguin" (pressed, `hx-btn--secondary`) and "Photo" (`hx-btn--ghost`) as the group "Avatar type", then two fields: "Accessory" (a row of eight square buttons, each a small penguin wearing the accessory; the pressed one, "Hard hat", is outlined) and "Background" (a row of eight round colour swatches, "Glacier" pressed) with the hint "The accessory takes the same color.". At the bottom the primary "Continue". The preview, the type pair, the tiles and the swatches are styled in the screen only (no `hx-` class).
- **Transitions:**
  - "Shuffle" → a random penguin
  - "Photo" → "Avatar – photo upload"
  - An accessory tile or a swatch → changes the preview
  - "Continue" → saves the avatar; the app opens

- **Copy:**

  | English                                                                                           | German                                                                                                               |
  | ------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
  | Choose your avatar                                                                                | Avatar wählen                                                                                                        |
  | We picked a random penguin for you. Keep it, change it here, or change it later in your settings. | Wir haben dir einen zufälligen Pinguin ausgesucht. Behalte ihn, ändere ihn hier oder später in deinen Einstellungen. |
  | Penguin, hard hat, glacier background                                                             | Pinguin, Helm, Hintergrund Gletscher                                                                                 |
  | Shuffle                                                                                           | Zufällig                                                                                                             |
  | Avatar type                                                                                       | Avatar-Art                                                                                                           |
  | Penguin                                                                                           | Pinguin                                                                                                              |
  | Photo                                                                                             | Foto                                                                                                                 |
  | Accessory                                                                                         | Accessoire                                                                                                           |
  | No accessory                                                                                      | Ohne Accessoire                                                                                                      |
  | Scarf                                                                                             | Schal                                                                                                                |
  | Beanie                                                                                            | Mütze                                                                                                                |
  | Glasses                                                                                           | Brille                                                                                                               |
  | Headphones                                                                                        | Kopfhörer                                                                                                            |
  | Bow tie                                                                                           | Fliege                                                                                                               |
  | Crest                                                                                             | Schopf                                                                                                               |
  | Hard hat                                                                                          | Helm                                                                                                                 |
  | Background                                                                                        | Hintergrund                                                                                                          |
  | Amber                                                                                             | Bernstein                                                                                                            |
  | Glacier                                                                                           | Gletscher                                                                                                            |
  | Coral                                                                                             | Koralle                                                                                                              |
  | Violet                                                                                            | Violett                                                                                                              |
  | Green                                                                                             | Grün                                                                                                                 |
  | Pink                                                                                              | Pink                                                                                                                 |
  | Yellow                                                                                            | Gelb                                                                                                                 |
  | Orange                                                                                            | Orange                                                                                                               |
  | The accessory takes the same color.                                                               | Das Accessoire bekommt dieselbe Farbe.                                                                               |
  | Continue                                                                                          | Weiter                                                                                                               |
  | Language: English                                                                                 | Sprache: Deutsch                                                                                                     |
  | English                                                                                           | English                                                                                                              |
  | Switch to dark theme                                                                              | Zum dunklen Theme wechseln                                                                                           |
  | pulk                                                                                              | pulk                                                                                                                 |
  | Penguin, no accessory, pink background                                                            | Pinguin, ohne Accessoire, Hintergrund Pink                                                                           |

- **Markup:**

  ```html
  <main class="hx-auth-card">
    <div>
      <h1>Choose your avatar</h1>
      <p class="hx-hint">We picked a random penguin for you. Keep it, change it here, or change it later in your settings.</p>
    </div>
    <div>
      <span class="hx-avatar hx-avatar--pg" data-state="static" role="img" aria-label="Penguin, hard hat, glacier background">
        <!-- penguin -->
      </span>
    </div>
    <div>
      <button type="button" class="hx-btn hx-btn--ghost hx-btn--sm"><svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1.5 4h2.2c2.6 0 3.6 6 6.4 6h2.4M10.5 8l2 2-2 2M1.5 10h2.2c.9 0 1.6-.7 2.2-1.6M8 5.4c.6-.8 1.3-1.4 2.1-1.4h2.4M10.5 2l2 2-2 2"></path></svg>Shuffle</button>
    </div>
    <div>
      <div role="group" aria-label="Avatar type">
        <button type="button" class="hx-btn hx-btn--sm hx-btn--secondary" aria-pressed="true">Penguin</button>
        <button type="button" class="hx-btn hx-btn--sm hx-btn--ghost" aria-pressed="false">Photo</button>
      </div>
      <div>
        <div class="hx-field">
          <span class="hx-label" id="acc-lbl">Accessory</span>
          <div role="group" aria-labelledby="acc-lbl">
            <button type="button" aria-pressed="false" aria-label="No accessory" title="No accessory">
              <span class="hx-avatar hx-avatar--pg" data-state="static" aria-hidden="true">
                <!-- penguin -->
              </span>
            </button>
            <button type="button" aria-pressed="false" aria-label="Scarf" title="Scarf">
              <span class="hx-avatar hx-avatar--pg" data-state="static" aria-hidden="true">
                <!-- penguin -->
              </span>
            </button>
            <button type="button" aria-pressed="false" aria-label="Beanie" title="Beanie">
              <span class="hx-avatar hx-avatar--pg" data-state="static" aria-hidden="true">
                <!-- penguin -->
              </span>
            </button>
            <button type="button" aria-pressed="false" aria-label="Glasses" title="Glasses">
              <span class="hx-avatar hx-avatar--pg" data-state="static" aria-hidden="true">
                <!-- penguin -->
              </span>
            </button>
            <button type="button" aria-pressed="false" aria-label="Headphones" title="Headphones">
              <span class="hx-avatar hx-avatar--pg" data-state="static" aria-hidden="true">
                <!-- penguin -->
              </span>
            </button>
            <button type="button" aria-pressed="false" aria-label="Bow tie" title="Bow tie">
              <span class="hx-avatar hx-avatar--pg" data-state="static" aria-hidden="true">
                <!-- penguin -->
              </span>
            </button>
            <button type="button" aria-pressed="false" aria-label="Crest" title="Crest">
              <span class="hx-avatar hx-avatar--pg" data-state="static" aria-hidden="true">
                <!-- penguin -->
              </span>
            </button>
            <button type="button" aria-pressed="true" aria-label="Hard hat" title="Hard hat">
              <span class="hx-avatar hx-avatar--pg" data-state="static" aria-hidden="true">
                <!-- penguin -->
              </span>
            </button>
          </div>
        </div>
        <div class="hx-field">
          <span class="hx-label" id="bg-lbl">Background</span>
          <div role="group" aria-labelledby="bg-lbl">
            <button type="button" aria-pressed="false" aria-label="Amber" title="Amber"></button>
            <button type="button" aria-pressed="true" aria-label="Glacier" title="Glacier"></button>
            <button type="button" aria-pressed="false" aria-label="Coral" title="Coral"></button>
            <button type="button" aria-pressed="false" aria-label="Violet" title="Violet"></button>
            <button type="button" aria-pressed="false" aria-label="Green" title="Green"></button>
            <button type="button" aria-pressed="false" aria-label="Pink" title="Pink"></button>
            <button type="button" aria-pressed="false" aria-label="Yellow" title="Yellow"></button>
            <button type="button" aria-pressed="false" aria-label="Orange" title="Orange"></button>
          </div>
          <span class="hx-hint">The accessory takes the same color.</span>
        </div>
      </div>
      <button type="button" class="hx-btn">Continue</button>
    </div>
  </main>
  ```

## Avatar – photo upload

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** As "Avatar – penguin editor", with "Photo" pressed: the preview is an empty round placeholder with a camera icon, the accessory and background fields are gone, and in their place an outline button "Upload a photo" (a label around a hidden file input for JPG and PNG) with the hint "JPG or PNG, up to 5 MB. You choose the area in the next step.". "Continue" stays.
- **Transitions:**
  - "Upload a photo" → the file picker; a chosen file → "Avatar – crop photo"
  - "Penguin" → "Avatar – penguin editor"
  - "Continue" → keeps the penguin; the app opens

- **Copy:**

  | English                                                                                           | German                                                                                                               |
  | ------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
  | Choose your avatar                                                                                | Avatar wählen                                                                                                        |
  | We picked a random penguin for you. Keep it, change it here, or change it later in your settings. | Wir haben dir einen zufälligen Pinguin ausgesucht. Behalte ihn, ändere ihn hier oder später in deinen Einstellungen. |
  | Avatar type                                                                                       | Avatar-Art                                                                                                           |
  | Penguin                                                                                           | Pinguin                                                                                                              |
  | Photo                                                                                             | Foto                                                                                                                 |
  | Upload a photo                                                                                    | Foto hochladen                                                                                                       |
  | JPG or PNG, up to 5 MB. You choose the area in the next step.                                     | JPG oder PNG, bis 5 MB. Den Ausschnitt wählst du im nächsten Schritt.                                                |
  | Continue                                                                                          | Weiter                                                                                                               |
  | Language: English                                                                                 | Sprache: Deutsch                                                                                                     |
  | English                                                                                           | English                                                                                                              |
  | Switch to dark theme                                                                              | Zum dunklen Theme wechseln                                                                                           |
  | pulk                                                                                              | pulk                                                                                                                 |

- **Markup:**

  ```html
  <main class="hx-auth-card">
    <div>
      <h1>Choose your avatar</h1>
      <p class="hx-hint">We picked a random penguin for you. Keep it, change it here, or change it later in your settings.</p>
    </div>
    <div>
      <span aria-hidden="true">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M4 8h3l1.5-2h7L17 8h3v11H4z"></path>
          <circle cx="12" cy="13" r="3.5"></circle>
        </svg>
      </span>
    </div>
    <div>
      <div role="group" aria-label="Avatar type">
        <button type="button" class="hx-btn hx-btn--sm hx-btn--ghost" aria-pressed="false">Penguin</button>
        <button type="button" class="hx-btn hx-btn--sm hx-btn--secondary" aria-pressed="true">Photo</button>
      </div>
      <div>
        <label class="hx-btn hx-btn--outline">Upload a photo<input type="file" accept="image/png,image/jpeg"></label>
        <span class="hx-hint">JPG or PNG, up to 5 MB. You choose the area in the next step.</span>
      </div>
      <button type="button" class="hx-btn">Continue</button>
    </div>
  </main>
  ```

## Avatar – crop photo

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** The card holds the heading "Crop your photo" with the hint "Drag the photo to move it and scroll to zoom. The frame shows what others will see.", a square photo area (focusable, a group named for its keyboard use) with the photo and a round frame over it (styled in the screen only), and a row of buttons at the bottom: ghost "Cancel" and primary "Use photo".
- **Transitions:**
  - Drag, arrow keys → moves the photo; scroll, pinch, `+` `-` → zooms
  - "Use photo" → "Avatar – photo chosen"
  - "Cancel" → "Avatar – photo upload"

- **Copy:**

  | English                                                                                                  | German                                                                                                                                          |
  | -------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
  | Crop your photo                                                                                          | Foto zuschneiden                                                                                                                                |
  | Drag the photo to move it and scroll to zoom. The frame shows what others will see.                      | Zieh das Foto, um es zu verschieben, und scroll zum Zoomen. Der Rahmen zeigt, was andere sehen.                                                 |
  | Photo area. Drag or use the arrow keys to move the photo; scroll, pinch or press plus and minus to zoom. | Fotobereich. Zieh das Foto oder nutz die Pfeiltasten, um es zu verschieben; scroll, zieh mit zwei Fingern oder drück Plus und Minus zum Zoomen. |
  | Cancel                                                                                                   | Abbrechen                                                                                                                                       |
  | Use photo                                                                                                | Foto verwenden                                                                                                                                  |
  | Language: English                                                                                        | Sprache: Deutsch                                                                                                                                |
  | English                                                                                                  | English                                                                                                                                         |
  | Switch to dark theme                                                                                     | Zum dunklen Theme wechseln                                                                                                                      |
  | pulk                                                                                                     | pulk                                                                                                                                            |

- **Markup:**

  ```html
  <main class="hx-auth-card">
    <div>
      <h1>Crop your photo</h1>
      <p class="hx-hint">Drag the photo to move it and scroll to zoom. The frame shows what others will see.</p>
    </div>
    <div>
      <div tabindex="0" role="group" aria-label="Photo area. Drag or use the arrow keys to move the photo; scroll, pinch or press plus and minus to zoom.">
        <svg viewBox="0 0 300 200" preserveAspectRatio="none" aria-hidden="true">
          <rect width="300" height="200" fill="#C9D3DE"></rect>
          <rect y="128" width="300" height="72" fill="#AEBBC9"></rect>
          <circle cx="52" cy="46" r="18" fill="#E3E9EF"></circle>
          <rect x="232" y="76" width="34" height="52" rx="4" fill="#9AA9B9"></rect>
          <circle cx="150" cy="84" r="30" fill="#5B6877"></circle>
          <path d="M92 200c4-44 28-62 58-62s54 18 58 62z" fill="#5B6877"></path>
        </svg>
        <span aria-hidden="true"></span>
      </div>
      <div>
        <button type="button" class="hx-btn hx-btn--ghost">Cancel</button>
        <button type="button" class="hx-btn">Use photo</button>
      </div>
    </div>
  </main>
  ```

## Avatar – photo chosen

- **Artifact version:** `1795984361-438f`
- **Issue:** #61
- **What shows:** As "Avatar – photo upload", with the chosen photo in the round preview (an image "Placeholder for an uploaded photo") and, in place of the upload button, a row of three buttons: outline "Crop", outline "Replace" (a label around the file input) and ghost "Remove". "Continue" at the bottom.
- **Transitions:**
  - "Crop" → "Avatar – crop photo"
  - "Replace" → the file picker, then "Avatar – crop photo"
  - "Remove" → "Avatar – photo upload"
  - "Continue" → saves the photo as avatar; the app opens

- **Copy:**

  | English                                                                                           | German                                                                                                               |
  | ------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
  | Choose your avatar                                                                                | Avatar wählen                                                                                                        |
  | We picked a random penguin for you. Keep it, change it here, or change it later in your settings. | Wir haben dir einen zufälligen Pinguin ausgesucht. Behalte ihn, ändere ihn hier oder später in deinen Einstellungen. |
  | Placeholder for an uploaded photo                                                                 | Platzhalter für ein hochgeladenes Foto                                                                               |
  | Avatar type                                                                                       | Avatar-Art                                                                                                           |
  | Penguin                                                                                           | Pinguin                                                                                                              |
  | Photo                                                                                             | Foto                                                                                                                 |
  | Crop                                                                                              | Zuschneiden                                                                                                          |
  | Replace                                                                                           | Ersetzen                                                                                                             |
  | Remove                                                                                            | Entfernen                                                                                                            |
  | Continue                                                                                          | Weiter                                                                                                               |
  | Language: English                                                                                 | Sprache: Deutsch                                                                                                     |
  | English                                                                                           | English                                                                                                              |
  | Switch to dark theme                                                                              | Zum dunklen Theme wechseln                                                                                           |
  | pulk                                                                                              | pulk                                                                                                                 |

- **Markup:**

  ```html
  <main class="hx-auth-card">
    <div>
      <h1>Choose your avatar</h1>
      <p class="hx-hint">We picked a random penguin for you. Keep it, change it here, or change it later in your settings.</p>
    </div>
    <div>
      <span role="img" aria-label="Placeholder for an uploaded photo">
        <svg viewBox="0 0 300 200" preserveAspectRatio="none" aria-hidden="true">
          <rect width="300" height="200" fill="#C9D3DE"></rect>
          <rect y="128" width="300" height="72" fill="#AEBBC9"></rect>
          <circle cx="52" cy="46" r="18" fill="#E3E9EF"></circle>
          <rect x="232" y="76" width="34" height="52" rx="4" fill="#9AA9B9"></rect>
          <circle cx="150" cy="84" r="30" fill="#5B6877"></circle>
          <path d="M92 200c4-44 28-62 58-62s54 18 58 62z" fill="#5B6877"></path>
        </svg>
      </span>
    </div>
    <div>
      <div role="group" aria-label="Avatar type">
        <button type="button" class="hx-btn hx-btn--sm hx-btn--ghost" aria-pressed="false">Penguin</button>
        <button type="button" class="hx-btn hx-btn--sm hx-btn--secondary" aria-pressed="true">Photo</button>
      </div>
      <div>
        <button type="button" class="hx-btn hx-btn--outline">Crop</button>
        <label class="hx-btn hx-btn--outline">Replace<input type="file" accept="image/png,image/jpeg"></label>
        <button type="button" class="hx-btn hx-btn--ghost">Remove</button>
      </div>
      <button type="button" class="hx-btn">Continue</button>
    </div>
  </main>
  ```

## Devices

- **Desktop** (`data-device="desktop"`): as the states above. The card is 400px wide on the `sidebar` ground, centred; the tools sit 16px from the top right corner.
- **Tablet** (`data-device="tablet"`): the same layout. The card is 460px wide, the word mark "pulk" 30px; fields and buttons of the card are 44px high in 15px (rule X1 of the design system). Links in the card get a 12px padding at top and bottom, the consent checkbox is at least 44px high.
- **Phone** (`data-device="mobile"`): no card; the content stands on the `background` ground at full width with 16px padding. Fields and buttons of the card and the rows of the language menu are 48px high in 16px (X1); the code field is 48px. The avatar editor keeps its order (preview, type, accessory, background, "Continue") in one column.
- **Sign-up closed on tablet and phone** (boards "Sign-up · Tablet · Sign-up closed", "Sign-up · Phone · Sign-up closed", "Login · Tablet · Sign in · Sign-up closed" and "Login · Phone · Sign in · Sign-up closed"): the same content in the device layouts above.
