import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Directory } from '../model/directory.type';

@Service()
export class DirectoryService {
  http = inject(HttpClient);

  getDirectoryFromApi() {
    const url = 'http://localhost:2002/?section=BD';
    return this.http.get<Directory>(url);
  }
}
