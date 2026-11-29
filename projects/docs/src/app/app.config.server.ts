import { ApplicationConfig, mergeApplicationConfig } from '@angular/core';
import { provideServerRendering, withRoutes } from '@angular/ssr';
import { provideReactInteropServer } from 'ngx-react-interop/server';
import { appConfig } from './app.config';
import { serverRoutes } from './app.routes.server';

// Every page is prerendered with its React (MUI) markup: the docs are an SSR test of the wrappers
// they show (ADR 0006).
const serverConfig: ApplicationConfig = {
  providers: [provideServerRendering(withRoutes(serverRoutes)), provideReactInteropServer()],
};

export const config = mergeApplicationConfig(appConfig, serverConfig);
