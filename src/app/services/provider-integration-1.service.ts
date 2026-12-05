import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { ProvidersType } from '../models/provider-integration-1/providers-type';
import { ProviderIntegration1 } from '../static-data/provider-integration-1';

@Injectable({
  providedIn: 'root'
})
export class ProviderIntegration1Service {
  public getProviders(): Observable<ProvidersType[]> {
    return of(ProviderIntegration1['ProvidersType']);
  }
}
