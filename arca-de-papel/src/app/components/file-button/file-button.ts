import { Component, inject, input, signal } from '@angular/core';
import { FileService } from '../../services/file-service';
import { catchError, EMPTY } from 'rxjs';
import { PathService } from '../../services/path-service';

@Component({
  imports: [],
  selector: 'app-file-button',
  styleUrl: './file-button.css',
  templateUrl: './file-button.html',
})
export class FileButton {
  pathService = inject(PathService);
  fileService = inject(FileService);
  fileName = input.required<string>();
  image = signal('Work.gif');
  borderLeft = signal('');
  borderRight = signal('');

  ngOnInit(): void {
    const ext = this.fileName().split('.').pop()?.toUpperCase() ?? '';
    if (ext === 'CBR' || ext === 'CBZ') {
      this.image.set('Cover100.png');
      this.borderLeft.set('Book100a.png');
      this.borderRight.set('Book100b.png');
    } else if (ext === 'JPG' || ext === 'JPEG' || ext === 'PNG' || ext === 'GIF') {
      this.image.set('Photo100.png');
      this.borderLeft.set('Photo100a.png');
      this.borderRight.set('Photo100b.png');
    }

    this.fileService
      .getFileFromApi('/' + this.fileName().replace(/\.[^/.]+$/, '.ico'))
      .pipe(catchError(() => EMPTY))
      .subscribe((file) => {
        this.image.set('data:image/jpg;base64,' + file.base64);
      });
  }

  selectFile() {
    this.pathService.setSelectedFile(this.fileName());
  }
}
