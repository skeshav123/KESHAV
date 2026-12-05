import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ProviderIntegrationService } from './provider-integration.service';

describe('ProviderIntegrationService', () => {
  let service: ProviderIntegrationService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(ProviderIntegrationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
