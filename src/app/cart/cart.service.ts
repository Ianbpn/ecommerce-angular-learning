import { Injectable } from '@angular/core';
import { Book } from '../Types/Book';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  cart: Array<Book> = [];

  constructor() { }

  add(book:Book){
    this.cart.push(book);
  }

  get(){
    return this.cart;
  }
  has(book:Book){
    return this.cart.includes(book);
  }
  remove(book:Book){
    this.cart = this.cart.filter(b=> b != book)
  }
}
