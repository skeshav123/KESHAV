import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { ProvidersTypeProviderIntegration } from '../models/provider-integration/providers-type-provider-integration';
import { ProviderIntegration } from '../static-data/provider-integration';

@Injectable({
  providedIn: 'root'
})
export class ProviderIntegrationService {
  public getProviders(): Observable<ProvidersTypeProviderIntegration[]> {
    return of(ProviderIntegration['ProvidersTypeProviderIntegration']);
  }
}
