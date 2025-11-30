import { Component, Injectable } from '@angular/core';

@Component({
  selector: 'app-child',
  imports: [],
  templateUrl: './child.html',
  styleUrl: './child.css',
})
export class Child {}

@Injectable({ providedIn: 'root' })
export class ChildStore {
  public childLogger() {
    console.info('CHILD LOGGER');
  }
}
