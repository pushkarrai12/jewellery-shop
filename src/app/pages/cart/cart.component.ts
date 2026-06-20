import { Component } from '@angular/core';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss']
})
export class CartComponent {
  couponCode = '';
  discount = 0;

  cartItems = [
    {
      name: 'Royal Gold Necklace',
      category: 'Necklace',
      price: 34999,
      qty: 1,
      image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80'
    },
    {
      name: 'Diamond Ring',
      category: 'Rings',
      price: 18999,
      qty: 1,
      image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=800&q=80'
    },
    {
      name: 'Gold Bangles',
      category: 'Bangles',
      price: 22999,
      qty: 1,
      image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=80'
    }
  ];

  subtotal() {
    return this.cartItems.reduce((sum, item) => {
      return sum + item.price * item.qty;
    }, 0);
  }

  total() {
    return this.subtotal() - this.discount;
  }

  increaseQty(item: any) {
    item.qty++;
  }

  decreaseQty(item: any) {
    if (item.qty > 1) {
      item.qty--;
    }
  }

  removeItem(item: any) {
    this.cartItems = this.cartItems.filter(product => product !== item);
  }

  applyCoupon() {
    if (this.couponCode.toUpperCase() === 'GOLD10') {
      this.discount = 1000;
      alert('Coupon Applied: ₹1000 OFF');
    } else {
      this.discount = 0;
      alert('Invalid Coupon');
    }
  }
}
