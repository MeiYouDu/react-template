import { StrictMode } from "react";
import { RouterProvider } from "react-router";
import router from "../routes";

function App() {
	return (
		<StrictMode>
			<RouterProvider
				router={router}></RouterProvider>
		</StrictMode>
	);
}

export default App;
