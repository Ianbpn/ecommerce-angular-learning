import { Component, Input, OnInit, Output, EventEmitter, OnDestroy } from '@angular/core';
import { Book } from 'src/app/Types/Book';
import { CartService } from 'src/app/cart/cart.service';


@Component({
  selector: 'app-book',
  templateUrl: './book.component.html',
  styleUrls: ['./book.component.css']
})
export class BookComponent implements OnInit {

  @Input() book:Book ={} as Book;

  constructor(private cartService:CartService) { }

  ngOnInit(): void {
  }

  // Se le pregunta al servicio, que no se pierde al cambiar de página
  get isInCart(){
    return this.cartService.has(this.book);
  }

  addToCart(){
    this.cartService.add(this.book);
  }
  removeFromCart(){
    this.cartService.remove(this.book);
  }
}
