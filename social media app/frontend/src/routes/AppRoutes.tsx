import {
Routes,
Route
} from "react-router-dom";

import Feed from "../pages/Feed";

import Login from "../pages/Login";

import Profile from "../pages/Profile";

export default function AppRoutes(){

return(

<Routes>

<Route
path="/"
element={<Feed/>}
/>

<Route
path="/login"
element={<Login/>}
/>

<Route
path="/profile"
element={<Profile/>}
/>

</Routes>

)

}