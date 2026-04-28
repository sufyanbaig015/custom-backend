export const middleware = (req, res, next) => {
  console.log("Request Middleware");
  next();
};
