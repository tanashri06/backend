
import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const Edituser = ( { user, fetchUsers } ) =>
{
    const [ username, setUsername ] = useState( user.username );
    const [ email, setEmail ] = useState( user.email );

    const updateUser = async () =>
    {
        try
        {
            await axios.put( `http://localhost:8080/api/users/${ user._id }`, {
                username,
                email,
            } );

            toast.success( "User Updated" );

            fetchUsers();
        } catch ( error )
        {
            console.log( error );
            toast.error( "Error Updating User" );
        }
    };

    return (
        <div>
            <input value={ username } onChange={ ( e ) => setUsername( e.target.value ) } />

            <input value={ email } onChange={ ( e ) => setEmail( e.target.value ) } />

            <button onClick={ updateUser }>Update</button>
        </div>
    );
};

export default Edituser;
