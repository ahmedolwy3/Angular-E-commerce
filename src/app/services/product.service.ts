import { Injectable } from '@angular/core';
import { IProduct } from '../models/iproduct';
import { AbstractControl, FormGroup, ValidatorFn } from '@angular/forms';

@Injectable({
  providedIn: 'root'
})
export class ProductService {


   private products: IProduct[] = [
  {
    id: 1,
    name: ":Laptop",
    img: "images/2.png",
    price: 8999,
    quantity: 10,
    categoryID: 1, // Luxury
  },
  {
    id: 2,
    name: "Air Frier",
    img: "images/14.png",
    price: 7500,
    quantity: 5,
    categoryID: 1, // Luxury
  },
  {
    id: 3,
    name: "Phone",
    img: "images/4.png",
    price: 199,
    quantity: 7,
    categoryID: 2, // Sport
  },
  {
    id: 4,
    name: "Printer",
    img: "images/12.png",
    price: 350,
    quantity: 1,
    categoryID: 2, // Sport
  },
  {
    id: 5,
    name: "Camera",
    img: "images/17.png",
    price: 499,
    quantity: 1,
    categoryID: 3, // Smart
  },
  {
    id: 6,
    name: "cattle",
    img: "images/19.png",
    price: 399,
    quantity: 1,
    categoryID: 3, // Smart
  },
   {
    id: 8,
    name: "Microwave",
    img: "images/23.png",
    price: 220,
    quantity: 1,
    categoryID: 4, // Fashion
  },
  {
    id: 7,
    name: "LCD TV",
    img: "images/5.png",
    price: 150,
    quantity: 1,
    categoryID: 4, // Fashion
  },

];


    constructor(){}


    getAllProduct(){
      return this.products
    }



    getProductByID(id : number ){
      return this.products.find(p => p.id === id)
    }


    /*pass must be match  */
    passwordMatchValidator(passwordField : string , confirmPasswordField :string) : ValidatorFn  {
      return (formGroup : AbstractControl ) => {
          const password = formGroup.get(passwordField)?.value ;
          const ConfirmPassword = formGroup.get(confirmPasswordField)?.value;

          if(password !== ConfirmPassword){
            formGroup.get(confirmPasswordField)?.setErrors({ passwordMismatch: true });
            return {passwordMismatch : true}
          }else{
            return null
          }
      }

    }}
