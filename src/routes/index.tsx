import {
  Routes,
  Route,
} from "react-router-dom";

import Login from "../pages/Login";
import SetPassword from "../pages/SetPassword";
import PrivateRoutes from "./PrivateRoutes";

function MainRoutes () {
  return (
    <Routes>
      <Route path="/" element={<PrivateRoutes/>}>
        
      </Route>
      <Route path="/login" element={<Login/>}/>
      <Route path="/recovery" element={<SetPassword type="recovery" />}/>
      <Route path="/activate/:token" element={<SetPassword type="activate"/>} />
    </Routes>
  )
}

export default MainRoutes

