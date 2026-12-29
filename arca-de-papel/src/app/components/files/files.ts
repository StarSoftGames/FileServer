import { Component, input } from '@angular/core';
import { File } from '../../model/file.type';

@Component({
  imports: [],
  selector: 'app-files',
  styleUrl: './files.css',
  templateUrl: './files.html',
})
export class Files {
  files = input<File[]>([]);
}
