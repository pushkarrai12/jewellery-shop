import { Component } from '@angular/core';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.scss']
})
export class ProductsComponent {
 searchText: string = '';
  selectedCategory: string = 'All';

  categories: string[] = [
    'Rings',
    'Necklace',
    'Bangles',
    'Kada',
    'Earrings',
    'Bridal Set',
    'Chains',
    'Pendants',
    'Nose Pins',
    'Anklets'
  ];

  products = [
    {
      name: 'Gold Ring',
      category: 'Rings',
      price: 12999,
      oldPrice: 15999,
      discount: 20,
      image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80'
    },
    {
      name: 'Diamond Ring',
      category: 'Rings',
      price: 18999,
      oldPrice: 22999,
      discount: 18,
      image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=800&q=80'
    },
    {
      name: 'Royal Necklace',
      category: 'Necklace',
      price: 34999,
      oldPrice: 42999,
      discount: 25,
      image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80'
    },
    {
      name: 'Gold Bangles',
      category: 'Bangles',
      price: 22999,
      oldPrice: 27999,
      discount: 15,
      image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=80'
    },
    {
      name: 'Silver Kada',
      category: 'Kada',
      price: 6999,
      oldPrice: 8999,
      discount: 22,
      image: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=800&q=80'
    },
    {
      name: 'Pearl Earrings',
      category: 'Earrings',
      price: 4999,
      oldPrice: 6999,
      discount: 30,
      image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80'
    },
    {
      name: 'Bridal Jewellery Set',
      category: 'Bridal Set',
      price: 59999,
      oldPrice: 72999,
      discount: 20,
      image: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=800&q=80'
    },
    {
      name: 'Gold Chain',
      category: 'Chains',
      price: 15999,
      oldPrice: 19999,
      discount: 16,
      image: 'https://images.unsplash.com/photo-1611085583191-a3b181a88401?auto=format&fit=crop&w=800&q=80'
    },
    {
      name: 'Heart Pendant',
      category: 'Pendants',
      price: 3999,
      oldPrice: 5999,
      discount: 25,
      image: 'https://images.unsplash.com/photo-1619119069152-a2b331eb392a?auto=format&fit=crop&w=800&q=80'
    },
    {
      name: 'Nose Pin',
      category: 'Nose Pins',
      price: 1999,
      oldPrice: 2999,
      discount: 20,
      image: 'https://images.unsplash.com/photo-1512163143273-bde0e3cc7407?auto=format&fit=crop&w=800&q=80'
    },
    {
      name: 'Silver Anklet',
      category: 'Anklets',
      price: 2999,
      oldPrice: 4499,
      discount: 18,
      image: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=800&q=80'
    },
    {
      name: 'Classic Earrings',
      category: 'Earrings',
      price: 5499,
      oldPrice: 7499,
      discount: 12,
      image: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=80'
    }
  ];

  filteredProducts() {
    return this.products.filter(product => {
      const matchCategory =
        this.selectedCategory === 'All' ||
        product.category === this.selectedCategory;

      const matchSearch =
        product.name.toLowerCase().includes(this.searchText.toLowerCase()) ||
        product.category.toLowerCase().includes(this.searchText.toLowerCase());

      return matchCategory && matchSearch;
    });
  }

  addToCart(product: any) {
    alert(`${product.name} added to cart`);
  }
}
