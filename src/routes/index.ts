import { createBrowserRouter } from "react-router";
import Welcome from "../pages/welcome.tsx";
import Content from "../pages/content.tsx";

const router = createBrowserRouter([
	{
		path: "/",
		Component: Welcome,
	},
	{
		path: "/content",
		Component: Content,
	},
]);

export default router;
