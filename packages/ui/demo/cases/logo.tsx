import { Logo, type LogoProps } from "../../src/index.ts";
import { story } from "../story.ts";

type LogoArgs = { name: string };

const parts = { '[data-part="logo"] > path:first-child': "outline" };

export const logoStory = story(Logo)<LogoArgs>({
	slug: "logo",
	title: "Logo",
	hx: ["hx-logo"],
	anchor: "logo",
	components: { Logo },
	controls: { name: { type: "text", required: true } },
	props: ({ name }, { device, mark }): LogoProps => ({
		...mark("logo"),
		size: "auth",
		device,
		name,
	}),
	render: (props) => <Logo {...props} />,
	presets: {
		sidebar: {
			args: { name: "pulk" },
			controls: [],
			parts,
			props: (_args, { device, mark }) => ({
				...mark("logo"),
				size: "sidebar",
				device,
				decorative: true,
			}),
			render: (props) => (
				<span className="flex items-center gap-2">
					<Logo {...props} />
					<span className="font-semibold text-[15px] leading-5 tracking-[-0.02em]">
						pulk
					</span>
				</span>
			),
		},
		auth: { args: { name: "pulk" }, parts },
	},
});
