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

const DocumentationPage: React.FC = () => {
    return (
        <div style={{ width: "100%", height: "100vh" }}>
            <iframe
                // Usa la constante API_ROUTE en lugar de la ruta fija
                src={`http://localhost:8080/swagger-ui/index.html#/`}
                style={{ width: "100%", height: "100%", border: "none" }}
                title="Swagger Documentation"
            />
        </div>
    );
};

export default DocumentationPage;