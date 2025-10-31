import React from 'react';
import { Link } from 'react-router-dom';
import { LuCodesandbox } from 'react-icons/lu';
import { RxDashboard } from 'react-icons/rx';
import { FaUsersLine } from 'react-icons/fa6';
import { PiChatsBold } from 'react-icons/pi';
import { FaBagShopping } from 'react-icons/fa6';
import { RiShoppingCartFill } from 'react-icons/ri';
import { MdSource } from 'react-icons/md';
import { GiShoppingBag } from 'react-icons/gi';
import { IoIosSettings } from 'react-icons/io';
import { FaDoorOpen } from 'react-icons/fa';

function Sidebar() {
	return (
		<div className="w-50 h-screen">
			<div className="flex items-center justify-center pt-4 mb-5 py-4 ">
				<LuCodesandbox className="text-4xl text-green-400" />
			</div>

			<Link to="dashboard">
				<div className="flex items-center pl-10 gap-1.5 hover:bg-green-600 hover:text-white py-2 mb-3">
					<RxDashboard />
					Dashboard
				</div>
			</Link>
			<Link to="customers">
				<div className="flex items-center gap-1.5 pl-10 hover:bg-green-600 hover:text-white py-2 mb-3">
					<FaUsersLine />
					Customers
				</div>
			</Link>
			<Link to="chats">
				<div className="flex items-center pl-10 gap-1.5 hover:bg-green-600 hover:text-white py-2 mb-3">
					<PiChatsBold />
					<p>Chats</p>
				</div>
			</Link>
			<Link to="products">
				<div className="flex items-center pl-10 gap-1.5 hover:bg-green-600 hover:text-white py-2 mb-3">
					<FaBagShopping />
					Products
				</div>
			</Link>
			<Link to="orders">
				<div className="flex items-center pl-10 gap-1.5 hover:bg-green-600 hover:text-white py-2 mb-3">
					<RiShoppingCartFill />
					Orders
				</div>
			</Link>
			<Link to="sources">
				<div className="flex items-center pl-10 gap-1.5 hover:bg-green-600 hover:text-white py-2 mb-3">
					<MdSource />
					Sources
				</div>
			</Link>
			<Link to="store">
				<div className="flex items-center pl-10 gap-1.5 hover:bg-green-600 hover:text-white py-2 mb-3">
					<GiShoppingBag />
					Store
				</div>
			</Link>
			<Link to="setting">
				<div className="flex items-center pl-10 gap-1.5 hover:bg-green-600 hover:text-white py-2 mb-3">
					<IoIosSettings />
					Setting
				</div>
			</Link>
			<div className="flex items-center pl-10 gap-1.5 mt-40">
				<FaDoorOpen />
				Logout
			</div>
		</div>
	);
}

export default Sidebar;
