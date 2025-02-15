import React from 'react';
import { Modal, Button } from 'react-bootstrap';

interface ErrorModalProps {
  show: boolean;
  onHide: () => void;
  message: string;
  title: string;
}

const ResultModal: React.FC<ErrorModalProps> = ({ show, onHide, message, title }) => {
  return (
    <Modal show={show} onHide={onHide}>
      <Modal.Header closeButton>
        <Modal.Title>{title}</Modal.Title>
      </Modal.Header>
      <Modal.Body>{message}</Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>
          Cerrar
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default ResultModal;