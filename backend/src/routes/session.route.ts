import { Router } from "express";
import { fromNodeHeaders } from "better-auth/node";
import { auth } from "../utils/auth.ts";

const router = Router();

router.get("/", async (req, res) => {
  try {
    console.log("cONULTANDO SESION")
    const session = await auth.api.getSession({
      headers: fromNodeHeaders(req.headers),
    });

    if (!session) {
      return res.status(401).json({
        authenticated: false,
        user: null,
      });
    }

    return res.json({
      authenticated: true,
      user: session.user,
      session: session.session,
    });
  } catch (error) {
    console.error("Error validando sesión:", error);

    return res.status(401).json({
      authenticated: false,
      user: null,
    });
  }
});

export default router;
