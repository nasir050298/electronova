import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Navigate, Route, Routes, useParams } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import './index.css';
import { AppProvider } from './context/AppContext';
import Layout from './components/layout/Layout';
import HomePage from './pages/public/HomePage';
import ShopPage from './pages/public/ShopPage';
import ProductDetailsPage from './pages/public/ProductDetailsPage';
import ComparePage from './pages/public/ComparePage';
import CartPage from './pages/public/CartPage';
import CheckoutPage from './pages/public/CheckoutPage';
import AuthPage from './pages/public/AuthPage';
import CustomerShell from './pages/customer/CustomerShell';
import ProfilePage from './pages/customer/ProfilePage';
import OrdersPage from './pages/customer/OrdersPage';
import WishlistPage from './pages/customer/WishlistPage';
import AddressesPage from './pages/customer/AddressesPage';
import PasswordPage from './pages/customer/PasswordPage';
import AdminShell from './components/dashboard/AdminShell';
import AdminOverview from './pages/admin/AdminOverview';
import AdminProducts from './pages/admin/AdminProducts';
import { AdminBanners, AdminBrands, AdminCategories, AdminCoupons, AdminCustomers, AdminOrders, AdminReports, AdminReviews, AdminSettings } from './pages/admin/AdminSimple';
import { AboutPage, ContactPage, FAQPage, PolicyPage } from './pages/public/StaticPages';
function PolicyWrapper(){const {type='shipping'}=useParams();return <PolicyPage type={type}/>}
function App(){return <AppProvider><BrowserRouter><Toaster position="top-right"/><Routes><Route element={<Layout/>}><Route index element={<HomePage/>}/><Route path="shop" element={<ShopPage/>}/><Route path="product/:slug" element={<ProductDetailsPage/>}/><Route path="compare" element={<ComparePage/>}/><Route path="cart" element={<CartPage/>}/><Route path="checkout" element={<CheckoutPage/>}/><Route path="login" element={<AuthPage/>}/><Route path="about" element={<AboutPage/>}/><Route path="contact" element={<ContactPage/>}/><Route path="faq" element={<FAQPage/>}/><Route path="policies/:type" element={<PolicyWrapper/>}/><Route path="customer" element={<CustomerShell/>}><Route index element={<ProfilePage/>}/><Route path="orders" element={<OrdersPage/>}/><Route path="wishlist" element={<WishlistPage/>}/><Route path="addresses" element={<AddressesPage/>}/><Route path="password" element={<PasswordPage/>}/></Route><Route path="admin" element={<AdminShell/>}><Route index element={<AdminOverview/>}/><Route path="products" element={<AdminProducts/>}/><Route path="categories" element={<AdminCategories/>}/><Route path="brands" element={<AdminBrands/>}/><Route path="orders" element={<AdminOrders/>}/><Route path="customers" element={<AdminCustomers/>}/><Route path="coupons" element={<AdminCoupons/>}/><Route path="banners" element={<AdminBanners/>}/><Route path="reviews" element={<AdminReviews/>}/><Route path="settings" element={<AdminSettings/>}/><Route path="reports" element={<AdminReports/>}/></Route><Route path="*" element={<Navigate to="/"/>}/></Route></Routes></BrowserRouter></AppProvider>}
ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>);
