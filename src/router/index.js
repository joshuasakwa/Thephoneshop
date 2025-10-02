import { createRouter, createWebHistory } from 'vue-router'
import Admin from '@/components/Admin.vue'
import Home from '@/components/Home.vue'
import Login from '@/components/Login.vue'
import Orders from '@/components/Orders.vue'
import Products from '@/components/Products.vue'
import ProductsDetails from '@/components/ProductsDetails.vue'
import Profile from '@/components/Profile.vue'
import SignUp from '@/components/SignUp.vue'


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {name: 'home',
      path: '/',
      component: Home
    },
    {name: 'login',
      path: '/Login',
      component: Login
    },
    {name: 'orders',
      path: '/Orders',
      component: Orders
    },
    {name: 'products',
      path: '/Products',
      component: Products
    },
    {name: 'admin',
      path: '/Admin',
      component: Admin
    },
    {name: 'productdetails',
      path: '/ProductsDetails',
      component: ProductsDetails
    },
    {name: 'profile',
      path: '/Profile',
      component: Profile
    },
    {name: 'signup',
      path: '/SignUp',
      component: SignUp
    },
  ],
})

export default router
