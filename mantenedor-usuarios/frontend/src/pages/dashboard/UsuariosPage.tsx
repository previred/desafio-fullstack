import React from 'react';
import UsuariosPageForm from '../../modules/usuarios/components/UsuariosPageForm'; // Importa el componente

const UsuariosPage: React.FC = () => {
  return (
      <div>
        {/*<h1>Mantenedor de Usuarios</h1>*/}
        <UsuariosPageForm /> {/* Renderiza el formulario de usuarios */}
      </div>
  );
};

export default UsuariosPage;