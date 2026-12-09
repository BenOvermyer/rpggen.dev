export const topicGroups = [
	{
		label: "Generator type",
		topics: [
			"Adventures",
			"Calendars",
			"Characters",
			"Creatures",
			"Encounters",
			"Items",
			"Locations",
			"Maps",
			"Names",
			"Random tables",
			"Settlements",
			"Worldbuilding",
		],
	},
	{
		label: "Game system",
		topics: [
			"Call of Cthulhu",
			"Dungeon Crawl Classics",
			"Dungeons & Dragons 5e",
			"Labyrinth Lord",
			"O.D.I.N.",
			"Old School Revival",
			"Old-School Essentials",
			"Pathfinder",
			"Shadowdark",
			"Star Wars",
			"Starfinder",
			"Stars Without Number",
			"Traveller",
			"Uncharted Worlds",
			"Warhammer Fantasy Roleplay",
		],
	},
	{
		label: "Genre",
		topics: [
			"Cyberpunk",
			"Fantasy",
			"Horror",
			"Modern",
			"Post-apocalyptic",
			"Sci-fi",
			"Superheroes",
		],
	},
] as const;

export type Topic = (typeof topicGroups)[number]["topics"][number];
export const shortcuts: Topic[] = [
	"Names",
	"Maps",
	"Characters",
	"Settlements",
];
