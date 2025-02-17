import React, { useState, useEffect } from 'react';
import {
    Button,
    TextField,
    TableContainer,
    Table,
    TableHead,
    TableRow,
    TableCell,
    TableBody,
    IconButton,
    Paper,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    TablePagination,
    Grid, InputLabel, Alert, AlertTitle, Snackbar, SnackbarCloseReason, InputAdornment
} from '@mui/material';
import {Add as AddIcon, Edit as EditIcon, Delete as DeleteIcon, VisibilityOff, Visibility} from '@mui/icons-material';
import { Usuario } from '../models/Usuario';
import { fetchUsuarios, addUsuario, updateUsuario, deleteUsuario } from '../services/usuarioService';
//import useValidateRut from '../hooks/useValidateEmail'; // Importa el hook

import useValidateRut from "../hooks/useValidateRut"; // Importa el hook
import useValidateEmail from '../hooks/useValidateEmail';

const UsuariosPageForm: React.FC = () => {
    const [usuarios, setUsuarios] = useState<Usuario[]>([]);
    const [busqueda, setBusqueda] = useState<string>('');
    const [modalOpen, setModalOpen] = useState<boolean>(false);
    const [modalType, setModalType] = useState<'add' | 'edit' | 'delete' | null>(null);
    const [usuarioActual, setUsuarioActual] = useState<Usuario | null>(null);
    const [alerta, setOpenAlerta] = useState<{ mensaje: string; tipo: 'success' | 'error' | null }>({ mensaje: '', tipo: null });
    const [errores, setErrores] = useState<{ rut?: string; correo?: string; contrasena?: string }>({});
    const [pagina, setPagina] = useState<number>(0);
    const [usuariosPorPagina, setUsuariosPorPagina] = useState<number>(5);


    const { isValidRut, validateRut } = useValidateRut();
    const { isValidEmail, validateEmail } = useValidateEmail();




    const hoy = new Date().toISOString().split("T")[0]; // Obtiene la fecha actual en formato YYYY-MM-DD

    // Cargar usuarios desde API
    useEffect(() => {
        const obtenerUsuarios = async () => {
            const respuesta = await fetchUsuarios();

            if (respuesta.status === 200 && respuesta.data) {
                setUsuarios(respuesta.data); // Ahora setUsuarios recibe solo el arreglo de usuarios
            } else {
                // Manejo de error si la respuesta no es exitosa o si los datos son nulos
                console.error('Error al obtener los usuarios');
            }
        };

        obtenerUsuarios();
    }, []);


    const handleCloseAlert = () => {
        setOpenAlerta({ tipo: null, mensaje: '' });
    };

    const handleOpenModal = (type: 'add' | 'edit' | 'delete', usuario?: Usuario) => {

        console.log('Abriendo modal:', type, usuario);
        setModalType(type);

        setUsuarioActual(usuario || { id: Date.now(), nombres: '', apellidos: '', rut: '', dv: '',fechaNacimiento: '', correoElectronico: '', contrasena: '' });

        // Esto es para evitar validar sobre datos existentes que se cargen al seleccionar 'Editar'
        if (usuario?.rut !== undefined && usuario?.dv !== undefined) {
            validateRut('1-9');
        } else {
            validateRut('1-0');
        }

        if (usuario?.correoElectronico !== undefined) {
            validateEmail('mail@mail.com');
        } else {
            validateEmail('0');
        }

        setModalOpen(true);

    };

    useEffect(() => {
        console.log('Estado modal actualizado:', modalOpen);
    }, [modalOpen]);

    const handleCloseModal = () => {
        setModalOpen(false);
        setUsuarioActual(null);
    };


    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setUsuarioActual({ ...usuarioActual!, [e.target.name]: e.target.value });

        const nuevosErrores: { rut?: string; correo?: string } = {};

        nuevosErrores.rut = 'RUT invalido';
        nuevosErrores.correo = 'Correo invalido';

        if (Object.keys(nuevosErrores).length) {
            setErrores(nuevosErrores);
        }


        if (usuarioActual?.rut !== '' && e.target.name === 'dv' && e.target.value) {
            validateRut(usuarioActual?.rut +  '-' + e.target.value)
        }

        if (usuarioActual?.dv !== '' && e.target.name === 'rut' && e.target.value) {
            validateRut(e.target.value +  '-' + usuarioActual?.dv)
        }

        if (e.target.name === 'correoElectronico') {
            validateEmail(e.target.value);
        }

    };

    // const agregarUsuario = async () => {
    //     if (!usuarioActual) return;
    //     const { id, ...usuarioSinId } = usuarioActual; // Elimina el campo id
    //     await addUsuario(usuarioSinId);
    //
    //     const respuesta = await fetchUsuarios();
    //     if (respuesta.status === 200 && respuesta.data) {
    //         setUsuarios(respuesta.data); // Ahora setUsuarios recibe solo el arreglo de usuarios
    //     } else {
    //         // Manejo de error si la respuesta no es exitosa o si los datos son nulos
    //         console.error('Error al obtener los usuarios');
    //     }
    //     handleCloseModal();
    // };

    const agregarUsuario = async () => {
        if (!usuarioActual) return;
        const { id, ...usuarioSinId } = usuarioActual;
        const respuesta = await addUsuario(usuarioSinId);

        if (respuesta.status === 200) {
            setOpenAlerta({ mensaje: 'Usuario agregado correctamente', tipo: 'success' });
            const respuesta = await fetchUsuarios();
            if (respuesta.status === 200 && respuesta.data) {
                setUsuarios(respuesta.data);
            } else {
                console.error('Error al obtener los usuarios');
            }
        } else {
            setOpenAlerta({ mensaje: 'Hubo un error al agregar el usuario', tipo: 'error' });
        }

        handleCloseModal();
        setTimeout(() => {
            setOpenAlerta({ tipo: null, mensaje: '' });
        }, 3000);
    };


    const editarUsuario = async () => {
        if (!usuarioActual) return;
        const respuesta = await updateUsuario(usuarioActual);

        if (respuesta.status === 200) {
            setOpenAlerta({ mensaje: 'Usuario actualizado correctamente', tipo: 'success' });
            const respuesta = await fetchUsuarios();
            if (respuesta.status === 200 && respuesta.data) {
                setUsuarios(respuesta.data); // Ahora setUsuarios recibe solo el arreglo de usuarios
            } else {
                // Manejo de error si la respuesta no es exitosa o si los datos son nulos
                console.error('Error al obtener los usuarios');
            }
            handleCloseModal();

            setTimeout(() => {
                setOpenAlerta({ tipo: null, mensaje: '' });
            }, 3000);

        } else {
            setOpenAlerta({ mensaje: 'Hubo un error al editar el usuario', tipo: 'error' });
            setTimeout(() => {
                setOpenAlerta({ tipo: null, mensaje: '' });
            }, 3000);
        }
        handleCloseModal();
    };

    const eliminarUsuario = async () => {
        if (!usuarioActual) return;
        const id = usuarioActual.id ?? -1; // Si `id` es undefined, asigna un valor por defecto como -1
        if (id === -1) return; // Si el `id` sigue siendo -1, no hacemos la eliminacion


        try {
            // Llamamos a la función de eliminar usuario
            const respuesta = await deleteUsuario(id);

            console.log(respuesta); // Verifica la respuesta

            // Si la respuesta es correcta
            if (respuesta.status === 200) {
                setOpenAlerta({ mensaje: 'Usuario eliminado correctamente', tipo: 'success' });
                const respuesta = await fetchUsuarios();
                if (respuesta.status === 200 && respuesta.data) {
                    setUsuarios(respuesta.data); // Ahora setUsuarios recibe solo el arreglo de usuarios
                } else {
                    // Manejo de error si la respuesta no es exitosa o si los datos son nulos
                    console.error('Error al obtener los usuarios');
                }
            } else {
                // En caso de error en la eliminación
                setOpenAlerta({ mensaje: 'Hubo un error al eliminar el usuario', tipo: 'error' });
            }

            // Cerrar el modal después de manejar la alerta
            handleCloseModal();

            // Limpiar la alerta después de 3 segundos
            setTimeout(() => {
                setOpenAlerta({ tipo: null, mensaje: '' });
            }, 3000);
        } catch (error) {
            // En caso de error inesperado
            console.error(error);
            setOpenAlerta({ mensaje: 'Hubo un error al eliminar el usuario', tipo: 'error' });

            // Limpiar la alerta después de 3 segundos
            setTimeout(() => {
                setOpenAlerta({ tipo: null, mensaje: '' });
            }, 3000);
        }

    };

    const usuariosFiltrados = usuarios.filter(user =>
        //String(user.id).includes(busqueda.toLowerCase()) ||
        user.nombres.toLowerCase().includes(busqueda.toLowerCase()) ||
        user.apellidos.toLowerCase().includes(busqueda.toLowerCase()) ||
        String(user.rut).includes(busqueda) // Convertir `rut` a string
    );

    const usuariosPaginados = usuariosFiltrados.slice(pagina * usuariosPorPagina, (pagina + 1) * usuariosPorPagina);

    const handleChangePage = (event: React.MouseEvent<HTMLButtonElement> | null, newPage: number) => {
        setPagina(newPage);
    };

    const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
        setUsuariosPorPagina(parseInt(event.target.value, 10));
        setPagina(0);
    };


    return (
        <div style={{ padding: 16 }}>
    <h1>Mantenedor de Usuarios</h1>

        <Button variant="contained" color="primary" onClick={() => handleOpenModal('add')} startIcon={<AddIcon />}>Agregar</Button>


        <TextField
            label="Buscar por Nombres, Apellidos o RUT"
            fullWidth
            margin="dense"
            onChange={(e) => setBusqueda(e.target.value)}
        />

    <TableContainer component={Paper}>
        <Table>
            <TableHead>
                <TableRow>
                    <TableCell>ID</TableCell>
        <TableCell>Nombres</TableCell>
        <TableCell>Apellidos</TableCell>
        <TableCell>RUT</TableCell>
        <TableCell>DV</TableCell>
        <TableCell>Fecha Nacimiento</TableCell>
    <TableCell>Correo Electronico</TableCell>
    <TableCell>Acciones</TableCell>
    </TableRow>
    </TableHead>
    <TableBody>
    {usuariosPaginados.map(user => (
            <TableRow key={user.id}>
            <TableCell>{user.id}</TableCell>
            <TableCell>{user.nombres}</TableCell>
            <TableCell>{user.apellidos}</TableCell>
            <TableCell>{user.rut}</TableCell>
            <TableCell>{user.dv}</TableCell>
            <TableCell>{user.fechaNacimiento}</TableCell>
            <TableCell>{user.correoElectronico}</TableCell>
            <TableCell>
            <IconButton color="primary" onClick={() => handleOpenModal('edit', user)}><EditIcon /></IconButton>
    <IconButton color="secondary" onClick={() => handleOpenModal('delete', user)}><DeleteIcon /></IconButton>
    </TableCell>
    </TableRow>
))}
    </TableBody>
    </Table>
    </TableContainer>
    <TablePagination
    rowsPerPageOptions={[5, 10, 25]}
    component="div"
    count={usuariosFiltrados.length}
    rowsPerPage={usuariosPorPagina}
    page={pagina}
    onPageChange={handleChangePage}
    onRowsPerPageChange={handleChangeRowsPerPage}
    labelRowsPerPage="Filas por pagina"
    labelDisplayedRows={({ from, to, count }) => `${from}-${to} de ${count}`}
    />
    {/* Modal handling */}

            <Dialog open={modalOpen} onClose={handleCloseModal}>
                <DialogTitle>{modalType === 'add' ? 'Agregar Usuario' : modalType === 'edit' ? 'Editar Usuario' : 'Eliminar Usuario'}</DialogTitle>
                <DialogContent>
                    <Grid container spacing={2}>
                        {modalType === 'delete' ? (
                            <p>¿Estas seguro de eliminar este usuario?</p>
                        ) : (
                            <>
                                <Grid item xs={12}>
                                    <TextField label="Nombres" name="nombres" fullWidth margin="dense" onChange={handleChange} value={usuarioActual?.nombres} />
                                </Grid>
                                <Grid item xs={12}>
                                    <TextField label="Apellidos" name="apellidos" fullWidth margin="dense" onChange={handleChange} value={usuarioActual?.apellidos} />
                                </Grid>
                                <Grid item xs={10}>
                                    <TextField label="RUT" name="rut" fullWidth margin="dense" onChange={handleChange} value={usuarioActual?.rut}
                                               error={!isValidRut && usuarioActual?.rut !== '' && usuarioActual?.dv !== ''}
                                               helperText={!isValidRut && usuarioActual?.rut !== '' && usuarioActual?.dv !== '' ? errores.rut : ""}

                                                />

                                </Grid>

                                <Grid item xs={2}>
                                    <TextField label="DV" name="dv" fullWidth margin="dense" onChange={handleChange} value={usuarioActual?.dv}
                                               error={!isValidRut && usuarioActual?.rut !== '' && usuarioActual?.dv !== ''}  />
                                </Grid>

                                <Grid item xs={12}>

                                    <TextField
                                        label="Fecha de Nacimiento"
                                        type="date"
                                        name="fechaNacimiento"
                                        fullWidth
                                        margin="dense"
                                        onChange={handleChange}
                                        value={usuarioActual?.fechaNacimiento || ''} // Se muestra vacio si no hay dato
                                        InputLabelProps={{
                                            shrink: true, // El label se mantiene arriba solo si hay valor
                                        }}
                                        inputProps={{
                                            max: hoy, // Restringe la selección a fechas hasta hoy
                                        }}
                                    />
                                </Grid>
                                <Grid item xs={12}>
                                    <TextField
                                        label="Correo Electrónico"
                                        name="correoElectronico"
                                        fullWidth
                                        margin="dense"
                                        onChange={handleChange}
                                        value={usuarioActual?.correoElectronico}
                                        error={!isValidEmail && usuarioActual?.correoElectronico !== ''}
                                        helperText={!isValidEmail && usuarioActual?.correoElectronico !== '' ? errores.correo : ""}
                                         />
                                </Grid>

                                <Grid item xs={12}>
                                    <TextField
                                        label="Contraseña"
                                        name="contrasena"
                                        type="password"
                                        fullWidth
                                        margin="dense"
                                        onChange={handleChange}
                                        value={usuarioActual?.contrasena}
                                        error={!!errores.contrasena}
                                        helperText={errores.contrasena}
                                    />
                                </Grid>

                            </>
                        )}
                    </Grid>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleCloseModal} color="secondary">Cancelar</Button>
                    {modalType === 'add' && <Button onClick={agregarUsuario} color="primary" disabled={!isValidEmail}>Agregar</Button>}
                    {modalType === 'edit' && <Button onClick={editarUsuario} color="primary" disabled={!isValidEmail}>Guardar</Button>}
                    {modalType === 'delete' && <Button onClick={eliminarUsuario} color="primary">Eliminar</Button>}
                </DialogActions>
            </Dialog>
            <Snackbar open={alerta.tipo !== null} autoHideDuration={12000} onClose={handleCloseAlert}>
                <Alert
                    onClose={handleCloseAlert}
                    severity={alerta.tipo ?? 'info'}  // Usa 'info' como valor por defecto si es null
                    variant="filled"
                    sx={{ width: '100%' }}
                >
                    {alerta.mensaje}
                </Alert>
            </Snackbar>
    </div>
);
};

export default UsuariosPageForm;
