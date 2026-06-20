import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss']
})
export class AboutComponent {
  features = [

    {
      icon: '💎',
      title: 'Certified Jewellery',
      desc: '100% Hallmark Gold & Silver Jewellery'
    },

    {
      icon: '🚚',
      title: 'Fast Delivery',
      desc: 'Quick & Safe Delivery All Over India'
    },

    {
      icon: '💰',
      title: 'Best Price',
      desc: 'Affordable Luxury Jewellery Collection'
    },

    {
      icon: '⭐',
      title: 'Premium Quality',
      desc: 'Trusted By Thousands Of Customers'
    }

  ];

  stats = [

    {
      number: '5000+',
      title: 'Happy Customers'
    },

    {
      number: '250+',
      title: 'Jewellery Designs'
    },

    {
      number: '15+',
      title: 'Years Experience'
    },

    {
      number: '24/7',
      title: 'Customer Support'
    }

  ];
}
