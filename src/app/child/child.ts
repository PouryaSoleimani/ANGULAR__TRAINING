import { Component, Injectable } from '@angular/core';

@Component({
  selector: 'app-child',
  imports: [],
  templateUrl: './child.html',
  styleUrl: './child.css',
})
@Injectable({ providedIn: 'root' })
export class Child {}
