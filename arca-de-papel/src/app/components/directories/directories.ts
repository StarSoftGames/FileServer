import { Component, input } from '@angular/core';
import { DirectoryButton } from '../directory-button/directory-button';

@Component({
  imports: [DirectoryButton],
  selector: 'app-directories',
  styleUrl: './directories.css',
  templateUrl: './directories.html',
})
export class Directories {
  directories = input<string[]>([]);
}
