import { Component, inject, Injectable, OnInit } from '@angular/core';
import { Child } from '../child/child';

@Component({
  selector: 'app-parent',
  imports: [Child],
  templateUrl: './parent.html',
  styleUrl: './parent.css',
})
@Injectable({ providedIn: 'root' })
export class Parent implements OnInit {
  boolean = inject(Child).isValidated;
  logger = inject(Child).childLogger;

  validator() {
    if (this.boolean() == false) {
      console.info('CONDITON IS TRUE');
    } else {
      console.info('CONDITION IS FALSE');
    }
  }

  ngOnInit() {
    this.validator();
  }
}
