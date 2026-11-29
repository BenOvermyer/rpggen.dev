import { createServer } from "vite";
import { svelte } from "@sveltejs/vite-plugin-svelte";

const rendererModule = "/scripts/directory-renderer.js";

/** @returns {import("vite").Plugin} */
export function directoryPages() {
	return {
		name: "directory-pages",
		enforce: "post",

		async transformIndexHtml(template, context) {
			if (context.server && template.includes("<!--directory-->")) {
				const renderer = await context.server.ssrLoadModule(rendererModule);
				return renderer.renderHome(template);
			}
		},

		configureServer(server) {
			server.middlewares.use(async (request, response, next) => {
				const path = request.url.split("?")[0];
				if (path !== "/sitemap.xml" && !path.startsWith("/generators/")) return next();
				try {
					const renderer = await server.ssrLoadModule(rendererModule);
					if (path === "/sitemap.xml") {
						response.setHeader("Content-Type", "application/xml; charset=utf-8");
						response.end(renderer.renderSitemap());
						return;
					}
					const directoryPath = path.replace(/\/index\.html$/, "/").replace(/\/?$/, "/");
					const page = renderer.renderProvider(directoryPath, ["/src/app.scss"]);
					response.statusCode = page ? 200 : 404;
					response.setHeader("Content-Type", "text/html; charset=utf-8");
					response.end(page ?? "Provider not found");
				} catch (error) {
					next(error);
				}
			});
		},

		async generateBundle(_, bundle) {
			// Use Vite's Svelte SSR compiler without starting an HTTP listener.
			const server = await createServer({
				configFile: false,
				plugins: [svelte({ prebundleSvelteLibraries: false })],
				server: { middlewareMode: true, ws: false, watch: null },
				optimizeDeps: { noDiscovery: true, include: [] },
			});
			try {
				const renderer = await server.ssrLoadModule(rendererModule);
				const home = bundle["index.html"];
				home.source = renderer.renderHome(home.source);
				const stylesheets = Object.keys(bundle).filter(name => name.endsWith(".css")).map(name => "/" + name);
				for (const path of renderer.providerPaths) {
					this.emitFile({
						type: "asset",
						fileName: path.slice(1) + "index.html",
						source: renderer.renderProvider(path, stylesheets),
					});
				}
				this.emitFile({ type: "asset", fileName: "sitemap.xml", source: renderer.renderSitemap() });
			} finally {
				await server.close();
			}
		},
	};
}
