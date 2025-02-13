import React, {useState, useEffect} from 'react';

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

interface UserRowProps {
    userProp: User;
    handleClickEditUserProp: (id: number) => void;
    handleClickDeleteUserProp: (id: number) => void;
}

export default function UserRow({userProp,handleClickEditUserProp,handleClickDeleteUserProp} : UserRowProps){

    const {id,nombres,apellidos,rut,dv,fechaNacimiento,correoElectronico} = userProp

    const date = new Date(fechaNacimiento);

    return(
        <>
            <div className="userBlockStyle">

                <div style={{color: 'white', padding: '10px 20px', width: '30%'}}>
                    <a className='cartTittleText'>
                        Nombre completo:
                    </a> 
                    <br/>
                    <a className='cartTittleText'>
                        {nombres} {apellidos}
                    </a>                                         
                </div> 

                <div style={{color: 'white', padding: '10px 20px', width: '50%'}}> 
                    <p className='descripText'>RUT y DV: {rut}-{dv}</p>               
                    <p className='descripText'>Fecha Nacimiento: {date.toISOString().split("T")[0]}</p>
                    <p className='descripText'>Correo Electronico: {correoElectronico}</p>
                </div> 

                <div style={{ padding: '10px 20px',width: '20%'}}>
                    <button className='editUserButton' onClick={() => handleClickEditUserProp(id)}>
                        <img src="/images/edit.png" style={{width: '20px', height: '20px', marginRight: '10px'}}/>Edit
                    </button>
                    <br/>
                    <button className='editUserButton' onClick={() => handleClickDeleteUserProp(id)}>
                        <img src="/images/delete.png" style={{width: '20px', height: '20px', marginRight: '10px'}}/>Delete
                    </button>
                </div>    

            </div>
        </>        
    )
}
