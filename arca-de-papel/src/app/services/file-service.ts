import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { File } from '../model/file.type';
import { PathService } from './path-service';
import { AppConfig } from './app-config';

@Service()
export class FileService {
  private readonly config = inject(AppConfig);
  private readonly host = this.config.get().fileApiUrl;
  private readonly section = this.config.get().section;
  http = inject(HttpClient);
  pathService = inject(PathService);

  getFileFromApi(file: string, page: number = 1) {
    const path = `${this.pathService.getPath()}/${file}`;
    const url = `${this.host}?section=${this.section}&path=${path}&page=${page}`;
    return this.http.get<File>(url);
  }
}
