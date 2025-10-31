import React from 'react';
import Header from '../Header';

function Dashboard() {
	return (
		<div className="bg-gray-50 w-full">
			<Header />
			<div className="flex items-center justify-between pt-8">
				<div className="pl-8">Sales</div>
				<div className="pl-8">Profit</div>
				<div className="flex items-center gap-100">
					<div>Recent Order</div>
					<div className="pr-8">
						<select name="" id="">
							<option value="1 month">1 month</option>
						</select>
					</div>
				</div>
			</div>
		</div>
	);
}

export default Dashboard;
