import { createBrowserRouter } from "react-router";
import HydrateFallback from "@/pages/hydrateFallback.tsx";

const router = createBrowserRouter([
	{
		path: "/",
		hydrateFallbackElement: HydrateFallback,
		lazy: async function () {
			return {
				Component: (
					await import(
						/* webpackChunkName: "welcome" */
						"@/pages/welcome"
					)
				).default,
			};
		},
	},
	{
		path: "/content",
		hydrateFallbackElement: HydrateFallback,
		lazy: async function () {
			return {
				Component: (
					await import(
						/* webpackChunkName: "content" */
						/* webpackPrefetch: true */
						"@/pages/content"
					)
				).default,
			};
		},
	},
]);

export default router;
