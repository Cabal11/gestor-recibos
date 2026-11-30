import type { Request, Response, NextFunction } from "express";
import { fromNodeHeaders } from "better-auth/node";
import { auth } from "../utils/auth.ts";

export async function authMiddleware(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const session = await auth.api.getSession({
      headers: fromNodeHeaders(req.headers),
    });

    if (!session) {
      return res.status(401).json({
        message: "No estás autenticado",
      });
    }

    req.user = {
      id: session.user.id,
    };

    next();
  } catch {
    return res.status(401).json({
      message: "Sesión inválida",
    });
  }
}
