import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.scss']
})
export class CheckoutComponent {

  checkoutForm: FormGroup;

  paymentMethod = 'Cash on Delivery';

  constructor(
    private fb: FormBuilder,
    private router: Router
  ) {

    this.checkoutForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.minLength(10)]],
      city: ['', Validators.required],
      address: ['', Validators.required],
      payment: ['Cash on Delivery', Validators.required]
    });

  }

  placeOrder() {

    if (this.checkoutForm.invalid) {
      this.checkoutForm.markAllAsTouched();
      alert('Please fill all required fields');
      return;
    }

    alert('Order Placed Successfully');

    this.router.navigate(['/order-success']);
  }
 
}
