import { useState, useEffect } from 'react'
import Header from "./components/Header" 
import LeftBlock from "./components/LeftBlock"
import ListUsers from "./components/ListUsers"
import FormUserModal from "./components/FormUserModal"
import DeleteUserModal from "./components/DeleteUserModal"
import './css/styles.css'
import { API_BASE_URL } from './config/config';

export default function App() {

  const [listUsers, setListUsers] = useState([]);
  const [updateListUser, setUpdateListUser] = useState(true);

  useEffect(() => {
    if(updateListUser){
        const fetchData = async () => {
            try {
                const response = await fetch(API_BASE_URL + "/adminusuario/usuario/list");
                const data = await response.json();
                setListUsers(data);
            } catch (error) {
                console.error('Error fetching data:', error);
            }           
        };
        fetchData();
    }
    setUpdateListUser(false)
  }, [updateListUser]);


  const [userIdForm, setUserIdForm] = useState(0);
  const [objectUser, setObjectUser] = useState({id:'', nombres:'', apellidos:'', rut:0, dv:'', fechaNacimiento:'', correoElectronico:'', contrasena:''});

  useEffect(() => {
    if(userIdForm!=0){
        const fetchData = async () => {
            try {
                const response = await fetch(API_BASE_URL + "/adminusuario/usuario/" + userIdForm, {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                });
                const data = await response.json()
                setObjectUser(data);   
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        };
        fetchData();
    }      
    setUserIdForm(0);
  }, [userIdForm]);


  const [userIdDelete, setUserIdDelete] = useState(0);
  const [deleteUserAllowed, setDeleteUserAllowed] = useState(false);

  useEffect(() => {
    if(deleteUserAllowed){
        const fetchData = async () => {
            try {
                const response = await fetch(API_BASE_URL + "/adminusuario/usuario/" + userIdDelete, {
                    method: 'DELETE',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                });
                const answer = await response.text();
                if(answer === "El usuario fue eliminado exitosamente"){
                    setUpdateListUser(true)
                    setShowDeleteModal(false)
                }
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        };
        fetchData();
    }
    setDeleteUserAllowed(false)
  }, [deleteUserAllowed]);



  const [showModal, setShowModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isEditForm, setIsEditForm] = useState(false);

  return (
    <>
      <Header textHeaderProp={"User Administrator"}/>
      <div class="container">

        <FormUserModal 
        objectUserProp={objectUser} 
        setUpdateListUserProp={setUpdateListUser}                
        isEditFormProp={isEditForm} 
        showModalProp={showModal}
        setShowModalProp={setShowModal}/>

        <LeftBlock 
        setShowModalProp={setShowModal}
        setIsEditFormProp={setIsEditForm}
        setObjectUserProp={setObjectUser}/>

        <ListUsers 
        setUserIdFormProp={setUserIdForm}
        listUsersProp={listUsers} 
        setShowModalProp={setShowModal}
        setIsEditFormProp={setIsEditForm} 
        setShowDeleteModalProp={setShowDeleteModal} 
        setUserIdDeleteProp={setUserIdDelete}/>

        <DeleteUserModal 
        showDeleteModalProp={showDeleteModal} 
        setShowDeleteModalProp={setShowDeleteModal}
        setDeleteUserAllowedProp={setDeleteUserAllowed}/>

      </div>
  </>
  )
}
