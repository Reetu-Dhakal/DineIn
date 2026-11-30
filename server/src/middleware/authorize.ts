import { RequestHandler } from "express";

type StaffRole = "waiter" | "kitchen";

export const authorize = (...allowedRoles: StaffRole[]): RequestHandler => {
  return (req, res, next) => {
    if (!req.staff) {
      res.status(401).json({
        success: false,
        message: "Authentication required.",
      });
      return;
    }

    if (!allowedRoles.includes(req.staff.role)) {
      res.status(403).json({
        success: false,
        message: "You do not have permission to access this resource.",
      });
      return;
    }

    next();
  };
};