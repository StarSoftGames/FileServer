import { Component, EventEmitter, inject, input, Output } from '@angular/core';
import { DirectoryButton } from '../directory-button/directory-button';
import { PathService } from '../../services/path-service';

@Component({
  imports: [DirectoryButton],
  selector: 'app-directories',
  styleUrl: './directories.css',
  templateUrl: './directories.html',
})
export class Directories {
  pathService = inject(PathService);
  directories = input<string[]>([]);

  @Output() myEvent = new EventEmitter<string>();

  enterDirectory(dir: string) {
    this.myEvent.emit(dir);
  }

  back() {
    this.pathService.removeDirectory();
    this.myEvent.emit();
  }
}
