import express, { Router, type Express, type Request, type Response } from 'express';
import path from 'path';

interface Options {
    port: number,
    public_path?: string,
    routes: Router
}

export class Server {

    private app: Express = express();

    private readonly port: number;
    private readonly public_path: string;
    private readonly routes: Router;

    constructor(options: Options) {
        const { port, public_path = 'public', routes } = options;
        this.port = port;
        this.public_path = public_path;
        this.routes = routes;
    }

    public start = async () => {

        //* Middlewares
        this.app.use(express.json());
        this.app.use(express.urlencoded({ extended: true }));

        //* Routes
        this.app.use(this.routes);

        this.app.get('/', (req: Request, res: Response) => {
            const indexPath = path.join(__dirname + `../../../${this.public_path}/index.html`);
            res.sendFile(indexPath);
            return;
        })

        this.app.listen(this.port, () => {
            console.log('Server running in the port:', this.port);
        })
    }

}