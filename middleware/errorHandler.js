const errorHandler = (err,req,res,next) => {
  console.error(err);

  res.status(err.statusCode || 500).json({
    succes: false,
    message: err.message
  });
};

module.exports = errorHandler; 