import express, { Handler } from 'express';
import compression from 'compression';
import helmet from 'helmet';
import { buildCspHeader } from '@navikt/nav-dekoratoren-moduler/ssr';

import routes from '@/routes';
import { decoratorEnvProps } from '@/dekorator/decorator-env';

const server = express();

const eksternCspMiddleware = (): Handler => {
    let csp: string;

    return async (_, res, next) => {
        if (!csp) {
            const decoratorEnv = process.env.MILJO === 'prod-gcp' ? 'prod' : 'dev';
            const reopsEventProxy =
                decoratorEnv === 'prod'
                    ? 'https://reops-event-proxy.nav.no'
                    : 'https://reops-event-proxy.ekstern.dev.nav.no';

            csp = await buildCspHeader(
                {
                    'script-src': ["'self'", 'https://cdn.nav.no'],
                    'connect-src': ["'self'", reopsEventProxy],
                },
                decoratorEnvProps()
            );
        }
        res.setHeader('Content-Security-Policy', csp);
        next();
    };
};

function start() {
    try {
        server.use(compression());
        server.disable('x-powered-by');
        server.use(helmet({ contentSecurityPolicy: false }));
        server.use(eksternCspMiddleware());

        server.use('/', routes());

        const port = 3000;
        server.listen(port, () => console.info(`Listening on port ${port}`));
    } catch (error) {
        console.error('Error during start-up', error);
    }
}

start();
