// utils/sessionTimeout.js
module.exports = (req, res, next) => {
  if (req.session) {
    if (!req.session.lastActivity) {
      req.session.lastActivity = Date.now();
    } else if (Date.now() - req.session.lastActivity > 3 * 60 * 1000) {
      // Destroy and force login
      return req.session.destroy(() => res.redirect("/"));
    }
    req.session.lastActivity = Date.now();
  }
  next();
};
