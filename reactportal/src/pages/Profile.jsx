import {useContext} from "react";
import { AuthContext } from "../context/AuthContext";
 
function Profile(){
    const {user} =useContext(AuthContext);

    return(
        <div className="Profile">
            <h2>User Profile</h2>
              <img src={user?.avatar} alt="User Avatar" />
              <p><b>Name:</b> {user?.name}</p>
              <p><b>Email:</b>{user?.email}</p>
        </div>
    )
}
export default Profile;