/**
 * Reference markup of the Field, Input and Textarea cases, from the examples of
 * docs/design-system.md, sections Input and Textarea. Where the design system gives no example,
 * the markup follows the rules of docs/design/bundle.css: `input-disabled`, `textarea-disabled`
 * (`.hx-input:disabled`, `.hx-textarea:disabled`), `textarea-mono` (`.hx-textarea--mono`) and
 * `textarea-invalid` (`.hx-textarea[aria-invalid="true"]` with the error sentence of Input).
 */
export const fieldReference: Record<string, string> = {
	input: `<label class="hx-field" data-part="field"><span class="hx-label" data-part="label">Name</span><input class="hx-input" data-part="input" value="Triage"><span class="hx-hint" data-part="hint">How the bot appears in chats.</span></label>`,
	"input-mono": `<label class="hx-field" data-part="field"><span class="hx-label" data-part="label">Workspace</span><input class="hx-input hx-input--mono" data-part="input" placeholder="~/bots/triage"></label>`,
	"input-invalid": `<label class="hx-field" data-part="field"><span class="hx-label" data-part="label">Password</span><input class="hx-input" data-part="input" type="password" aria-invalid="true"><span class="hx-hint hx-hint--error" data-part="error" role="alert">5 more characters. The password needs at least 12.</span></label>`,
	"input-disabled": `<label class="hx-field" data-part="field"><span class="hx-label" data-part="label">Name</span><input class="hx-input" data-part="input" value="Triage" disabled></label>`,
	textarea: `<label class="hx-field" data-part="field"><span class="hx-label" data-part="label">Role</span><textarea class="hx-textarea" data-part="textarea" rows="3">You look after the repository pulk. Keep changes small and ask for approval before every push.</textarea><span class="hx-hint" data-part="hint">Written into AGENTS.md as the section "Role".</span></label>`,
	"textarea-mono": `<label class="hx-field" data-part="field"><span class="hx-label" data-part="label">AGENTS.md</span><textarea class="hx-textarea hx-textarea--mono" data-part="textarea" rows="3"># Role</textarea></label>`,
	"textarea-invalid": `<label class="hx-field" data-part="field"><span class="hx-label" data-part="label">Role</span><textarea class="hx-textarea" data-part="textarea" rows="3" aria-invalid="true"></textarea><span class="hx-hint hx-hint--error" data-part="error" role="alert">Write at least one sentence. The bot needs a role.</span></label>`,
	"textarea-disabled": `<label class="hx-field" data-part="field"><span class="hx-label" data-part="label">Role</span><textarea class="hx-textarea" data-part="textarea" rows="3" disabled>You look after the repository pulk.</textarea></label>`,
};
