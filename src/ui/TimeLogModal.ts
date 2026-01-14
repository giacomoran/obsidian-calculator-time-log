import { App, Modal, Notice } from "obsidian";
import { validateTimeInput, calculateDuration, formatTimeLog } from "../utils/timeCalculator";

export class TimeLogModal extends Modal {
	private startInput: HTMLInputElement;
	private endInput: HTMLInputElement;
	private errorEl: HTMLElement;

	constructor(app: App) {
		super(app);
	}

	onOpen(): void {
		const { contentEl, modalEl } = this;

		// Add CSS class for quick-input styling
		modalEl.addClass("time-log-modal");

		// Remove default modal padding/styling for minimal look
		contentEl.empty();
		contentEl.addClass("time-log-content");

		// Create container for inputs
		const inputContainer = contentEl.createDiv({ cls: "time-log-inputs" });

		// Start time input
		const startGroup = inputContainer.createDiv({ cls: "time-log-input-group" });
		this.startInput = startGroup.createEl("input", {
			type: "text",
			placeholder: "Start (HH:mm)",
			cls: "time-log-input"
		});

		// Separator
		inputContainer.createSpan({ text: "→", cls: "time-log-separator" });

		// End time input
		const endGroup = inputContainer.createDiv({ cls: "time-log-input-group" });
		this.endInput = endGroup.createEl("input", {
			type: "text",
			placeholder: "End (HH:mm)",
			cls: "time-log-input"
		});

		// Error message area
		this.errorEl = contentEl.createDiv({ cls: "time-log-error" });

		// Hint text
		contentEl.createDiv({
			text: "Press Enter to calculate and copy • Esc to close",
			cls: "time-log-hint"
		});

		// Focus start input
		this.startInput.focus();

		// Setup keyboard handlers
		this.setupKeyboardHandlers();
	}

	private setupKeyboardHandlers(): void {
		// Enter to submit from either input
		const handleEnter = (evt: KeyboardEvent) => {
			if (evt.key === "Enter") {
				evt.preventDefault();
				this.calculateAndCopy();
			}
		};

		this.startInput.addEventListener("keydown", handleEnter);
		this.endInput.addEventListener("keydown", handleEnter);

		// Tab from start to end
		this.startInput.addEventListener("keydown", (evt) => {
			if (evt.key === "Tab" && !evt.shiftKey) {
				evt.preventDefault();
				this.endInput.focus();
				this.endInput.select();
			}
		});

		// Shift+Tab from end to start
		this.endInput.addEventListener("keydown", (evt) => {
			if (evt.key === "Tab" && evt.shiftKey) {
				evt.preventDefault();
				this.startInput.focus();
				this.startInput.select();
			}
		});
	}

	private async calculateAndCopy(): Promise<void> {
		this.errorEl.empty();
		this.errorEl.removeClass("visible");

		const startValue = this.startInput.value;
		const endValue = this.endInput.value;

		// Validate start time
		const startValidation = validateTimeInput(startValue);
		if (!startValidation.valid) {
			this.showError(`Start time: ${startValidation.error}`);
			this.startInput.focus();
			return;
		}

		// Validate end time
		const endValidation = validateTimeInput(endValue);
		if (!endValidation.valid) {
			this.showError(`End time: ${endValidation.error}`);
			this.endInput.focus();
			return;
		}

		// Calculate duration
		const duration = calculateDuration(
			startValidation.parsed!,
			endValidation.parsed!
		);

		// Format output
		const formatted = formatTimeLog(startValue, endValue, duration);

		// Copy to clipboard
		try {
			await navigator.clipboard.writeText(formatted);
			new Notice(`Copied: ${formatted}`);
			this.close();
		} catch (err) {
			console.error("Failed to copy to clipboard:", err);
			this.showError("Failed to copy to clipboard");
		}
	}

	private showError(message: string): void {
		this.errorEl.setText(message);
		this.errorEl.addClass("visible");
	}

	onClose(): void {
		const { contentEl } = this;
		contentEl.empty();
	}
}
