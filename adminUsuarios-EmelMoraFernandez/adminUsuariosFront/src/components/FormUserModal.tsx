import React, {useState, useEffect, FormEvent} from 'react';
import { API_BASE_URL } from '../config/config';

interface User {
    id: number;
    nombres: string;
    apellidos: string;
    rut: number;
    dv: string;
    fechaNacimiento: string;
    correoElectronico: string;
    contrasena: string;
}

interface FormUserModalProps {
    objectUserProp: User;
    setUpdateListUserProp: React.Dispatch<React.SetStateAction<boolean>>;
    isEditFormProp: Boolean;
    showModalProp: Boolean;
    setShowModalProp: React.Dispatch<React.SetStateAction<boolean>>;
}


function FormUserModal({objectUserProp,setUpdateListUserProp,isEditFormProp,
                       showModalProp,setShowModalProp} : FormUserModalProps){

    const [idForm, setIdForm] = useState<number>(0);
    const [nombresForm, setNombresForm] = useState<string>('');
    const [apellidosForm, setApellidosForm] = useState<string>('');
    const [rutForm, setRutForm] = useState<number>(0);
    const [dvForm, setDvForm] = useState<string>('');
    const [fechaNacimientoForm, setFechaNacimientoForm] = useState<string>('');
    const [correoElectronicoForm, setCorreoElectronicoForm] = useState<string>('');
    const [contrasenaForm, setContrasenaForm] = useState<string>('');
    
    const [nameButtonForm, setNameButtonForm] = useState<string>('');
    const [error, setError] = useState<string>('');

    
    useEffect(() => {
        setIdForm(objectUserProp.id);
        setNombresForm(objectUserProp.nombres);
        setApellidosForm(objectUserProp.apellidos);
        setRutForm(objectUserProp.rut);
        setDvForm(objectUserProp.dv);

        if (objectUserProp.fechaNacimiento) {
            const date = new Date(objectUserProp.fechaNacimiento);
            setFechaNacimientoForm(date.toISOString().split("T")[0]); 
        } else {
            setFechaNacimientoForm("");
        }
        setCorreoElectronicoForm(objectUserProp.correoElectronico);
        setContrasenaForm(objectUserProp.contrasena);
        setError('');

        if(isEditFormProp){
            setNameButtonForm("Update")
        }else{
            setNameButtonForm("Create")
        }
    }, [objectUserProp]);

    const handleSubmitCateg = async (event: FormEvent) => {

        event.preventDefault();
        if (!nombresForm || !apellidosForm || !rutForm || !rutForm || !dvForm || !fechaNacimientoForm || !correoElectronicoForm || !contrasenaForm) {
            setError('All fields are required.');
            return;
        }

        try {
            const dateObj = new Date(fechaNacimientoForm);
            let formattedFechaNac = `${dateObj.getFullYear()}-${String(dateObj.getMonth() + 1).padStart(2, "0")}-${String(dateObj.getDate()).padStart(2, "0")} 00:00:00`;
        
            const metod = isEditFormProp ? 'PUT' : 'POST';
            const url = `${API_BASE_URL}/adminusuario/usuario?nombres=${nombresForm}&apellidos=${apellidosForm}&rut=${rutForm}` +
            `&dv=${dvForm}&fechaNacimiento=${formattedFechaNac}&correoElectronico=${correoElectronicoForm}&contrasena=${contrasenaForm}`;
            const fullUrl = isEditFormProp ? `${url}&id=${idForm}` : url;

            const response = await fetch(fullUrl, {
                method: metod,
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            if (response.ok) {      
                setUpdateListUserProp(true)
                setIdForm(0)
                setNombresForm("");
                setApellidosForm("");
                setRutForm(0);
                setDvForm("");
                setFechaNacimientoForm("");
                setCorreoElectronicoForm("");
                setContrasenaForm(""); 

                setError('');
                closeFormModal();
            } else {
                console.error('Error in request:', response);
                setError('Error in response from server.');
            }
        } catch (error) {
            console.error('Error in request:', error);
            setError('Error in request.');
        }         
    };
    
    const closeFormModal = () => {
        setShowModalProp(false)
        setError('');
    }; 

    return(
        <div className="modal" style={{display: showModalProp ? 'block' : 'none'}}>             
            <form className="creaEditForm" onSubmit={handleSubmitCateg}>
                   
                <div style={{color: 'white', padding: '10px 20px', width: '80%'}}>
                    <div style={{ display: "flex"}}>
                        <a className='formTittleText'>Nombres</a>
                        <input
                            id="nombres" className="inputform"
                            type="text"
                            placeholder="Nombres"
                            value={nombresForm}
                            onChange={(e) => setNombresForm(e.target.value)}
                        />
                    </div>
                    <br/>

                    <div style={{ display: "flex"}}>
                        <a className='formTittleText'>Apellidos</a>
                        <input
                            id="apellidos" className="inputform"
                            type="text"
                            placeholder="Apellidos"
                            value={apellidosForm}
                            onChange={(e) => setApellidosForm(e.target.value)}
                        />
                    </div>
                    <br/>

                    <div style={{ display: "flex"}}>
                        <a className='formTittleText'>RUT</a>
                        <input
                            id="rut" className="inputform"
                            type="number"
                            placeholder="RUT"
                            value={rutForm}
                            onChange={(e) => setRutForm(Number(e.target.value))}
                        />
                    </div>
                    <br/>

                    <div style={{ display: "flex"}}>
                        <a className='formTittleText'>DV</a>
                        <input
                            id="dv" className="inputform"
                            type="text"
                            placeholder="DV"
                            value={dvForm}
                            onChange={(e) => setDvForm(e.target.value)}
                        />
                    </div>
                    <br/>

                    <div style={{ display: "flex"}}>
                        <a className='formTittleText'>Fecha Nacimiento</a>
                        <input
                            id="fechaNacimiento" className="inputform"
                            type="date"
                            placeholder="Fecha Nacimiento"
                            value={fechaNacimientoForm}
                            onChange={(e) => setFechaNacimientoForm(e.target.value)}
                        />
                    </div>
                    <br/>

                    <div style={{ display: "flex"}}>
                        <a className='formTittleText'>Correo Electronico</a>
                        <input
                            id="correoElectronico" className="inputform"
                            type="text"
                            placeholder="Correo Electronico"
                            value={correoElectronicoForm}
                            onChange={(e) => setCorreoElectronicoForm(e.target.value)}
                        />
                    </div>
                    <br/>

                    <div style={{ display: "flex"}}>
                        <a className='formTittleText'>Contrasena</a>
                        <input
                            id="contrasena" className="inputform"
                            type="text"
                            placeholder="Contrasena"
                            value={contrasenaForm}
                            onChange={(e) => setContrasenaForm(e.target.value)}
                        />
                    </div>
                              
                    {error && <p style={{ color: 'red' }}>{error}</p>}
                </div>

                <div style={{ padding: '10px 20px',width: '20%'}}>
                    <button type="submit" className="buttoncreaEditFormAction"> 
                        {nameButtonForm} 
                    </button> 
                    <br/><br/>
                    <button onClick={(e) => { e.preventDefault(); closeFormModal(); }} className="buttoncreaEditFormCancel"> 
                        Cancel
                    </button> 
                </div>  
            </form >      
        </div>        
    )
}                                

export default FormUserModal;