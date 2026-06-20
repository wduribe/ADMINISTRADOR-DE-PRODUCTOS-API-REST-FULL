import { get } from 'env-var';
process.loadEnvFile();

export const envsAdapter = {
    PORT: get('PORT').required().asPortNumber(),
    POSTGRES_URL: get('POSTGRES_URL').required().asString(),
    FRONTEND_URL_DEV: get('FRONTEND_URL_DEV').required().asString(),
}