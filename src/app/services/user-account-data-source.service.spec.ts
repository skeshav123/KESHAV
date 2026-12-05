import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { UserAccountDataSourceService } from './user-account-data-source.service';

describe('UserAccountDataSourceService', () => {
  let service: UserAccountDataSourceService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(UserAccountDataSourceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
