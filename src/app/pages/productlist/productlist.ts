import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Cart } from '../../core/cart';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';


@Component({
  selector: 'app-productlist',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './productlist.html',
  styleUrls: ['./productlist.scss'],
})
export class Productlist {

  newProduct: any = {
  name: '',
  price: '',
  img: ''
};
   searchTerm: string = '';

  products = [
    {
      name: 'Classic Burger',
      price: 1399,
      img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500',
      description: 'Juicy beef patty with lettuce, tomato, and cheese 🍔'
    },
    {
      name: 'Pepperoni Pizza',
      price: 899,
      img: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500',
      description: 'Classic pepperoni with mozzarella and tomato sauce 🍕'
    },
    {
      name: 'Caesar Salad',
      price: 777,
      img: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=500',
      description: 'Fresh romaine lettuce, croutons, and parmesan 🥗'
    },
    {
      name: 'BBQ Bacon Burger',
      price: 1599,
      img: 'https://amandascookin.com/wp-content/uploads/2023/08/BBQ-Bacon-Burgers-RCSQ.jpg',
      description: 'Tangy barbecue sauce, juicy burgers, and crisp smokey bacon 🍔'
    },
    {
      name: 'Margherita Pizza',
      price: 1288,
      img: 'https://simplyhomecooked.com/wp-content/uploads/2023/04/Margherita-Pizza-3.jpg',
      description: 'Tomato, basil, and cheese — simple and delicious 🍕'
    },
    {
      name: 'Chocolate Lava Cake',
      price: 899,
      img: 'https://images.getrecipekit.com/20250325120225-how-20to-20make-20chocolate-20molten-20lava-20cake-20in-20the-20microwave.png?width=650&quality=90&',
      description: 'Rich chocolate cake with a gooey molten center 🍫'
    },
    {
      name: 'Dragon Roll',
      price: 1399,
      img: 'https://popmenucloud.com/cdn-cgi/image/width=1200,height=630,format=auto,fit=cover/wsexafgk/ec5bba20-1176-4b6d-a039-5a2a73d3bb00.JPG',
      description: 'A roll topped with unagi, sesame seeds, and unagi sauce 🍣'
    },
    {
      name: 'Sushi Platter',
      price: 1299,
      img: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500',
      description: 'Assorted fresh sushi and sashimi 🍣'
    },
    {
      name: 'Fluffy Pancakes',
      price: 998,
      img: 'https://hips.hearstapps.com/hmg-prod/images/fluffy-pancakes-1675719604-657229c830876.jpg?crop=0.668xw:1.00xh;0.274xw,0',
      description: 'Soft fluffy pancakes warm sweet buttery golden delicious 🥞'
    },
    {
      name: 'Sweet Potato Burritos',
      price: 599,
      img: 'https://hips.hearstapps.com/hmg-prod/images/sweet-potato-breakfast-burritos-64fa102ec946c.jpg?crop=0.900xw:0.900xh;0.100xw,0.0999xh',
      description: 'ASoft sweet potato breakfast burritos warm cheesy hearty tasty filling 🌯'
    },
    {
      name: 'Berry Quinoa Muffins',
      price: 789,
      img: 'https://hips.hearstapps.com/hmg-prod/images/very-berry-quinoa-muffins-1608662904.jpg?crop=0.871xw:0.871xh;0.109xw,0.0493xh',
      description: 'Very berry quinoa muffins soft sweet healthy fruity delicious 🧁'
    },
    {
      name: 'Chocolate-Zucchini Bran',
      price: 849,
      img: 'https://hips.hearstapps.com/hmg-prod/images/chocolate-zucchini-bran-muffins-64c953b16c038.jpg?crop=0.907xw:0.907xh;0.0587xw,0.0173xh',
      description: 'Chocolate-zucchini bran muffins moist healthy rich sweet nutty 🧁'
    },
    {
      name: 'B.E.C. Breakfast Bites',
      price: 749,
      img: 'https://hips.hearstapps.com/hmg-prod/images/b-e-c-breakfast-bites-656e2b9f0686d.jpg?crop=0.668xw:1.00xh;0.267xw,0',
      description: 'B.E.C. breakfast bites savory cheesy crispy smoky delicious 🥓'
    },
    {
      name: 'Blueberry-Banana-Nut',
      price: 849,
      img: 'https://hips.hearstapps.com/hmg-prod/images/blueberry-banana-nut-smoothie-1608662718.jpg?crop=0.571xw:0.571xh;0.228xw,0.263xh',
      description: 'Blueberry-banana-nut smoothie creamy fruity sweet healthy 🥤'
    },
    {
      name: 'Breakfast Tacos',
      price: 939,
      img: 'https://hips.hearstapps.com/hmg-prod/images/breakfast-tacos-easy-breakfast-ideas-1674576494.jpg?crop=0.6666666666666666xw:1xh;center,top',
      description: 'Breakfast tacos savory cheesy warm spicy filling 🌮'
    },
    {
      name: 'Loaded Pancake Tacos',
      price: 949,
      img: 'https://hips.hearstapps.com/hmg-prod/images/loaded-pancake-tacos-1675720416-656e2e17404fd.jpg?crop=0.665xw:1.00xh;0.126xw,0',
      description: 'Loaded pancake tacos sweet fluffy fruity indulgent 🌮'
    }
  ];

  filteredProducts = [...this.products];
  constructor(private cart: Cart, private router: Router) {}

  addToOrder(product: any) {
  Swal.fire({
    title: 'Add to Order?',
    text: `Do you want to add "${product.name}" to your order?`,
    icon: 'question',
    showCancelButton: true,
    confirmButtonText: 'Yes, proceed',
    cancelButtonText: 'Cancel',
    confirmButtonColor: '#e44d26',
    cancelButtonColor: '#aaa',
    customClass: {
      popup: 'swal-custom'
    }
  }).then((result) => {
    if (result.isConfirmed) {
      this.cart.addToCart(product);
      this.router.navigate(['/myorder']);
      Swal.fire({
        title: 'Added!',
        text: `"${product.name}" has been added to your order.`,
        icon: 'success',
        timer: 1500,
        showConfirmButton: false,
      });
      console.log('Added to order:', product.name);
    }
  });
}

  filterProducts() {
    const term = this.searchTerm.toLowerCase();
    this.filteredProducts = this.products.filter(product =>
      product.name.toLowerCase().includes(term)
    );
  }

  addNewProduct() {

  if (!this.newProduct.name || !this.newProduct.price || !this.newProduct.img) {
    Swal.fire({
      icon: 'warning',
      title: 'Missing fields',
      text: 'Please fill all product fields.'
    });
    return;
  }

  const product = {
    name: this.newProduct.name,
    price: this.newProduct.price,
    img: this.newProduct.img,
    description: 'Newly added product 🍽️'
  };

  this.products.push(product);
  this.filteredProducts = [...this.products];

  this.newProduct = { name: '', price: '', img: '' };

  Swal.fire({
    icon: 'success',
    title: 'Product Added!',
    timer: 1200,
    showConfirmButton: false
  });

}
}

