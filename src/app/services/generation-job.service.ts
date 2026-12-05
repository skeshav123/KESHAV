import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { GenerationJobsType } from '../models/generation-job/generation-jobs-type';
import { GenerationJob } from '../static-data/generation-job';

@Injectable({
  providedIn: 'root'
})
export class GenerationJobService {
  public getGenerationJobs(): Observable<GenerationJobsType[]> {
    return of(GenerationJob['GenerationJobsType']);
  }
}
