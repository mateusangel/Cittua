import {
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Login from "../pages/Login";
import SetPassword from "../pages/SetPassword";
import PrivateRoutes from "./PrivateRoutes";
import Tenants from "../pages/Tenants";
import Users from "../pages/Users";
import Profiles from "../pages/Profiles";
import Access from "../pages/Access";
import Notifications from "../pages/Notifications";
import Error from "../pages/Error";
import TenantsForm from "../pages/Tenants/TenantsForm";
import UsersForm from "../pages/Users/UsersForm";
import NotificationsForm from "../pages/Notifications/NotificationsForm";

function MainRoutes() {
  return (
    <Routes>
      <Route path="/" element={<PrivateRoutes/>}>
        <Route index element={<Navigate to='/tenants'/>}/>
        <Route path='tenants' element={<Tenants/>}/>
        <Route path='tenants/create' element={<TenantsForm/>}/>
        <Route path='tenants/edit/:itemId' element={<TenantsForm/>}/>
        <Route path='users' element={<Users/>}/>
        <Route path='users/create' element={<UsersForm/>}/>
        <Route path='users/edit/:itemId' element={<UsersForm/>}/>
        <Route path='profiles' element={<Profiles/>}/>
        <Route path='access' element={<Access/>}/>
        <Route path='notifications' element={<Notifications/>}/>
        <Route path='notifications/create' element={<NotificationsForm/>}/>
        <Route path='notifications/edit/:itemId' element={<NotificationsForm/>}/>
      </Route>
      <Route path="/login" element={<Login/>}/>
      <Route path="/recovery" element={<SetPassword type="recovery" />}/>
      <Route path="/activate/:token" element={<SetPassword type="activate"/>} />
      <Route path='/404' element={<Error params={{type:'pageNotFound'}}/>}/>
      <Route path='*' element={<Navigate to='/404' replace/>}/>
    </Routes>
  )
}

export default MainRoutes

