
const logger = (req, res, next) => {
  console.log("🔥 Middleware hit:", req.method, req.url);
  next();
};

module.exports = logger;