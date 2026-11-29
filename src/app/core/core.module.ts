import { NgModule, Optional, SkipSelf } from '@angular/core';
import { CommonModule } from '@angular/common';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { HTTP_INTERCEPTOR_PROVIDERS } from './interceptors';

/** Import once in AppModule. Registers HttpClient and the interceptor chain. */
@NgModule({
  imports: [CommonModule],
  providers: [provideHttpClient(withInterceptorsFromDi()), ...HTTP_INTERCEPTOR_PROVIDERS]
})
export class CoreModule {
  constructor(@Optional() @SkipSelf() parent: CoreModule) {
    if (parent) { throw new Error('CoreModule is already loaded. Import it only in AppModule.'); }
  }
}
