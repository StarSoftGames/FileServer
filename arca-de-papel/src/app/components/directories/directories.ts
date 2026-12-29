import { Component, input } from '@angular/core';
import { Directory } from '../../model/directory.type';

@Component({
  imports: [],
  selector: 'app-directories',
  styleUrl: './directories.css',
  templateUrl: './directories.html',
})
export class Directories {
  directories = input<string[]>([]);
}
