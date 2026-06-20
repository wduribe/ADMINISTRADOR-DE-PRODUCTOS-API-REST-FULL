import { envsAdapter } from './config/envs.adapter';
import { postgresConnect } from './db/postgres/postgres.init';
import { AppRoutes } from './presentation/routes/AppRoutes';
import { Server } from './presentation/server';

(() => {
    main();
})();

async function main() {

    await postgresConnect(envsAdapter.POSTGRES_URL);

    const server = new Server({ port: envsAdapter.PORT });
    server.setRoutes(AppRoutes.routes);
    server.start();

}
