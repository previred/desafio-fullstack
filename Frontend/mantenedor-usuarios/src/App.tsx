import React, { useState } from 'react';
import './App.css';
import UserForm from './components/UserForm';
import UserList from './components/UserList';
import { Spinner } from 'react-bootstrap';

function App() {
  const [editingUser, setEditingUser] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [updateList, setUpdateList] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSave = () => {
    setLoading(true);
    setEditingUser(null);
    setShowForm(false);
    setUpdateList(!updateList);
    setLoading(false);
  };

  const handleCancel = () => {
    setEditingUser(null);
    setShowForm(false);
  };

  const handleAddUser = () => {
    setEditingUser(null);
    setShowForm(true);
  };

  const handleEditUser = (user: any) => {
    setEditingUser(user);
    setShowForm(true);
  };

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Mantenedor de Usuarios</h1>
      {loading && <Spinner animation="border" />}
      <div className="row">
        <div className="col-md-12">
          {showForm ? (
            <UserForm user={editingUser} onSave={handleSave} onCancel={handleCancel} />
          ) : (
            <div className="d-flex justify-content-end">
              <button className="btn btn-primary" onClick={handleAddUser}>
                Agregar Usuario Nuevo
              </button>
            </div>
          )}
        </div>
        <div className="col-md-12 mt-4">
          <UserList updateList={updateList} onEditUser={handleEditUser} />
        </div>
      </div>
    </div>
  );
}

export default App;