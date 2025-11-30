import { Component, inject, Injectable } from '@angular/core';
import { Parent } from '../parent/parent';

@Component({
  selector: 'app-child',
  imports: [],
  templateUrl: './child.html',
  styleUrl: './child.css',
})
@Injectable({ providedIn: 'root' })
export class Child {

}
