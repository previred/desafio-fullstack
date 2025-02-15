import React, { useEffect, useState } from 'react';
import { deleteUser, getUsers, updateUser } from '../services/user-service';
import { format } from 'rut.js';
import { Button, Modal } from 'react-bootstrap';
import moment from 'moment';
import ResultModal from './ResultModal';

interface UserListProps {
  updateList: boolean;
  onEditUser: (user: any) => void;
}

const UserList: React.FC<UserListProps> = ({ updateList, onEditUser }) => {
  const [users, setUsers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [userToDelete, setUserToDelete] = useState({
    id: null,
    nombres: '',
    apellidos: '',
  });
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [titleModal, setTitleModal] = useState('');

  useEffect(() => {
    obtenerUsuarios();
  }, [updateList]);

  const obtenerUsuarios = async () => {
    const response = await getUsers();
    setUsers(response.data);
  };

  const handleEliminar = async (id: number) => {
    try {
      await deleteUser(id);
      setTitleModal('Operación Exitosa');
      setErrorMessage('Usuario Eliminado OK');
    } catch (error) {
      setTitleModal('Error');
      setErrorMessage((error as any)?.response?.data?.message || 'Error desconocido');
    }
    setShowErrorModal(true);
    obtenerUsuarios();
    setShowModal(false);
  };

  const confirmDelete = (user: any) => {
    setUserToDelete(user);
    setShowModal(true);
  };

  return (
    <div>
      <h2>Lista de Usuarios</h2>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>RUT</th>
            <th>Nombres</th>
            <th>Apellidos</th>
            <th>Correo Electrónico</th>
            <th>Fecha de Nacimiento</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user: any) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{format(`${user.rut}-${user.dv}`)}</td>
              <td>{user.nombres}</td>
              <td>{user.apellidos}</td>
              <td>{user.correoElectronico}</td>
              <td>{moment(user.fechaNacimiento).format('DD/MM/YYYY')}</td>
              <td>
                <button className="btn btn-success btn-sm" onClick={() => onEditUser(user)}>Modificar</button>
                &nbsp;&nbsp;
                <button className="btn btn-danger btn-sm" onClick={() => confirmDelete(user)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Confirmación</Modal.Title>
        </Modal.Header>
        <Modal.Body>¿Estás seguro de que deseas eliminar al usuario {userToDelete?.nombres as any} {userToDelete?.apellidos as any}?</Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancelar
          </Button>
          <Button variant="primary" onClick={() => handleEliminar(userToDelete.id as any)}>
            Eliminar
          </Button>
        </Modal.Footer>
      </Modal>
      <ResultModal
        show={showErrorModal}
        onHide={() => setShowErrorModal(false)}
        message={errorMessage}
        title={titleModal}
      />
    </div>
  );
};

export default UserList;