
import ApiError from "../utils/apiError.js";

export const verifyAdmin = (req, res, next) => {
    if (!["admin", "owner"].includes(req.user.role)) {
        throw new ApiError(403, "Access denied");
    }

    next();
};

export const verifyOwner = (req, res, next) => {
    if (req.user.role !== "owner") {
        throw new ApiError(403, "Owner access required");
    }

    next();
};

// Owners always pass. Admins pass only when the owner enabled this area for them.
export const requirePermission = (resource) => (req, res, next) => {
    if (req.user.role === "owner") {
        return next();
    }

    if (req.user.role !== "admin" || req.user.permissions?.[resource] !== true) {
        throw new ApiError(403, `You do not have access to manage ${resource}.`);
    }

    next();
};
