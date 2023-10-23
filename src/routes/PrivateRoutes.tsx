import { useCookies } from 'react-cookie';
import { Navigate } from "react-router-dom";
import Dashboard from '../pages/Dashboard';


function PrivateRoutes() {
	const [cookies] = useCookies(['user']);

	if (!cookies.user || (cookies.user?.msg && cookies.user?.msg === 'Token has expired')) {
		return <Navigate to='/login' replace/>
	} 

	return <Dashboard/>

} 

export default PrivateRoutes