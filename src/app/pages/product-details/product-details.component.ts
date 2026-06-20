import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-product-details',
  templateUrl: './product-details.component.html',
  styleUrls: ['./product-details.component.scss']
})
export class ProductDetailsComponent {
  quantity = 1;

  constructor(private router: Router) {}

  product = {
    name: 'Royal Gold Necklace',
    category: 'Necklace',
    price: 34999,
    oldPrice: 42999,
    discount: 25,
    description:
      'Beautiful royal gold necklace for wedding, party and special occasions. Premium look with luxury finishing.',
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80'
    ]
  };

  selectedImage = this.product.images[0];

  relatedProducts = [
    {
      name: 'Gold Ring',
      price: 12999,
      image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80'
    },
    {
      name: 'Diamond Earrings',
      price: 8999,
      image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80'
    },
    {
      name: 'Gold Bangles',
      price: 22999,
      image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=80'
    },
    {
      name: 'Silver Kada',
      price: 6999,
      image: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=800&q=80'
    }
  ];

  changeImage(img: string) {
    this.selectedImage = img;
  }

  increaseQty() {
    this.quantity++;
  }

  decreaseQty() {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  addToCart() {
    this.router.navigate(['/cart']);
  }

  buyNow() {
    this.router.navigate(['/checkout']);
  }
}