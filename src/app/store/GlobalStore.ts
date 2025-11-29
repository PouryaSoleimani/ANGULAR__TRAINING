//^ GLOBAL STORE ------------------------------------------------------------------------------------

import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class GlobalStore {
  isUserLoggedIn = signal(true);
  toggleUserLogIn(status: boolean) {
    this.isUserLoggedIn.set(status);
  }

  public fullname = signal('POURYA SOLEIMANI');
  setFullName(newname: string) {
    this.fullname.set(newname);
  }

  public ShoppingCart = signal<any[]>([]);
  addToShoppingCart(item: any) {
    this.ShoppingCart.set([...this.ShoppingCart(), item]);
  }

  public numbersArray = signal<number[]>([]);
  addNumber(num: number) {
    this.numbersArray.set([...this.numbersArray(), num]);
  }
}
