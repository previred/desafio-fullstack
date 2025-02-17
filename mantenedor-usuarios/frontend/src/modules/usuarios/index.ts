import UsuariosPageForm from './components/UsuariosPageForm';
import * as usuarioService from './services/usuarioService';
import { Usuario } from './models/Usuario';
import useValidateRut from './hooks/useValidateRut';
//import { validarCorreo } from './hooks/validaCorreo';

export {
  UsuariosPageForm,
  usuarioService,
  useValidateRut
};
export type { Usuario };

