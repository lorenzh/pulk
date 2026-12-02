const headers =
	'<thead><tr><th scope="col" data-part="header">Machine</th><th scope="col">Status</th><th scope="col">Harnesses</th><th scope="col" class="num">Bots</th><th scope="col">Last seen</th></tr></thead>';
function body(interactive: boolean) {
	const focusable = interactive ? ' tabindex="0"' : "";
	return `<tr${focusable}${interactive ? ' aria-selected="true" data-part="selected-row"' : ""}>
		<td data-part="ordinary">falke-vm</td><td data-part="status"><span class="hx-state" data-state="done" data-part="state"><span class="hx-mark" data-state="done" aria-hidden="true"></span>online</span></td><td>Claude Code, Codex</td><td class="num" data-part="numeric">3</td><td class="hx-mono">just now</td>
	</tr><tr${focusable} data-part="row">
		<td>uhu-nas</td><td><span class="hx-state" data-state="offline"><span class="hx-mark" data-state="offline" aria-hidden="true"></span>offline</span></td><td>Claude Code</td><td class="num">0</td><td class="hx-mono">2 h ago</td>
	</tr>`;
}
const table = (rows: string) =>
	`<div style="max-width:100%;overflow-x:auto"><table class="hx-table" aria-label="Machines" data-part="table">${headers}<tbody>${rows}</tbody></table></div>`;
export const dataTableReference = {
	static: table(body(false)),
	interactive: table(body(true)),
	empty: table(""),
};
