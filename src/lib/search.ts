import type Entry from "./entry";
import { topicGroups, type Topic } from "./topics";

export function normalize(text: string) {
	return text
		.toLowerCase()
		.replace(/dungeons\s*(?:&|and)\s*dragons|d\s*&\s*d/g, "dnd")
		.replace(/sci[ -]?fi/g, "scifi")
		.replace(/[^a-z0-9]+/g, " ")
		.trim();
}

export function searchWords(query: string) {
	return normalize(query)
		.split(" ")
		.filter((word) => word && !/^generators?$/.test(word));
}

export function findSites(entries: Entry[], query: string, selected: Topic[]) {
	const words = searchWords(query);
	const groups = topicGroups.map((group) =>
		selected.filter((topic) =>
			group.topics.some((item: Topic) => item === topic),
		),
	);
	return entries.filter((entry) => {
		const searchable = normalize(
			[
				entry.name,
				entry.description,
				...entry.topics,
				...entry.tools.map((link) => link.name),
			].join(" "),
		);
		return (
			words.every((word) => searchable.includes(word)) &&
			groups.every(
				(group) =>
					!group.length || group.some((topic) => entry.topics.includes(topic)),
			)
		);
	});
}
