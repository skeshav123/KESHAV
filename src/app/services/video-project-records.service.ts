import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { VideoProjectsType } from '../models/video-project-records/video-projects-type';
import { VideoProjectRecords } from '../static-data/video-project-records';

@Injectable({
  providedIn: 'root'
})
export class VideoProjectRecordsService {
  public getVideoProjects(): Observable<VideoProjectsType[]> {
    return of(VideoProjectRecords['VideoProjectsType']);
  }
}
