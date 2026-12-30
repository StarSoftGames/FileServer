import { Component, input } from '@angular/core';
import { File } from '../../model/file.type';
import { FileButton } from '../file-button/file-button';

@Component({
  imports: [FileButton],
  selector: 'app-files',
  styleUrl: './files.css',
  templateUrl: './files.html',
})
export class Files {
  files = input<string[]>([]);
}
