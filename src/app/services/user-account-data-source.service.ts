import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { UsersType } from '../models/user-account-data-source/users-type';
import { UserAccountDataSource } from '../static-data/user-account-data-source';

@Injectable({
  providedIn: 'root'
})
export class UserAccountDataSourceService {
  public getUsers(): Observable<UsersType[]> {
    return of(UserAccountDataSource['UsersType']);
  }
}
