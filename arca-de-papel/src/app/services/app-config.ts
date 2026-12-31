import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { firstValueFrom } from 'rxjs';

export interface AppConfig {
  dirApiUrl: string;
  fileApiUrl: string;
  section: string;
  path: string;
  page: number;
}

@Service()
export class AppConfig {
  http = inject(HttpClient);
  private config!: AppConfig;

  async loadConfig(): Promise<void> {
    this.config = await firstValueFrom(this.http.get<AppConfig>('/config.json'));
  }

  get(): AppConfig {
    return this.config;
  }
}
