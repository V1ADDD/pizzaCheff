import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  OnInit,
  PLATFORM_ID,
  signal,
} from '@angular/core';
import { Pizza } from '../../shared/models/pizza.model';
import { isPlatformBrowser, NgOptimizedImage } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home-component',
  imports: [NgOptimizedImage, ReactiveFormsModule, CommonModule],
  templateUrl: './home-component.html',
  styleUrl: './home-component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent implements OnInit {
  public readonly pizzasSig = signal<Pizza[]>([]);
  public readonly isBurgerMenuActiveSig = signal<boolean>(false);
  public readonly selectedImageSig = signal<string | null>(null);

  private elementRef = inject(ElementRef);

  public nameControl = new FormControl('', [Validators.required, Validators.minLength(2)]);

  public addressControl = new FormControl('', [Validators.required, Validators.minLength(5)]);

  public phoneControl = new FormControl('', [
    Validators.required,
    Validators.pattern(/^\+?[0-9]{10,15}$/),
  ]);

  public orderForm = new FormGroup({
    name: this.nameControl,
    address: this.addressControl,
    phone: this.phoneControl,
  });

  private isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  public ngOnInit(): void {
    this.pizzasSig.set([
      {
        name: 'Мясная Делюкс',
        contents: [
          'Пепперони',
          'лук',
          'бекон',
          'томатная паста',
          'колбаски',
          'перец',
          'грибы',
          'соус чили',
          'ананасы',
        ],
        imagePath: '/assets/images/pizza_1.png',
      },
      {
        name: 'Морская Премиум',
        contents: ['Перец', 'сыр', 'креветки', 'кальмары', 'мидии', 'лосось'],
        imagePath: '/assets/images/pizza_2.png',
      },
      {
        name: 'Бекон и Сосиски',
        contents: ['Бекон', 'сыр', 'сосиски', 'ананас', 'томатная паста'],
        imagePath: '/assets/images/pizza_3.png',
      },
      {
        name: 'Куриная Делюкс',
        contents: ['Курица', 'ананас', 'сыр Пепперони', 'соус для пиццы', 'томатная паста'],
        imagePath: '/assets/images/pizza_4.png',
      },
      {
        name: 'Барбекю Премиум',
        contents: ['Свинина BBQ', 'соус Барбкею', 'сыр', 'курица', 'соус для пиццы', 'соус чили'],
        imagePath: '/assets/images/pizza_5.png',
      },
      {
        name: 'Пепперони Дабл',
        contents: ['Пепперони', 'сыр', 'колбаса 2 видов: обжаренная и вареная'],
        imagePath: '/assets/images/pizza_6.png',
      },
      {
        name: 'Куриное трио',
        contents: [
          'Жареная курица',
          'Тушеная курица',
          'Куриные наггетсы',
          'перец',
          'сыр',
          'грибы',
          'соус для пиццы',
        ],
        imagePath: '/assets/images/pizza_7.png',
      },
      {
        name: 'Сырная',
        contents: ['Сыр Джюгас', 'Сыр с плесенью', 'Сыр Моцарелла', 'Сыр секретный'],
        imagePath: '/assets/images/pizza_8.png',
      },
    ]);

    if (this.isBrowser) {
      this.setupGlobalClickListener();
    }
  }

  public submitOrder(): void {
    if (this.orderForm.valid) {
      const formData = this.orderForm.value;

      alert(`Уважаемый ${formData.name} ваш заказ принят, ожидайте звонка оператора!`);
      // this.http.post('ваш урл', formData)
      //   .subscribe({
      //   });
      this.orderForm.reset();
    } else {
      this.orderForm.markAllAsTouched();
    }
  }

  public openImageLightbox(imagePath: string): void {
    this.selectedImageSig.set(imagePath);
  }

  public closeImageLightbox(): void {
    this.selectedImageSig.set(null);
  }

  public toggleBurgerMenu(event: MouseEvent | KeyboardEvent): void {
    const target = event.target as HTMLElement;
    if (
      target.classList.contains('burger-icon') ||
      target.parentElement?.classList.contains('burger-icon')
    ) {
      this.isBurgerMenuActiveSig.update((value) => !value);
    }
  }

  public closeBurgerMenu(): void {
    this.isBurgerMenuActiveSig.set(false);
  }

  private setupGlobalClickListener(): void {
    document.addEventListener('click', (event: MouseEvent) => {
      if (this.isBurgerMenuActiveSig()) {
        const burgerMenu = this.elementRef.nativeElement.querySelector('.burger-menu');
        const target = event.target as HTMLElement;

        if (burgerMenu && !burgerMenu.contains(target)) {
          this.closeBurgerMenu();
        }
      }
    });
  }

  public restrictDots(event: KeyboardEvent): void {
    if (event.key === '.') {
      event.preventDefault();
    }
  }
}
