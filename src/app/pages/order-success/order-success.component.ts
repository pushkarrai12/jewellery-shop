import { Component } from '@angular/core';

@Component({
  selector: 'app-order-success',
  templateUrl: './order-success.component.html',
  styleUrls: ['./order-success.component.scss']
})
export class OrderSuccessComponent {
orderId = 'JW' + Math.floor(100000 + Math.random() * 900000);
  totalAmount = 76997;
  paymentMethod = 'Cash on Delivery';
  deliveryDate = 'Delivery within 5-7 days';

  trackOrder() {
    alert(`Tracking Order ID: ${this.orderId}`);
  }
}
