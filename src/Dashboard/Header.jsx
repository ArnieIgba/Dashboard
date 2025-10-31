import { CiSearch } from 'react-icons/ci';
import { CiBellOn } from 'react-icons/ci';

const Header = () => {
	return (
		<div className="bg-gray-50 w-full py-3  px-8 flex justify-between">
			<div className="font-bold">Sales Management</div>
			<div className="flex gap-8">
				<form className="flex items-center gap-2 border border-gray-200 p-2 rounded">
					<span>
						<CiSearch />
					</span>
					<input type="search" placeholder="Search here... " />
				</form>
				<div className="flex justify-center">
					<CiBellOn className="text-3xl bg-gray-100 rounded-full py-1 mt-1" />
				</div>
				<div className="flex items-center ">
					<img
						src="../../public/Arnie.jpg"
						alt="picture"
						className="rounded-full w-12 h-12"
					/>
					<select name="" id="">
						<option value="Smith">Smith</option>
					</select>
				</div>
			</div>
		</div>
	);
};

export default Header;
