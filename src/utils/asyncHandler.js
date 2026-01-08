const asyncHandler = (promisefnc) => {
  return (req, res, next) => {
    Promise.resolve(promisefnc(req, res, next)).catch((err) => next(err));
  };
};

export { asyncHandler };
