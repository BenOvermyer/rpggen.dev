import type Entry from "./entry";

export function all(): Entry[] {
	return [
		{
			name: "5e Magic Shop",
			description: "Stock a magic shop with priced items, fill a wizard’s spellbook, or work out what a mercenary charges.",
			website: {
				name: "Website",
				url: "https://5emagic.shop/",
			},
			interview: {
				name: "Interview",
				url: "https://www.randroll.com/creative_interview_5e_magic_shop/",
			},
			examples: [
				{
					name: "Mercenary cost calculator",
					url: "https://5emagic.shop/mercenary-cost-calculator",
				},
				{
					name: "Wizard spellbook generator",
					url: "https://5emagic.shop/spellbook/generate",
				},
			],
			topics: ["Items", "Fantasy", "Dungeons & Dragons 5e"],
		},
		{
			name: "5th D&D",
			description: "Roll up a shield for the party or find out what goes wrong when a melee attack fumbles.",
			website: {
				name: "Website",
				url: "https://5thdnd.com/",
			},
			interview: {
				name: "Interview",
				url: "https://www.randroll.com/interview_jerry_joe_seltzer/",
			},
			examples: [
				{
					name: "Melee weapon fumbles",
					url: "https://5thdnd.com/#generator=meleeFumble",
				},
				{
					name: "Shield generator",
					url: "https://5thdnd.com/#generator=shield",
				},
			],
			topics: ["Items", "Encounters", "Fantasy", "Dungeons & Dragons 5e"],
		},
		{
			name: "7Tools",
			description: "Create a settlement with shops and residents, or roll a historical event for its past.",
			website: {
				name: "Website",
				url: "https://7tools.dev/",
			},
			interview: null,
			examples: [
				{
					name: "Historical Event Generator",
					url: "https://7tools.dev/historicaleventgenerator",
				},
				{
					name: "Settlement Generator",
					url: "https://7tools.dev/settlementgenerator",
				},
			],
			topics: ["Settlements", "Maps", "Worldbuilding", "Fantasy"],
		},
		{
			name: "Ancient Quests",
			description: "Generate a quest, a pile of loot, or a description of a place to explore.",
			website: {
				name: "Website",
				url: "https://cosmicperiladventure.com/generators/index.html",
			},
			interview: {
				name: "Interview",
				url: "https://www.randroll.com/interview_ancient_quests/",
			},
			examples: [],
			topics: ["Adventures", "Items", "Locations", "Fantasy", "Sci-fi"],
		},
		{
			name: "Azgaar's Fantasy Map Generator",
			description: "Build an editable world map with rivers, settlements, and political borders.",
			website: {
				name: "Website",
				url: "https://azgaar.github.io/Fantasy-Map-Generator/",
			},
			interview: null,
			examples: [],
			topics: ["Maps", "Settlements", "Worldbuilding", "Fantasy"],
		},
		{
			name: "Beastlands",
			availability: "archived",
			archiveUrl: "https://web.archive.org/web/20231211130603/https://beastlands.com/",
			description: "This bestiary generator created monsters with descriptions, abilities, and game statistics.",
			website: {
				name: "Website",
				url: "https://beastlands.com/",
			},
			interview: {
				name: "Interview",
				url: "https://www.randroll.com/interview_beastlands/",
			},
			examples: [],
			topics: ["Creatures", "Fantasy", "Dungeons & Dragons 5e"],
		},
    {
			name: "Blessed by Nuffle",
			description: "Find names for Warhammer 40,000 troops and Age of Sigmar characters.",
			website: {
				name: "Website",
				url: "https://blessedbynuffle.blogspot.com/",
			},
			interview: {
				name: "Interview",
				url: "https://www.randroll.com/interview_with_bobo/",
			},
			examples: [
        {
          name: "40k Name Generator",
          url: "https://blessedbynuffle.blogspot.com/p/40k-name-generator.html"
        },
        {
          name: "Age of Sigmar Name Generator",
          url: "https://blessedbynuffle.blogspot.com/p/age-of-sigmar-name-generator.html"
        }
      ],
			topics: ["Names", "Fantasy", "Sci-fi"],
		},
		{
			name: "ChaosGen",
			description: "Name an adventuring party or roll a D&D encounter for its next journey.",
			website: {
				name: "Website",
				url: "https://chaosgen.com/",
			},
			interview: null,
			examples: [
				{
					name: "D&D 5E encounter generator",
					url: "https://www.chaosgen.com/dnd5e/random-encounter/",
				},
				{
					name: "Adventuring group name generator",
					url: "https://www.chaosgen.com/fantasy/party-name",
				},
			],
			topics: ["Encounters", "Names", "Characters", "Fantasy", "Dungeons & Dragons 5e"],
		},
		{
			name: "Chaotic Shiny",
			description: "Build a civilization and give its people a holiday to celebrate.",
			website: {
				name: "Website",
				url: "http://chaoticshiny.com/",
			},
			interview: {
				name: "Interview",
				url: "https://www.randroll.com/interview-with-hannah-lipsky-of-chaotic-shiny/",
			},
			examples: [
				{
					name: "Civilization generator",
					url: "http://chaoticshiny.com/civgen.php",
				},
				{
					name: "Holiday generator",
					url: "http://chaoticshiny.com/holidaygen.php",
				},
			],
			topics: ["Worldbuilding", "Fantasy"],
		},
		{
			name: "Chartopia",
			description: "Roll on community-made tables or link your own tables together to build a generator.",
			website: {
				name: "Website",
				url: "https://chartopia.d12dev.com/",
			},
			interview: {
				name: "Interview",
				url: "https://www.randroll.com/interview-with-glenn-mccord-of-chartopia/",
			},
			examples: [],
			topics: ["Random tables"],
		},
		{
			name: "Copper Sanctum",
			description: "Generate a tavern name, meet its patrons, and see what’s on the menu.",
			website: {
				name: "Website",
				url: "https://thecoppersanctum.github.io/thecoppersanctum/taverns.html",
			},
			interview: {
				name: "Interview",
				url: "https://www.randroll.com/interview_copper_sanctum/",
			},
			examples: [],
			topics: ["Locations", "Names", "Characters", "Fantasy"],
		},
		{
			name: "D&D 5E Tools by Leugren",
			description: "Describe a building the party enters or roll an event that changes the course of a campaign.",
			website: {
				name: "Website",
				url: "https://1-dot-encounter-planner.appspot.com/",
			},
			interview: null,
			examples: [
				{
					name: "Building generator",
					url: "https://1-dot-encounter-planner.appspot.com/building-generator.html",
				},
				{
					name: "World-shaking event generator",
					url: "https://1-dot-encounter-planner.appspot.com/world-shaking-event-generator.html",
				},
			],
			topics: ["Locations", "Worldbuilding", "Fantasy", "Dungeons & Dragons 5e"],
		},
		{
			name: "D&D Speak",
			description: "Generate a tavern for a night’s rest or a potion for the party to discover.",
			website: {
				name: "Website",
				url: "https://www.dndspeak.com/category/generator/",
			},
			interview: {
				name: "Interview",
				url: "https://www.randroll.com/interview-with-casey-of-dndspeak/",
			},
			examples: [
				{
					name: "Tavern generator",
					url: "https://www.dndspeak.com/tavern-generator/",
				},
				{
					name: "Random potion generator",
					url: "https://www.dndspeak.com/random-potion-generator/",
				},
			],
			topics: ["Items", "Locations", "Random tables", "Fantasy"],
		},
		{
			name: "Dareheart's Monstrous Codex",
			description: "Invent a monster for a D&D encounter with a new combination of features and abilities.",
			website: {
				name: "Website",
				url: "https://www.ionzone.com/rpg/dmc.php",
			},
			interview: null,
			examples: [],
			topics: ["Creatures", "Fantasy"],
		},
		{
			name: "Darkest of Nights",
			availability: "archived",
			archiveUrl: "https://web.archive.org/web/20220605132606/https://www.darkestofnights.com/gens.php",
			description: "This collection offered prompts for constellations and subjects for artwork.",
			website: {
				name: "Website",
				url: "https://www.darkestofnights.com/gens.php",
			},
			interview: null,
			examples: [
				{
					name: "Constellation generator",
					url: "https://www.darkestofnights.com/gen_cons.php",
				},
				{
					name: "Art idea generator",
					url: "https://www.darkestofnights.com/gen_artidea.php",
				},
			],
			topics: ["Worldbuilding"],
		},
		{
			name: "Dave's Mapper",
			description: "Assemble hand-drawn tiles into a dungeon, village, or spaceship map.",
			website: {
				name: "Website",
				url: "https://davesmapper.com/",
			},
			interview: {
				name: "Interview",
				url: "https://www.randroll.com/interview_daves_mapper/",
			},
			examples: [],
			topics: ["Maps", "Settlements", "Fantasy", "Sci-fi"],
		},
		{
			name: "Donjon",
			description: "Generate a sci-fi planet or a dungeon map with numbered rooms, monsters, and treasure.",
			website: {
				name: "Website",
				url: "https://donjon.bin.sh/",
			},
			interview: {
				name: "Interview",
				url: "https://www.randroll.com/interview-with-donjon-of-donjonbinsh/",
			},
			examples: [
				{
					name: "Sci-fi world generator",
					url: "https://donjon.bin.sh/scifi/world/",
				},
				{
					name: "Random 5E dungeon generator",
					url: "https://donjon.bin.sh/5e/dungeon/",
				},
			],
			topics: [
				"Maps",
				"Worldbuilding",
				"Encounters",
				"Fantasy",
				"Sci-fi",
				"Dungeons & Dragons 5e",
				"Old School Revival",
			],
		},
		{
			name: "Dungen",
			description: "Generate a dungeon map for a virtual tabletop and choose its size, theme, and furnishings.",
			website: {
				name: "Website",
				url: "https://dungen.app/dungen/",
			},
			interview: {
				name: "Interview",
				url: "https://www.randroll.com/interview-with-nick-of-dungen/",
			},
			examples: [],
			topics: ["Maps", "Fantasy"],
		},
		{
			name: "Dungeon Master's Vault",
			description: "Create a city for the party to visit and a rumor to follow once they arrive.",
			website: {
				name: "Website",
				url: "https://www.dungeonmastersvault.com/",
			},
			interview: {
				name: "Interview",
				url: "https://www.randroll.com/interview-dungeon-masters-vault/",
			},
			examples: [
				{
					name: "City generator",
					url: "https://www.dungeonmastersvault.com/generator/citygenerator",
				},
				{
					name: "Rumor generator",
					url: "https://www.dungeonmastersvault.com/generator/rumorgenerator",
				},
			],
			topics: [
				"Settlements",
				"Adventures",
				"Characters",
				"Names",
				"Fantasy",
				"Dungeons & Dragons 5e",
			],
		},
		{
			name: "Eigengrau's Generator",
			description: "Build a town whose businesses, residents, and relationships fit together.",
			website: {
				name: "Website",
				url: "http://eigengrausgenerator.com/",
			},
			interview: {
				name: "Interview",
				url: "https://www.randroll.com/interview_rhys_eigengraus/",
			},
			examples: [],
			topics: ["Settlements", "Locations", "Characters", "Fantasy"],
		},
		{
			name: "Ennead Games",
			description: "Dress a shrine with a distinctive altar or give a spellcaster a string of arcane babble.",
			website: {
				name: "Website",
				url: "https://www.enneadgames.com/product-category/free-to-use/",
			},
			interview: {
				name: "Interview",
				url: "https://www.randroll.com/interview-with-chris-kentlea-of-ennead-games/",
			},
			examples: [
				{
					name: "Arcane babble generator",
					url: "https://www.enneadgames.com/catalogue/arcane-babble-generator/",
				},
				{
					name: "Altar generator",
					url: "https://www.enneadgames.com/catalogue/altars/",
				},
			],
			topics: ["Locations", "Worldbuilding", "Fantasy"],
		},
		{
			name: "Eposic",
			availability: "archived",
			archiveUrl: "https://web.archive.org/web/20240223210301/https://www.trollmystic.com/pub/category/generators/",
			description: "These generators supplied magical effects and unexpected events to complicate a scene.",
			website: {
				name: "Website",
				url: "https://www.trollmystic.com/pub/category/generators/",
			},
			interview: null,
			examples: [
				{
					name: "Magic effects generator",
					url: "https://www.trollmystic.com/pub/2012/03/03/magic-effects-generator/",
				},
				{
					name: "Event generator",
					url: "https://www.trollmystic.com/pub/2012/03/03/event-generator/",
				},
			],
			topics: ["Encounters", "Worldbuilding", "Fantasy"],
		},
		{
			name: "Everweird",
			description: "Create a town for the party to explore or roll the consequences of a critical miss.",
			website: {
				name: "Website",
				url: "https://everweird.app",
			},
			interview: {
				name: "Interview",
				url: "https://www.randroll.com/interview-everweird/",
			},
			examples: [
				{
					name: "Critical miss generator",
					url: "https://everweird.app/category/critical-miss/",
				},
				{
					name: "Town generator",
					url: "https://everweird.app/conjure/town/",
				},
			],
			topics: ["Settlements", "Encounters", "Items", "Fantasy"],
		},
		{
			name: "Fantasy Calendar",
			description: "Design a calendar for your world with its own months, moons, and seasons.",
			website: {
				name: "Website",
				url: "https://fantasy-calendar.com/",
			},
			interview: {
				name: "Interview",
				url: "https://www.randroll.com/interview-fantasy-calendar/",
			},
			examples: [],
			topics: ["Calendars", "Worldbuilding", "Fantasy"],
		},
		{
			name: "Fantasy Name Generators",
			description: "Find names for villains, magic users, and the places they call home.",
			website: {
				name: "Website",
				url: "https://www.fantasynamegenerators.com/",
			},
			interview: null,
			examples: [
				{
					name: "Evil name generator",
					url: "https://www.fantasynamegenerators.com/evil-names.php",
				},
				{
					name: "Magic user names",
					url: "https://www.fantasynamegenerators.com/magic-user-names.php",
				},
			],
			topics: ["Names", "Fantasy"],
		},
		{
			name: "Glumdark",
			description: "Roll up disturbing artifacts and strange creatures for a dark fantasy game.",
			website: {
				name: "Website",
				url: "https://www.glumdark.com/",
			},
			interview: {
				name: "Interview",
				url: "https://www.randroll.com/interview-glum/",
			},
			examples: [
				{
					name: "Abhorrent artifacts",
					url: "https://glumdark.com/?tableUuid=23227adf7b08dc7dee20",
				},
				{
					name: "Extremely unexpected creatures",
					url: "https://glumdark.com/?tableUuid=f80a333a63618f52113d",
				},
			],
			topics: ["Items", "Creatures", "Random tables", "Fantasy", "Horror"],
		},
		{
			name: "Gozzy's Maps",
			description: "Generate dungeon and cave battlemaps for encounters underground.",
			website: {
				name: "Website",
				url: "https://www.gozzys.com/",
			},
			interview: {
				name: "Interview",
				url: "https://www.randroll.com/interview-gozzys/",
			},
			examples: [
				{
					name: "Dungeon battlemap generator",
					url: "https://www.gozzys.com/battlemap/dungeons",
				},
				{
					name: "Cave battlemap generator",
					url: "https://www.gozzys.com/battlemap/caves",
				},
			],
			topics: ["Maps", "Fantasy"],
		},
		{
			name: "Here Be Taverns",
			description: "Fill a tavern, meet a new character, or roll an item for the party to find.",
			website: {
				name: "Website",
				url: "https://www.herebetaverns.com/",
			},
			interview: null,
			examples: [
				{
					name: "Character generator",
					url: "https://www.herebetaverns.com/character-generator",
				},
				{
					name: "Item generator",
					url: "https://www.herebetaverns.com/item-generator",
				},
			],
			topics: ["Locations", "Characters", "Items", "Fantasy"],
		},
		{
			name: "Hexroll",
			description: "Generate a hexcrawl sandbox with settlements, dungeons, and encounters keyed to its map.",
			website: {
				name: "Website",
				url: "https://pendicepaper.com/hexroll/",
			},
			interview: {
				name: "Interview",
				url: "https://www.randroll.com/interview-hexroll/",
			},
			examples: [],
			topics: ["Maps", "Settlements", "Encounters", "Fantasy"],
		},
		{
			name: "Iron Arachne",
			description: "Create cultures, draw dungeon maps, or roll an Uncharted Worlds character in Vastways, the successor to Iron Arachne.",
			website: {
				name: "Website",
				url: "https://vastways.app/",
			},
			interview: {
				name: "Interview",
				url: "https://www.randroll.com/interview-with-ben-overmyer-of-iron-arachne/",
			},
			examples: [
				{
					name: "Culture generator",
					url: "https://vastways.app/culture",
				},
				{
					name: "Uncharted Worlds character generator",
					url: "https://vastways.app/unchartedworlds/character",
				},
			],
			topics: [
				"Worldbuilding",
				"Maps",
				"Characters",
				"Fantasy",
				"Sci-fi",
				"Cyberpunk",
				"Dungeon Crawl Classics",
				"Old School Revival",
				"Stars Without Number",
				"Uncharted Worlds",
			],
		},
		{
			name: "John's Dungeons and Dragons Tools",
			description: "Dress a dungeon room with details such as an odor in the air or the furnishings of a mage’s chamber.",
			website: {
				name: "Website",
				url: "https://jtevans.kilnar.com/rpg/dnd/tools/index.php",
			},
			interview: null,
			examples: [
				{
					name: "Air odor generator",
					url: "https://jtevans.kilnar.com/rpg/dnd/tools/dress.php?input=2",
				},
				{
					name: "Mage furnishings generator",
					url: "https://jtevans.kilnar.com/rpg/dnd/tools/dress.php?input=9",
				},
			],
			topics: ["Locations", "Fantasy"],
		},
		{
			name: "Kassoon's Campaign Generator",
			description: "Build a character’s backstory, describe a location, or map a town or dungeon.",
			website: {
				name: "Website",
				url: "https://www.kassoon.com/dnd/",
			},
			interview: {
				name: "Interview",
				url: "https://www.randroll.com/interview-with-kassoon-of-rogue-legend-2/",
			},
			examples: [
				{
					name: "Backstory generator",
					url: "https://www.kassoon.com/dnd/backstory-generator/",
				},
				{
					name: "Interesting location generator",
					url: "https://www.kassoon.com/dnd/interesting-locations/",
				},
			],
			topics: ["Characters", "Locations", "Maps", "Settlements", "Fantasy"],
		},
		{
			name: "Lady Tiefling",
			description: "Roll on loot tables tailored to the creature the party just defeated.",
			website: {
				name: "Website",
				url: "https://www.patreon.com/ladytiefling",
			},
			interview: {
				name: "Interview",
				url: "https://www.randroll.com/interview_lady_tiefling/",
			},
			examples: [],
			topics: ["Items", "Random tables", "Fantasy"],
		},
		{
			name: "LitRPG Adventures",
			description: "Use artificial intelligence to generate character backstories, quests, and fantasy locations.",
			website: {
				name: "Website",
				url: "https://www.litrpgadventures.com/",
			},
			interview: {
				name: "Interview",
				url: "https://www.randroll.com/interview-litrpg/",
			},
			examples: [],
			topics: ["Characters", "Adventures", "Locations", "Fantasy"],
		},
		{
			name: "Magical Gurll! Generators",
			description: "Create a magical girl, a witch, or a familiar to accompany her.",
			website: {
				name: "Website",
				url: "https://generators.magicalgurll.com/",
			},
			interview: null,
			examples: [
				{
					name: "Magical girl generator",
					url: "https://generators.magicalgurll.com/original/magicalgirl.html",
				},
				{
					name: "Witch generator",
					url: "https://generators.magicalgurll.com/original/witch.html",
				},
			],
			topics: ["Characters", "Creatures", "Fantasy"],
		},
		{
			name: "Merry Manticore",
			description: "Use Flux Tome to give a tavern a name, fill out its menu, and decide which rumors its patrons have heard.",
			website: {
				name: "Website",
				url: "https://spinfoam-games.itch.io/flux-tome",
			},
			interview: null,
			examples: [],
			topics: ["Names", "Locations", "Adventures", "Fantasy", "Post-apocalyptic"],
		},
		{
			name: "Mithril and Mages",
			availability: "archived",
			archiveUrl: "https://web.archive.org/web/20240117084426/https://www.mithrilandmages.com/",
			description: "This collection generated inn and tavern names and monster variants for Labyrinth Lord.",
			website: {
				name: "Website",
				url: "https://www.mithrilandmages.com/",
			},
			interview: null,
			examples: [
				{
					name: "Inn and tavern name generator",
					url: "https://www.mithrilandmages.com/utilities/Inns.php",
					archiveUrl: "https://web.archive.org/web/20231216123450/https://www.mithrilandmages.com/utilities/Inns.php",
				},
				{
					name: "Labyrinth Lord monster mangler",
					url: "https://www.mithrilandmages.com/utilities/LLMonsterMangler.php",
					archiveUrl: "https://web.archive.org/web/20231201045245/https://www.mithrilandmages.com/utilities/LLMonsterMangler.php",
				},
			],
			topics: ["Names", "Creatures", "Fantasy", "Labyrinth Lord", "Old School Revival"],
		},
		{
			name: "Nerdbuilding",
			description: "Generate a settlement shaped by its terrain, biome, and settlement type.",
			website: {
				name: "Website",
				url: "https://nerdbuilding.com/",
			},
			interview: {
				name: "Interview",
				url: "https://www.randroll.com/nerdbuild/",
			},
			examples: [],
			topics: ["Settlements", "Worldbuilding", "Fantasy"],
		},
		{
			name: "NPC Generator",
			description: "Create an NPC with a description, personality traits, ability scores, and a plot hook.",
			website: {
				name: "Website",
				url: "https://www.npcgenerator.com/",
			},
			interview: null,
			examples: [],
			topics: ["Characters", "Fantasy"],
		},
				{
			name: "O.D.I.N.",
			description: "Roll an agent for an O.D.I.N. investigation.",
			website: {
				name: "Website",
				url: "https://odin-rpg.de/en/",
			},
			interview: null,
			examples: [
				{
					name: "Agent generator for O.D.I.N.",
					url: "https://odin-rpg.de/generator/en/",
				},
			],
			topics: ["Characters", "Modern", "Horror", "O.D.I.N."],
		},
    {
			name: "Old-School Essentials Generators",
			description: "Generate a sentient sword or stock a dungeon level with treasure for Old-School Essentials.",
			website: {
				name: "Website",
				url: "https://oldschoolessentials.necroticgnome.com/generators/",
			},
			interview: null,
			examples: [
				{
					name: "Sentient sword generator",
					url: "https://oldschoolessentials.necroticgnome.com/generators/sentient-sword-generator",
				},
				{
					name: "Treasure by dungeon level",
					url: "https://oldschoolessentials.necroticgnome.com/generators/treasure-by-dungeon-level-generator",
				},
			],
			topics: ["Items", "Fantasy", "Old-School Essentials", "Old School Revival"],
		},
		{
			name: "Paco's Miscellaneous Stuff",
			description: "Roll up characters, monsters, and everyday treasures for Warhammer Fantasy Roleplay.",
			website: {
				name: "Website",
				url: "https://pacomiscelaneousstuff.blogspot.com/",
			},
			interview: {
				name: "Interview",
				url: "https://www.randroll.com/interview-wfrp-paco/",
			},
			examples: [],
			topics: ["Characters", "Creatures", "Items", "Fantasy", "Warhammer Fantasy Roleplay"],
		},
		{
			name: "Perchance",
			description: "Build a random generator from your own lists or explore generators shared by other creators.",
			website: {
				name: "Website",
				url: "https://perchance.org/welcome",
			},
			interview: null,
			examples: [],
			topics: ["Random tables"],
		},
		{
			name: "RandomCreation",
			description: "Sketch a five-room dungeon adventure or invent a monster to inhabit it.",
			website: {
				name: "Website",
				url: "https://randomcreation.net/",
			},
			interview: null,
			examples: [
				{
					name: "Five room dungeon generator",
					url: "https://randomcreation.net/Five_Room_Dungeon.html?token=ebecdf214f3740778da3202232bebec7",
				},
				{
					name: "Monster concept generator",
					url: "https://randomcreation.net/generators.html?token=3cc36c24a43949678c6ca652b106514a",
				},
			],
			topics: ["Adventures", "Creatures", "Fantasy"],
		},
		{
			name: "RanGen",
			description: "Roll a character archetype or invent a law that shapes life in your setting.",
			website: {
				name: "Website",
				url: "https://www.rangen.co.uk/",
			},
			interview: {
				name: "Interview",
				url: "https://www.randroll.com/interview_creator_of_rangen/",
			},
			examples: [
				{
					name: "Character archetype generator",
					url: "https://www.rangen.co.uk/chars/archegen.php",
				},
				{
					name: "Law generator",
					url: "https://www.rangen.co.uk/world/lawgen.php",
				},
			],
			topics: ["Characters", "Worldbuilding", "Fantasy"],
		},
		{
			name: "Role Playing Tips",
			description: "Build NPCs three lines at a time or plan an adventure using the five-room dungeon format.",
			website: {
				name: "Website",
				url: "https://www.roleplayingtips.com/",
			},
			interview: {
				name: "Interview",
				url: "https://www.randroll.com/interview_johnn_four/",
			},
			examples: [],
			topics: ["Characters", "Adventures", "Fantasy"],
		},
		{
			name: "Roll and Play",
			description: "Use books of random tables to roll NPC names, encounter ideas, and loot.",
			website: {
				name: "Website",
				url: "https://rollandplaypress.com/",
			},
			interview: {
				name: "Interview",
				url: "https://www.randroll.com/interview-roll-play-sam/",
			},
			examples: [],
			topics: ["Random tables", "Names", "Encounters", "Items", "Fantasy"],
		},
		{
			name: "Secret Door",
			description: "Find a name for a dragon or a lizardfolk NPC.",
			website: {
				name: "Website",
				url: "http://www.secretdoor.online/npc/namegen",
			},
			interview: {
				name: "Interview",
				url: "https://www.randroll.com/interview-secret-door/",
			},
			examples: [
				{
					name: "Dragon name generator",
					url: "http://www.secretdoor.online/npc/dragons",
				},
				{
					name: "Lizardfolk name generator",
					url: "http://www.secretdoor.online/npc/lizard0",
				},
			],
			topics: ["Names", "Fantasy"],
		},
		{
			name: "Serious d6",
			description: "Generate a tavern or a shopkeeper with Serious d6’s Storyteller Toolbox.",
			website: {
				name: "Website",
				url: "https://storytellertoolbox.com/",
			},
			interview: {
				name: "Interview",
				url: "https://www.randroll.com/interview-serious-d6/",
			},
			examples: [
				{
					name: "Tavern generator",
					url: "https://storytellertoolbox.com/gm/tavern/",
				},
				{
					name: "Shopkeeper generator",
					url: "https://storytellertoolbox.com/gm/shop-page/",
				},
			],
			topics: ["Locations", "Characters", "Fantasy"],
		},
		{
			name: "Seventh Sanctum",
			description: "Invent a supervillain’s theme or a profession for a superhero.",
			website: {
				name: "Website",
				url: "https://www.seventhsanctum.com/",
			},
			interview: {
				name: "Interview",
				url: "https://www.randroll.com/an-interview-with-steven-savage/",
			},
			examples: [
				{
					name: "Supervillain theme generator",
					url: "https://www.seventhsanctum.com/generate.php?Genname=supervillaintheme",
				},
				{
					name: "Super profession generator",
					url: "https://www.seventhsanctum.com/generate.php?Genname=superprofession",
				},
			],
			topics: ["Characters", "Names", "Fantasy", "Superheroes"],
		},
		{
			name: "SFRPG Tools",
			description: "Generate a starship for a Starfinder crew or a trap for them to overcome.",
			website: {
				name: "Website",
				url: "https://sfrpgtools.com/",
			},
			interview: {
				name: "Interview",
				url: "https://www.randroll.com/interview_sfrpgtools_creator/",
			},
			examples: [
				{
					name: "Starship generator",
					url: "https://sfrpgtools.com/starship-generator",
				},
				{
					name: "Starfinder trap generator",
					url: "https://sfrpgtools.com/trap-generator",
				},
			],
			topics: ["Items", "Encounters", "Sci-fi", "Starfinder"],
		},
		{
			name: "Springhole Random Generators",
			description: "Create plants and humanoid species to populate a fictional world.",
			website: {
				name: "Website",
				url: "https://www.springhole.net/writing_roleplaying_randomators/index.html",
			},
			interview: null,
			examples: [
				{
					name: "Plant generator",
					url: "https://www.springhole.net/writing_roleplaying_randomators/plants.htm",
				},
				{
					name: "Humanoid race generator",
					url: "https://www.springhole.net/writing_roleplaying_randomators/humanoid.htm",
				},
			],
			topics: ["Worldbuilding", "Creatures", "Characters", "Fantasy"],
		},
		{
			name: "Star Wars RPG Shop",
			description: "Stock a Star Wars shop with equipment and adjust prices and the chance of rare finds.",
			website: {
				name: "Website",
				url: "https://www.swrpg-shop.com/",
			},
			interview: {
				name: "Interview",
				url: "https://www.randroll.com/interview_swrpg_shop/",
			},
			examples: [],
			topics: ["Items", "Sci-fi", "Star Wars"],
		},
		{
			name: "Total Party Kill 5e NPC Generator",
			description: "Roll a nonplayer character for a fifth-edition D&D game.",
			website: {
				name: "Website",
				url: "https://character.totalpartykill.ca/5e/",
			},
			interview: null,
			examples: [],
			topics: ["Characters", "Fantasy", "Dungeons & Dragons 5e"],
		},
		{
			name: "Watabou's Generators",
			description: "Draw a one-page dungeon map, a medieval city, or a coastal realm with Perilous Shores.",
			website: {
				name: "Website",
				url: "https://watabou.itch.io/",
			},
			interview: null,
			examples: [
				{
					name: "One page dungeon generator",
					url: "https://watabou.itch.io/one-page-dungeon",
				},
				{
					name: "Perilous Shores",
					url: "https://watabou.itch.io/perilous-shores",
				},
			],
			topics: ["Maps", "Settlements", "Fantasy"],
		},
		{
			name: "Wintertree",
			description: "Use TableMaster to write custom random tables and roll their results.",
			website: {
				name: "Website",
				url: "https://www.wintertreeredux.com/",
			},
			interview: {
				name: "Interview",
				url: "https://www.randroll.com/interview-table-master/",
			},
			examples: [],
			topics: ["Random tables"],
		},
	];
}
