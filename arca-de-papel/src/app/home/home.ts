import { Component } from '@angular/core';
import { Book } from '../components/book/book';
import { Sections } from '../components/sections/sections';
import { FileBrowser } from '../file-browser/file-browser';

@Component({
  imports: [Sections, FileBrowser, Book],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {}
