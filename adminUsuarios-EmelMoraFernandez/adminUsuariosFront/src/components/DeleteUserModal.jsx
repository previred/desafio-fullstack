import {useState, useEffect} from 'react';


function DeleteUserModal({showDeleteModalProp,setShowDeleteModalProp,setDeleteUserAllowedProp}){


    const closeDeleteModal = () => {
        setShowDeleteModalProp(false) 
    }; 

    const deleteUser = () => {
        setDeleteUserAllowedProp(true)  
    };

    return(
        <div className="modal" style={{display: showDeleteModalProp ? 'block' : 'none'}}>
            <div className="DeleteModalContent"> 

                <div style={{margin: 'auto', width: '90%', color: 'white'}}>
                    <h3 style={{textAlign: 'center'}}>Are you sure you want to remove this user?</h3>  
                </div> 
                <br/>

                <div style={{margin: 'auto', width: '90%', display: 'flex', justifyContent: 'space-between'}}>
                    <button onClick={() => deleteUser()} className="buttonDeleteAction"> 
                        Delete
                    </button> 
                    <button onClick={() => closeDeleteModal()} className="buttonDeleteCancel"> 
                        Cancel
                    </button>
                </div>    

            </div>       
        </div>        
    )
}

export default DeleteUserModal;