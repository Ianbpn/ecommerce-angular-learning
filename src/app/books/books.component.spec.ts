import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BooksComponent } from './books.component';
import { BooksService } from './books.service';
import { BookComponent } from './book/book.component';


describe('BooksComponent', () => {
  let component: BooksComponent;
  let fixture: ComponentFixture<BooksComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BooksComponent, BookComponent ],
      providers: [ BooksService ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BooksComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should remember the books in the cart after leaving the catalog', () => {
    const addButton = () => fixture.nativeElement.querySelector('app-book button');
    addButton().click();

    // Se vuelve a crear el catálogo, como al volver desde el carrito
    fixture.destroy();
    fixture = TestBed.createComponent(BooksComponent);
    fixture.detectChanges();

    expect(addButton().textContent).toContain('Remove from Cart');
  });
});
