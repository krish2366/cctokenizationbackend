export const adminOrAuditor = (req, res, next) => {
  if (req.user && (req.user.role === "admin" || req.user.role === "auditor")) {
    next();
  } else {
    res
      .status(403)
      .json({ message: "Forbidden: Requires auditor or admin role" });
  }
};

// ✅ Optional: only admins
export const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    res.status(403).json({ message: "Forbidden: Admin access only" });
  }
};
