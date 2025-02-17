// import React from 'react';
//
// type Props = {};
//
// const DocumentationPage = (props: Props) => {
//   return (
//     <div>DocumentationPage</div>
//   );
// };
//
// export default DocumentationPage;



import React from "react";
import { API_ROUTE } from '../../configs/constants';  // Importa la constante de la ruta

const DatabasePage: React.FC = () => {
    return (
        <div style={{ width: "100%", height: "100vh" }}>

            <div>
               JDBC jdbc:h2:mem:testdb, User Name: sa, password: dejar en blanco
            </div>

            <iframe
                // Usa la constante API_ROUTE en lugar de la ruta fija
                src={`http://localhost:8080/h2-console`}
                style={{ width: "100%", height: "100%", border: "none" }}
                title="H2 Database"
            />
        </div>
    );
};

export default DatabasePage;