import { render } from "svelte/server";
import App from "../src/App.svelte";
import ProviderPage from "../src/ProviderPage.svelte";
import { all } from "../src/lib/entries";
import { providerPath } from "../src/lib/provider";

const origin = "https://rpggen.dev";
const providers = new Map();
for (const entry of all()) {
	const path = providerPath(entry);
	if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(entry.slug) || providers.has(path)) {
		throw new Error(`Invalid or duplicate provider slug: ${entry.slug}`);
	}
	providers.set(path, entry);
}

export const providerPaths = [...providers.keys()];

export function renderHome(template) {
	return template.replace("<!--directory-->", () => render(App).body);
}

export function renderProvider(path, stylesheets) {
	const entry = providers.get(path);
	if (!entry) return null;
	const page = render(ProviderPage, { props: { entry, canonical: origin + path, stylesheets } });
	return "<!doctype html>\n" + page.body;
}

export function renderSitemap() {
	const urls = ["/", ...providerPaths].map(path => `  <url><loc>${origin}${path}</loc></url>`);
	return [
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
		...urls,
		'</urlset>\n',
	].join("\n");
}
