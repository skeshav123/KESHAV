import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { GenerationJobService } from './generation-job.service';

describe('GenerationJobService', () => {
  let service: GenerationJobService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(GenerationJobService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
