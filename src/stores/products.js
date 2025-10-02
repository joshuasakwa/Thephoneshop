import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useProductsStore = defineStore('products',  {
   state: () => {
       const products = [
        {
            name: 'iphone 16',
            price: 120000,
            description: 'The best phone',
            long_description: 'The best phone',
            image: '/images/igor-omilaev-lDWTfYhZ85w-unsplash.jpg',
            brand: 'iphone',
            quantity: 3
        },
         {
            name: 'vivo fold',
            price: 100000,
            description: 'The best phone',
            long_description: 'The best phone',
            image: '/images/amanz-4Sxms8uSEas-unsplash.jpg',
            brand: 'vivo',
            quantity: 7
        },
         {
            name: 'Samsung s21',
            price: 75000,
            description: 'The best phone',
            long_description: 'The best phone',
            image: '/images/anh-nhat-uCqMa_s-JDg-unsplash.jpg',
            brand: 'Samsung',
            quantity: 10
        },
         {
            name: 'Nubia redmagic',
            price: 90000,
            description: 'The best phone',
            long_description: 'The best phone',
            image: '/images/zana-latif-8NSCH6USXTY-unsplash.jpg',
            brand: 'Red Magic',
            quantity: 15
        },
        {
            name: 'Google pixel 9 pro',
            price: 140000,
            description: 'The best phone',
            long_description: 'The best phone',
            image: '/images/amanz-8qElz6XQ9lQ-unsplash.jpg',
            brand: 'Red Magic',
            quantity: 9
        },
        
       ]
       const selectedProduct = ref(null)

       return{
           products,
           selectedProduct
       }
   },
   actions:{
       updateSelectedProduct (payload) {
           this.selectedProduct = payload
       },
   },
   persist: true,
})
