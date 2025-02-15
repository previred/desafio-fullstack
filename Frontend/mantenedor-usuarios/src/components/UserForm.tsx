import React, { useEffect, useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { createUser, updateUser } from '../services/user-service';
import { Modal, Button } from 'react-bootstrap';
import { validate } from 'rut.js';
import moment from 'moment';
import ResultModal from './ResultModal';

interface UserFormProps {
  user?: any;
  onSave: () => void;
  onCancel: () => void;
}

const UserForm: React.FC<UserFormProps> = ({ user, onSave, onCancel }) => {
  const [showModal, setShowModal] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [titleModal, setTitleModal] = useState('');

  const formik = useFormik({
    initialValues: {
      nombres: user?.nombres || '',
      apellidos: user?.apellidos || '',
      rut: user?.rut || '',
      dv: user?.dv || '',
      fechaNacimiento: user?.fechaNacimiento || '',
      correoElectronico: user?.correoElectronico || '',
      contrasena: user?.contrasena || '',
    },
    validationSchema: Yup.object({
      nombres: Yup.string().required('Nombres es requerido').max(50, 'Nombres no puede tener más de 50 caracteres'),
      apellidos: Yup.string().required('Apellidos es requerido').max(50, 'Apellidos no puede tener más de 50 caracteres'),
      rut: Yup.string().required('RUT es requerido').max(20, 'RUT no puede tener más de 20 caracteres'),
      dv: Yup.string().required('DV es requerido').test('valid-rut', 'RUT inválido', function (value) {
        return validate(this.parent.rut + value);
      }).max(1, 'DV no puede tener más de 1 caracteres'),
      fechaNacimiento: Yup.date().required('Fecha de Nacimiento es requerido'),
      correoElectronico: Yup.string().email('Correo Electrónico inválido').required('Correo Electrónico es requerido').max(100, 'Correo Electrónico no puede tener más de 100 caracteres'),
      contrasena: Yup.string().required('Contraseña es requerido').max(20, 'Contraseña no puede tener más de 20 caracteres').min(8, 'Contraseña no puede tener menos de 8 caracteres'),
    }),
    onSubmit: async (values) => {
      try {
        if (user?.id) {
          await updateUser(user.id, values);
          setErrorMessage('Usuario Actualizado OK');
        } else {
          await createUser(values);
          setErrorMessage('Usuario Creado OK');
        }
        setTitleModal('Operación Exitosa');
        setShowErrorModal(true);
      } catch (error) {
        setTitleModal('Error');
        setErrorMessage((error as any)?.response?.data?.message || 'Error desconocido');
        setShowErrorModal(true);
      }
    },
  });

  useEffect(() => {
    formik.setValues({
      nombres: user?.nombres || '',
      apellidos: user?.apellidos || '',
      rut: user?.rut || '',
      dv: user?.dv || '',
      fechaNacimiento: user?.fechaNacimiento ? moment.utc(user.fechaNacimiento).format('YYYY-MM-DD') : '',
      correoElectronico: user?.correoElectronico || '',
      contrasena: user?.contrasena || '',
    });
  }, [user]);

  const handleConfirmSave = () => {
    setShowModal(false);
    formik.handleSubmit();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const isValid = await formik.validateForm();
    if (Object.keys(isValid).length === 0) {
      setShowModal(true);
    } else {
      formik.handleSubmit(e as any);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <div className="row mb-3">
          <div className="col-md-6">
            <label className="form-label">Nombres</label>
            <input
              type="text"
              name="nombres"
              className={`form-control ${formik.touched.nombres && formik.errors.nombres ? 'is-invalid' : ''}`}
              value={formik.values.nombres}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Nombres"
              maxLength={50}
            />
            {formik.touched.nombres && formik.errors.nombres ? (
              <div className="invalid-feedback">{formik.errors.nombres as any}</div>
            ) : null}
          </div>
          <div className="col-md-6">
            <label className="form-label">Apellidos</label>
            <input
              type="text"
              name="apellidos"
              className={`form-control ${formik.touched.apellidos && formik.errors.apellidos ? 'is-invalid' : ''}`}
              value={formik.values.apellidos}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Apellidos"
              maxLength={50}
            />
            {formik.touched.apellidos && formik.errors.apellidos ? (
              <div className="invalid-feedback">{formik.errors.apellidos as any}</div>
            ) : null}
          </div>
        </div>
        <div className="row mb-3">
          <div className="col-md-4">
            <label className="form-label">RUT (sin puntos ni dígito verificador)</label>
            <input
              type="text"
              name="rut"
              className={`form-control ${formik.touched.rut && formik.errors.rut ? 'is-invalid' : ''}`}
              value={formik.values.rut}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="RUT"
              maxLength={20}
            />
            {formik.touched.rut && formik.errors.rut ? (
              <div className="invalid-feedback">{formik.errors.rut as any}</div>
            ) : null}
          </div>
          <div className="col-md-2">
            <label className="form-label">Dígito Verificador</label>
            <input
              type="text"
              name="dv"
              className={`form-control ${formik.touched.dv && formik.errors.dv ? 'is-invalid' : ''}`}
              value={formik.values.dv}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="DV"
              maxLength={1}
            />
            {formik.touched.dv && formik.errors.dv ? (
              <div className="invalid-feedback">{formik.errors.dv as any}</div>
            ) : null}
          </div>
          <div className="col-md-6">
            <label className="form-label">Fecha de Nacimiento</label>
            <input
              type="date"
              name="fechaNacimiento"
              className={`form-control ${formik.touched.fechaNacimiento && formik.errors.fechaNacimiento ? 'is-invalid' : ''}`}
              value={formik.values.fechaNacimiento}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.touched.fechaNacimiento && formik.errors.fechaNacimiento ? (
              <div className="invalid-feedback">{formik.errors.fechaNacimiento as any}</div>
            ) : null}
          </div>
        </div>
        <div className="row mb-3">
          <div className="col-md-6">
            <label className="form-label">Correo Electrónico</label>
            <input
              type="email"
              name="correoElectronico"
              className={`form-control ${formik.touched.correoElectronico && formik.errors.correoElectronico ? 'is-invalid' : ''}`}
              value={formik.values.correoElectronico}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Correo Electrónico"
              maxLength={100}
            />
            {formik.touched.correoElectronico && formik.errors.correoElectronico ? (
              <div className="invalid-feedback">{formik.errors.correoElectronico as any}</div>
            ) : null}
          </div>
          <div className="col-md-6">
            <label className="form-label">Contraseña</label>
            <input
              type="password"
              name="contrasena"
              className={`form-control ${formik.touched.contrasena && formik.errors.contrasena ? 'is-invalid' : ''}`}
              value={formik.values.contrasena}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Contraseña"
              maxLength={20}
            />
            {formik.touched.contrasena && formik.errors.contrasena ? (
              <div className="invalid-feedback">{formik.errors.contrasena as any}</div>
            ) : null}
          </div>
        </div>
        <div className="d-flex justify-content-end">
          <button type="submit" className="btn btn-primary">Guardar</button>
          &nbsp;&nbsp;
          <button type="button" className="btn btn-secondary" onClick={onCancel}>Cancelar</button>
        </div>
      </form>

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Confirmación</Modal.Title>
        </Modal.Header>
        <Modal.Body>¿Estás seguro de que deseas guardar los cambios?</Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancelar
          </Button>
          <Button variant="primary" onClick={handleConfirmSave}>
            Guardar
          </Button>
        </Modal.Footer>
      </Modal>

      <ResultModal
        show={showErrorModal}
        onHide={() => {
          if (errorMessage === 'Usuario Actualizado OK' || errorMessage === 'Usuario Creado OK') {
            onSave();
          }
          setShowErrorModal(false);
        }}
        message={errorMessage}
        title={titleModal}
      />
    </>
  );
};

export default UserForm;