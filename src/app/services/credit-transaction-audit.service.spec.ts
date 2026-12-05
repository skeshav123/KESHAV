import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { CreditTransactionAuditService } from './credit-transaction-audit.service';

describe('CreditTransactionAuditService', () => {
  let service: CreditTransactionAuditService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(CreditTransactionAuditService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
