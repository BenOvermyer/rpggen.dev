import type Link from "./link";
import type { Topic } from "./topics";

export default interface Entry {
	name: string;
	description: string;
	availability?: "archived";
	archiveUrl?: string;
	website: Link;
	interview: null | Link;
	examples: Link[];
	topics: Topic[];
}
