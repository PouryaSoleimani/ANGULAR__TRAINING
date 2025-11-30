import { Component, inject, Injectable } from '@angular/core';
import { Child, ChildStore } from '../child/child';

@Component({
  selector: 'app-parent',
  imports: [Child],
  templateUrl: './parent.html',
  styleUrl: './parent.css',
})

@Injectable({ providedIn: 'root' })
export class Parent {
  logger = inject(ChildStore).childLogger;
}
