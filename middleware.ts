export const middleware = (req:any, res:any, next:any) => {
  console.log("Request Middleware", req.method, req.url);
  next();
};
