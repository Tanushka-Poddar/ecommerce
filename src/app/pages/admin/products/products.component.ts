import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from "@angular/forms";
import { ProductService } from '../../../services/products/product.service';
import { OnInit } from '@angular/core';

@Component({
  selector: 'app-products',
  imports: [CommonModule, FormsModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent implements OnInit{

  newPanelVisible: boolean = false;
  productObj: any =
  {    
  "productId": 0,
  // ^ don't write this as it is auto generated in backend
  "productSku": '',
  "productName": '',
  "productPrice": null,
  "productShortName": '',
  "productDescription": '',
  "createdDate": new Date().toISOString(),
  "deliveryTimespan": ' ',
  "categoryId": null,
  "productImageUrl": ' ',
  "categoryName": ' ',
};
categoryList : any [] =[]; 
productsList : any [] =[];

constructor (private productSrv : ProductService ) {}

ngOnInit(): void {   
  // this.getAllCategory();
  this.getAllProducts();
}

getAllCategory() {    
  this.productSrv.getAllCategory().subscribe((res:any)=>{
    this.categoryList = res.data;
  })
}

getAllProducts() {    
  this.productSrv.getAllProducts().subscribe((res:any)=>{
    this.productsList = res.data;
  })
}

 onSave(){
    this.productSrv.onSave(this.productObj).subscribe((res:any)=>{ 
    debugger;
    console.log("API RESPONSE", res);
    if(res.result){
      alert("Product created");
      this.getAllProducts();
    } else {
      alert(res.message);
    }
  });   
  }

  onUpdate(){
    this.productSrv.onUpdate(this.productObj).subscribe((res:any)=>{ 
    debugger;
    console.log("API RESPONSE", res);
    if(res.result){
      alert("Product updated");
      this.getAllProducts();
    } else {
      alert(res.message);
    }
  });
  }

  onDelete(item: any){   //catching product from the frontend 
    const confirmDelete = confirm('Are you sure you want to delete the product?');
    if(confirmDelete){
    this.productSrv.deleteProduct(item.productId).subscribe((res:any)=>{      //choosing the product id in the item details and deleting from the backend
    debugger;
    if(res.result){
      alert("Product deleted");
      this.getAllProducts();
    } else {
      alert(res.message);
    }
  });
  }

  }

  onEdit(item:any){
    this.productObj = item;
    this.onClickNew();
  }

  onClickNew(){
    this.newPanelVisible = true;
  }
  
  onClickClose(){
    this.newPanelVisible = false;
  }

}
