import { Plugin } from "obsidian";
import { TimeLogModal } from "./ui/TimeLogModal";

export default class TimeLogCalculatorPlugin extends Plugin {
	async onload() {
		this.addCommand({
			id: "open-time-log-calculator",
			name: "Time Log Calculator",
			callback: () => {
				new TimeLogModal(this.app).open();
			}
		});
	}

	onunload() {
		// No cleanup needed - modal handles its own cleanup
	}
}
