import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { importProvidersFrom } from '@angular/core';
import { HttpClientModule, provideHttpClient } from '@angular/common/http';
import 'zone.js'; // <-- Add this at the very top of main.ts


 bootstrapApplication(App, {
  providers: [
    importProvidersFrom(HttpClientModule),  // <-- Important
    provideHttpClient()                     // <-- Optional for fine-grained DI
  ]
}).catch(err => console.error(err));
