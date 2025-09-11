import { StrictMode } from "react";
import { RouterProvider } from "react-router";
import router from "@/routes";
import { Layout } from "antd";

function App() {
	return (
		<StrictMode>
			<Layout className={"h-full w-full"}>
				<Layout.Sider width={256}>
					Sider
				</Layout.Sider>
				<Layout>
					<Layout.Header>Header</Layout.Header>
					<Layout.Content>
						<RouterProvider
							router={
								router
							}></RouterProvider>
					</Layout.Content>
					<Layout.Footer>Footer</Layout.Footer>
				</Layout>
			</Layout>
		</StrictMode>
	);
}

export default App;
