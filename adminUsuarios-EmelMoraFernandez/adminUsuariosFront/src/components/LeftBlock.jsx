import {useState, useEffect} from 'react';


function LeftBlock({setShowModalProp,setIsEditFormProp,setObjectUserProp}){  
    
    const addNewUser = () => {
        setShowModalProp(true)
        setIsEditFormProp(false)
        setObjectUserProp({id:'', nombres:'', apellidos:'', rut:0, dv:'', fechaNacimiento:'', correoElectronico:'', contrasena:''})
    };

     
    return(
        <div className="leftBlockStyle">
            <br/>
            <button className="createUsersButton" onClick={() => addNewUser()}> 
                Create User
            </button>       
        </div>
    )
}

export default LeftBlock;