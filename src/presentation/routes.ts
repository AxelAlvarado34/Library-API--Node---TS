import { Response, Router } from "express";

export class AppRoutes {

    static get routes(): Router {

        const router = Router();

        router.use('/api/auth', (res: Response) => {
            res.json('App Router Auth');
        })

        return router;
    }
}