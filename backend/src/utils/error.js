module.exports = (statusCode, mensaje) => Object.assign(new Error(mensaje), { statusCode });
