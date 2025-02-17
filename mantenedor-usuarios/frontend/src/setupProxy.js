/*
const { createProxyMiddleware } = require('http-proxy-middleware');
const { API_ROUTE } = require('./src/configs/constants');  // Importa la constante de la ruta

module.exports = function(app) {
    app.use(
        API_ROUTE,  // Usa la constante aquí
        createProxyMiddleware({
            target: 'http://localhost:8080',
            changeOrigin: true,
        })
    );
};
 */


const { createProxyMiddleware } = require('http-proxy-middleware');
//const { API_ROUTE } = require('/src/configs/constants');  // Importa la constante de la ruta

module.exports = function(app) {
    app.use(
        '/backend-server',
        createProxyMiddleware({
            target: 'http://localhost:8080',
            changeOrigin: true,
        })
    );
};