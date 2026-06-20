import { Component } from '@angular/core';
import { CartService } from '../../services/cart.service';
@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {
 
  currentSlide = 0;
  totalSlides = 3;

  constructor(private cartService: CartService) {}

  nextSlide() {
    this.currentSlide =
      (this.currentSlide + 1) % this.totalSlides;
  }

  prevSlide() {
    this.currentSlide =
      (this.currentSlide - 1 + this.totalSlides) % this.totalSlides;
  }

  products = [

    {
      name: 'Gold Ring',
      price: '₹12,999',
      image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=1200&auto=format&fit=crop'
    },

    {
      name: 'Diamond Necklace',
      price: '₹48,999',
      image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1200&auto=format&fit=crop'
    },

    {
      name: 'Silver Bracelet',
      price: '₹4,999',
      image: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?q=80&w=1200&auto=format&fit=crop'
    },

    {
      name: 'Wedding Ring',
      price: '₹21,999',
      image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=1200&auto=format&fit=crop'
    },

    {
      name: 'Luxury Earrings',
      price: '₹8,499',
      image: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?q=80&w=1200&auto=format&fit=crop'
    },

    {
      name: 'Gold Chain',
      price: '₹18,999',
      image: 'https://images.unsplash.com/photo-1603974372039-adc49044b6bd?q=80&w=1200&auto=format&fit=crop'
    },

    {
      name: 'Silver Pendant',
      price: '₹5,499',
      image: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=1200&auto=format&fit=crop'
    },

    {
      name: 'Pearl Necklace',
      price: '₹14,999',
      image: 'https://images.unsplash.com/photo-1627293509201-cd0c780043e6?q=80&w=1200&auto=format&fit=crop'
    },

    {
      name: 'Diamond Ring',
      price: '₹25,999',
      image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1200&auto=format&fit=crop'
    },

    {
      name: 'Royal Jewellery',
      price: '₹39,999',
      image: 'https://images.unsplash.com/photo-1635767798638-3e25273a8236?q=80&w=1200&auto=format&fit=crop'
    },

    {
      name: 'Luxury Gold Set',
      price: '₹54,999',
      image: 'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?q=80&w=1200&auto=format&fit=crop'
    },

    {
      name: 'Traditional Ring',
      price: '₹7,999',
      image: 'https://images.unsplash.com/photo-1588444837495-c6cfeb53f32d?q=80&w=1200&auto=format&fit=crop'
    },

    {
      name: 'Modern Earrings',
      price: '₹6,499',
      image: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?q=80&w=1200&auto=format&fit=crop'
    },

    {
      name: 'Silver Jewellery',
      price: '₹9,999',
      image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=1200&auto=format&fit=crop'
    },

    {
      name: 'Premium Necklace',
      price: '₹31,999',
      image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?q=80&w=1200&auto=format&fit=crop'
    }

  ];
  jewelleryProducts = [

    {
      name: 'Gold Kada',
      price: '₹18,999',
      image: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?q=80&w=1200&auto=format&fit=crop'
    },

    {
      name: 'Silver Kangan',
      price: '₹7,999',
      image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1200&auto=format&fit=crop'
    },

    {
      name: 'Diamond Ring',
      price: '₹25,999',
      image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=1200&auto=format&fit=crop'
    },

    {
      name: 'Gold Necklace',
      price: '₹45,999',
      image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1200&auto=format&fit=crop'
    },

    {
      name: 'Silver Chain',
      price: '₹6,999',
      image: 'https://images.unsplash.com/photo-1603974372039-adc49044b6bd?q=80&w=1200&auto=format&fit=crop'
    }

  ];
  addToCart(item: any) {
    this.cartService.addToCart(item);
    alert(item.name + ' added to cart ✅');
    console.log('Added Product:', item);
  }

}
