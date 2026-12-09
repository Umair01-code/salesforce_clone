export function notFound(req, res) {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
    data: null,
  });
}

export function errorHandler(err, _req, res, _next) {
  if (err?.name === 'ValidationError') {
    const errors = {};
    for (const [field, detail] of Object.entries(err.errors || {})) {
      errors[field] = detail.message;
    }
    return res.status(400).json({
      success: false,
      message: Object.values(errors)[0] || 'Validation failed.',
      data: { errors },
    });
  }

  if (err?.code === 11000) {
    const field = Object.keys(err.keyPattern || {})[0] || 'email';
    const message =
      field === 'email'
        ? 'An account with this email already exists.'
        : `A record with that ${field} already exists.`;
    return res.status(409).json({
      success: false,
      message,
      data: { errors: { [field]: message } },
    });
  }

  if (err?.name === 'CastError') {
    return res.status(400).json({
      success: false,
      message: `Invalid identifier for ${err.path}.`,
      data: null,
    });
  }

  const statusCode = err?.statusCode || 500;
  return res.status(statusCode).json({
    success: false,
    message: err?.message || 'Internal server error.',
    data:
      process.env.NODE_ENV === 'development' && statusCode === 500
        ? { stack: err?.stack }
        : null,
  });
}
