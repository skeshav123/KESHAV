import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ProviderIntegration1Service } from './provider-integration-1.service';

describe('ProviderIntegration1Service', () => {
  let service: ProviderIntegration1Service;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(ProviderIntegration1Service);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
