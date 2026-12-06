import type { Request, Response } from "express";
import { fromNodeHeaders } from "better-auth/node";
import { auth } from "../utils/auth.ts";

export const session = async (req: Request, res: Response) => {
  try {
    console.log("SESSION ENDPOINT EJECUTADO");

    const result = await auth.api.getSession({
      headers: fromNodeHeaders(req.headers),
    });

    if (!result) {
      return res.status(401).json({
        authenticated: false,
        user: null,
      });
    }

    return res.status(200).json({
      authenticated: true,
      user: result.user,
      session: result.session,
    });
  } catch (error) {
    console.error("ERROR SESSION:", error);

    return res.status(500).json({
      authenticated: false,
      user: null,
    });
  }
};
