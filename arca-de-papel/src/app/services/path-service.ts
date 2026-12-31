import { inject, Service } from '@angular/core';
import { AppConfig } from './app-config';

@Service()
export class PathService {
  private readonly config = inject(AppConfig);
  private readonly currentPath: string[] =
    this.config.get().path === '' ? [] : this.config.get().path.split('/');
  private selectedFile: string = '';

  public addDirectory(dir: string): void {
    this.currentPath.push(dir);
    this.selectedFile = '';
  }

  public removeDirectory(): void {
    this.currentPath.pop();
  }

  public positionedAtRoot(): boolean {
    return this.currentPath.length === 0;
  }

  public getPath(): string {
    return this.currentPath.join('/');
  }

  public setSelectedFile(file: string) {
    this.selectedFile = file;
  }

  public getSelectedFile(): string {
    return this.selectedFile;
  }

  public isFileSelected(): boolean {
    return this.selectedFile !== '';
  }
}
