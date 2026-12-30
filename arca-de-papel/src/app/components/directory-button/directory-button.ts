import { Component, inject, input, OnInit, signal } from '@angular/core';
import { FileService } from '../../services/file-service';
import { catchError, EMPTY } from 'rxjs';

@Component({
  imports: [],
  selector: 'app-directory-button',
  styleUrl: './directory-button.css',
  templateUrl: './directory-button.html',
})
export class DirectoryButton implements OnInit {
  fileService = inject(FileService);
  dirName = input('Directory name');
  image = signal('Window100.png');

  ngOnInit(): void {
    this.fileService
      .getFileFromApi(this.dirName() + '/_poster.ico')
      .pipe(catchError(() => EMPTY))
      .subscribe((file) => {
        this.image.set('data:image/jpg;base64,' + file.base64);
      });
  }
}
