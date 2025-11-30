import { Component, Injectable, signal } from '@angular/core';

@Component({
  selector: 'app-child',
  imports: [],
  templateUrl: './child.html',
  styleUrl: './child.css',
})

@Injectable({ providedIn: 'root' })
export class Child {
  public log = signal((value: string) => {
    console.log(value);
  });
}
