import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { VideoProjectRecordsService } from './video-project-records.service';

describe('VideoProjectRecordsService', () => {
  let service: VideoProjectRecordsService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(VideoProjectRecordsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
