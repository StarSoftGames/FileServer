import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { File } from '../model/file.type';

@Service()
export class FileService {
  http = inject(HttpClient);

  getFileFromApi(path: string) {
    const url = `http://localhost:2003/?section=BD&path=${path}`;
    return this.http.get<File>(url);
  }
}
