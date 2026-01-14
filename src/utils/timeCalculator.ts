export interface TimeInput {
	hours: number;
	minutes: number;
}

export interface ValidationResult {
	valid: boolean;
	error?: string;
	parsed?: TimeInput;
}

// Regex to match HH:mm format (e.g., 16:30, 9:00, 09:00, 23:59)
const TIME_REGEX = /^([01]?[0-9]|2[0-3]):([0-5][0-9])$/;

/**
 * Validates a time input string in HH:mm format
 * @param input - Time string to validate (e.g., "16:30")
 * @returns ValidationResult with parsed hours/minutes if valid
 */
export function validateTimeInput(input: string): ValidationResult {
	const trimmed = input.trim();
	const match = trimmed.match(TIME_REGEX);

	if (!match) {
		return {
			valid: false,
			error: "Invalid format. Use HH:mm (e.g., 16:30)"
		};
	}

	return {
		valid: true,
		parsed: {
			hours: parseInt(match[1]!, 10),
			minutes: parseInt(match[2]!, 10)
		}
	};
}

/**
 * Calculates duration in hours between start and end times, rounded to nearest 15 minutes
 * @param start - Start time
 * @param end - End time
 * @returns Duration in decimal hours (e.g., 1.25 for 1 hour 15 minutes)
 */
export function calculateDuration(start: TimeInput, end: TimeInput): number {
	// Convert both times to minutes from midnight
	const startMinutes = start.hours * 60 + start.minutes;
	let endMinutes = end.hours * 60 + end.minutes;

	// Handle overnight spans (e.g., 23:00 to 01:00)
	if (endMinutes < startMinutes) {
		endMinutes += 24 * 60; // Add 24 hours
	}

	const totalMinutes = endMinutes - startMinutes;

	// Round to nearest 15 minutes
	const fifteenMinBlocks = Math.round(totalMinutes / 15);

	// Convert to decimal hours (each 15-min block = 0.25h)
	return fifteenMinBlocks * 0.25;
}

/**
 * Formats a time log entry for clipboard
 * @param startTime - Start time string (e.g., "16:30")
 * @param endTime - End time string (e.g., "17:45")
 * @param duration - Duration in hours (e.g., 1.25)
 * @returns Formatted string: "16:30-17:45 (1.25h): "
 */
export function formatTimeLog(
	startTime: string,
	endTime: string,
	duration: number
): string {
	return `${startTime}-${endTime} (${duration}h): `;
}
