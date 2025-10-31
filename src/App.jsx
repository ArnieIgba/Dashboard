import Dashboard from './Dashboard/pages/Dashboard';
import Sidebar from './Dashboard/Sidebar';
// import Customers from './Dashboard/pages/Customers';
// import Chats from './Dashboard/pages/Chats';
// import Products from './Dashboard/pages/Products';
// import Orders from './Dashboard/pages/Orders';
// import Sources from './Dashboard/pages/Sources';
// import Store from './Dashboard/pages/Store';
// import S from './Dashboard/pages/Store';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
	return (
		<BrowserRouter>
			<div className="flex ">
				<Sidebar />
				<Dashboard />

				{/* <div className="flex-1 overflow-auto bg-gray-50">
					<Routes>
						<Route path="/" element={<Dashboard />} />
						<Route path="/dashboard" element={<Dashboard />} />
						<Route path="/customers" element={<Customers />} />
						<Route path="/chats" element={<Chats />} />
						<Route path="/products" element={<Products />} />
						<Route path="/orders" element={<Orders />} />
						<Route path="/sources" element={<Sources />} />
						<Route path="/store" element={<Store />} />
						<Route path="/setting" element={<Setting />} />
					</Routes>
				</div> */}
			</div>
		</BrowserRouter>
	);
}

export default App;
