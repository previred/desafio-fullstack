import {useState, useEffect} from 'react';

import UserRow from "./UserRow"


function ListUsers({setUserIdFormProp,listUsersProp,setShowModalProp,
    setIsEditFormProp,setShowDeleteModalProp,setUserIdDeleteProp}){

    const handleClickEditUser = (idUser) => {
        setUserIdFormProp(idUser)
        setShowModalProp(true)
        setIsEditFormProp(true)
    }
    
    const handleClickDeleteUser = (idUser) => {
        setShowDeleteModalProp(true)
        setUserIdDeleteProp(idUser) 
    }

    return(
        <div className="listUsersBlockStyle">
            {listUsersProp.map((user) => (
                <UserRow key={user.id} userProp={user}
                handleClickEditUserProp={handleClickEditUser} 
                handleClickDeleteUserProp={handleClickDeleteUser}/>
            ))}
            
        </div>
    )
}

export default ListUsers;