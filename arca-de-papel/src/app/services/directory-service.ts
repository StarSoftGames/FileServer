import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Directory } from '../model/directory.type';
import { PathService } from './path-service';
import { AppConfig } from './app-config';

@Service()
export class DirectoryService {
  private readonly config = inject(AppConfig);
  private readonly host = this.config.get().dirApiUrl;
  private readonly section = this.config.get().section;
  http = inject(HttpClient);
  pathService = inject(PathService);

  getDirectoryFromApi() {
    const path = this.pathService.getPath();
    const url = `${this.host}?section=${this.section}&path=${path}`;
    return this.http.get<Directory>(url);
  }
}
