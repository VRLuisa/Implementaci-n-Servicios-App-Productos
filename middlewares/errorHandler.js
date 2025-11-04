// para ver los errores como log
function logErrors(err, req, res, next) {
  console.error(err);
  next(err); // pasar el error al handler
}

// handler de error general
function errorHandler(err, req, res, next) {
  res.status(500).json({
    message: err.message,
    stack: err.stack, // muestra dónde falló
  });
}

// exportar ambos middlewares
module.exports = { logErrors, errorHandler };
