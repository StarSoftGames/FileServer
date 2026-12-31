import { Component, EventEmitter, inject, input, OnInit, Output, signal } from '@angular/core';
import { FileService } from '../../services/file-service';
import { catchError, EMPTY } from 'rxjs';
import { PathService } from '../../services/path-service';

@Component({
  imports: [],
  selector: 'app-directory-button',
  styleUrl: './directory-button.css',
  templateUrl: './directory-button.html',
})
export class DirectoryButton implements OnInit {
  pathService = inject(PathService);
  fileService = inject(FileService);
  dirName = input('Directory name');
  image = signal('Window100.png');
  @Output() myEvent = new EventEmitter<string>();

  ngOnInit(): void {
    this.fileService
      .getFileFromApi(`${this.dirName()}/_poster.ico`)
      .pipe(catchError(() => EMPTY))
      .subscribe((file) => {
        this.image.set('data:image/jpg;base64,' + file.base64);
      });
  }

  changeDirectory() {
    this.pathService.addDirectory(this.dirName());
    this.myEvent.emit();
  }
}
