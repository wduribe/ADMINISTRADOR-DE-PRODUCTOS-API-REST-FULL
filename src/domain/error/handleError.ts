import { Response, Request } from 'express';
import { HttpError } from './httpError';





export class HandleError {

    setError(err: unknown, res: Response) {

        if (err instanceof HttpError) {
            return res.status(err.status).json({ error: err.message });
        }

        return res.status(500).json({ error: 'Internal server error' });

    }

}