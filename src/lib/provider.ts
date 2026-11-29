import type Entry from "./entry";

export function providerPath(entry: Entry) {
	return `/generators/${entry.slug}/`;
}
