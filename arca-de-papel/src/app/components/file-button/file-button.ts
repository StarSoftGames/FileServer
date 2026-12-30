import { Component, inject, input, signal } from '@angular/core';
import { FileService } from '../../services/file-service';
import { catchError, EMPTY } from 'rxjs';

@Component({
  imports: [],
  selector: 'app-file-button',
  styleUrl: './file-button.css',
  templateUrl: './file-button.html',
})
export class FileButton {
  fileService = inject(FileService);
  fileName = input('File name');
  image = signal('Cover100.png');

  ngOnInit(): void {
    this.fileService
      .getFileFromApi(this.fileName())
      .pipe(catchError(() => EMPTY))
      .subscribe((file) => {
        this.image.set('data:image/jpg;base64,' + file.base64);
      });
  }
}
