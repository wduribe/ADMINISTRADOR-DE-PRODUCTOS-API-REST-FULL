import { CorsOptions } from "cors";
import { envsAdapter } from "./envs.adapter";

const { FRONTEND_URL_DEV } = envsAdapter;
// console.log('URL FORNTEND', FRONTEND_URL_DEV)
const allowedOrigins = [FRONTEND_URL_DEV]

export const corsOptions: CorsOptions = {
    origin: function (origin, callback) {
        if (allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error('Error, Cors not allowed'), false)
        }
    }
}