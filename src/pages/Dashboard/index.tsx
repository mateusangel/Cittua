import { Outlet } from "react-router-dom"

import Sidebar from '../../components/Sidebar';
import Footer from "../../components/Footer";
import ErrorBoundary from "../../components/ErrorBoundary";
import { ErrorProvider } from "../../context/ErrorProvider";

function Dashboard() {
	return (
		<ErrorProvider>
			<ErrorBoundary>
				<div className='c-dashboard theme--light'>
					<Sidebar/>
					<div className='c-dashboard-main-content'>
						<Outlet/>
						<Footer/>
					</div>
				</div>
			</ErrorBoundary>
		</ErrorProvider>

	)
}

export default Dashboard