import React, { useState } from "react";
import { MOCK_PRODUCTS } from "../data";
import { Product, Language, User, OrderItem } from "../types";
import { UI_TRANSLATIONS } from "./LanguageSelector";
import {
  ShoppingBag,
  ShoppingCart,
  Search,
  Filter,
  Star,
  CheckCircle,
  Truck,
  Plus,
  Minus,
  Trash2,
  X,
  CreditCard,
  Package,
  Activity,
  Heart
} from "lucide-react";

interface Props {
  language: Language;
  user: User | null;
  onOpenAuth: () => void;
  onOrderPlaced: () => void;
}

export const MarketplaceView: React.FC<Props> = ({
  language,
  user,
  onOpenAuth,
  onOrderPlaced
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMainCategory, setSelectedMainCategory] = useState<"all" | "food" | "medicine" | "accessories" | "smart">("all");
  const [selectedPetCategory, setSelectedPetCategory] = useState<string>("all");

  // Shopping Cart state
  const [cart, setCart] = useState<{ product: Product; qty: number }[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // Checkout address & payment states
  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [isOrderPlaced, setIsOrderPlaced] = useState(false);
  const [trackingOrder, setTrackingOrder] = useState<any | null>(null);

  const t = UI_TRANSLATIONS[language];

  const handleAddToCart = (prod: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === prod.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === prod.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { product: prod, qty: 1 }];
    });
  };

  const updateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.product.id === id) {
            const newQty = item.qty + delta;
            return { ...item, qty: newQty };
          }
          return item;
        })
        .filter((item) => item.qty > 0)
    );
  };

  const handleRemove = (id: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== id));
  };

  // Cart math
  const cartSubtotal = cart.reduce((acc, curr) => acc + curr.product.price * curr.qty, 0);
  const shippingFee = cartSubtotal > 999 ? 0 : 99;
  const cartTotal = cartSubtotal + shippingFee;

  // Filter products
  const filteredProducts = MOCK_PRODUCTS.filter((prod) => {
    const matchSearch =
      prod.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prod.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchMain = selectedMainCategory === "all" || prod.category === selectedMainCategory;
    const matchPet = selectedPetCategory === "all" || prod.petCategory === selectedPetCategory;
    return matchSearch && matchMain && matchPet;
  });

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      onOpenAuth();
      return;
    }

    const orderItems: OrderItem[] = cart.map((item) => ({
      name: item.product.name,
      price: item.product.price,
      qty: item.qty
    }));

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userEmail: user.email,
          items: orderItems,
          total: cartTotal
        })
      });
      const data = await response.json();
      if (data.success) {
        setTrackingOrder(data.order);
        setIsOrderPlaced(true);
        setCart([]);
        onOrderPlaced();
        setTimeout(() => {
          setIsCheckoutOpen(false);
        }, 3000);
      }
    } catch (err) {
      console.error("Order error, local fallback:", err);
      // Fallback
      setTrackingOrder({
        id: `ord-${Math.floor(1000 + Math.random() * 9000)}`,
        items: orderItems,
        total: cartTotal,
        status: "Confirmed",
        date: new Date().toISOString().split("T")[0]
      });
      setIsOrderPlaced(true);
      setCart([]);
      onOrderPlaced();
      setTimeout(() => {
        setIsCheckoutOpen(false);
      }, 3000);
    }
  };

  return (
    <div className="space-y-8 py-4" id="marketplace-container">
      {/* Search Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-100 dark:border-slate-800 pb-6" id="marketplace-header">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold font-display text-slate-900 dark:text-white flex items-center space-x-2">
            <ShoppingBag className="w-6 h-6 text-emerald-500" />
            <span>Pet Marketplace</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Supplements, food formulas, clothing, smart leashes, and cameras. Free shipping over ₹999.
          </p>
        </div>

        {/* Floating Cart Indicator */}
        <button
          onClick={() => setIsCartOpen(true)}
          id="toggle-cart-btn"
          className="relative px-5 py-2.5 bg-slate-950 text-white font-bold text-xs rounded-xl flex items-center space-x-2 shadow-lg cursor-pointer"
        >
          <ShoppingCart className="w-4 h-4 text-emerald-400" />
          <span>My Cart</span>
          {cart.length > 0 && (
            <span className="absolute -top-1.5 -right-1.5 bg-emerald-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
              {cart.reduce((acc, curr) => acc + curr.qty, 0)}
            </span>
          )}
        </button>
      </div>

      {/* Emergency Same-Day Delivery Accent */}
      <div className="p-4 bg-amber-500/5 rounded-2xl border border-amber-500/15 flex items-center space-x-3 text-amber-800 dark:text-amber-400">
        <Truck className="w-5 h-5 text-amber-500 flex-shrink-0 animate-bounce" />
        <p className="text-xs font-semibold leading-normal">
          ⚡ <strong>Emergency Medicine Delivery:</strong> Tick treatment, joint tablets, and post-surgery feed are prioritized and dispatched within 3 hours.
        </p>
      </div>

      {/* Categories & Pet Filters */}
      <div className="space-y-4" id="marketplace-filters-box">
        {/* Main Category */}
        <div className="flex flex-wrap gap-2 text-xs font-bold" id="main-category-buttons">
          <button
            onClick={() => setSelectedMainCategory("all")}
            className={`px-4 py-2 rounded-xl transition-all ${
              selectedMainCategory === "all"
                ? "bg-slate-900 text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            All Products
          </button>
          <button
            onClick={() => setSelectedMainCategory("food")}
            className={`px-4 py-2 rounded-xl transition-all ${
              selectedMainCategory === "food"
                ? "bg-slate-900 text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            Pet Food
          </button>
          <button
            onClick={() => setSelectedMainCategory("medicine")}
            className={`px-4 py-2 rounded-xl transition-all ${
              selectedMainCategory === "medicine"
                ? "bg-slate-900 text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            Medicines Store
          </button>
          <button
            onClick={() => setSelectedMainCategory("accessories")}
            className={`px-4 py-2 rounded-xl transition-all ${
              selectedMainCategory === "accessories"
                ? "bg-slate-900 text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            Accessories
          </button>
          <button
            onClick={() => setSelectedMainCategory("smart")}
            className={`px-4 py-2 rounded-xl transition-all ${
              selectedMainCategory === "smart"
                ? "bg-slate-900 text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            Smart Tech
          </button>
        </div>

        {/* Pet Class Selector */}
        <div className="flex items-center space-x-2">
          <span className="text-[10px] uppercase font-bold text-slate-400">Target Pet:</span>
          <div className="flex flex-wrap gap-1.5" id="pet-category-filters">
            {["all", "Dog", "Cat", "Bird", "Rabbit", "Fish", "Horse", "Reptile"].map((p) => (
              <button
                key={p}
                onClick={() => setSelectedPetCategory(p)}
                className={`text-[11px] font-semibold py-1 px-3.5 rounded-lg border transition-all ${
                  selectedPetCategory === p
                    ? "bg-emerald-500/10 text-emerald-600 border-emerald-300 dark:border-emerald-800"
                    : "bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-800 hover:bg-slate-50"
                }`}
              >
                {p === "all" ? "All Pets" : p}
              </button>
            ))}
          </div>
        </div>

        {/* Search bar */}
        <div className="relative">
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
          <input
            id="product-search-input"
            type="text"
            placeholder="Search puppy kibble, supplements, collars, feeders..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-800/80 pl-10 pr-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 focus:ring-emerald-500/50 text-slate-800 dark:text-slate-100"
          />
        </div>
      </div>

      {/* Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" id="products-grid">
        {filteredProducts.map((prod) => (
          <div
            key={prod.id}
            className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
          >
            <div className="space-y-3">
              {/* Product Image */}
              <div className="w-full h-44 overflow-hidden relative border-b">
                <img
                  src={prod.image}
                  alt={prod.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-2.5 left-2.5 text-[9px] font-bold uppercase bg-white/95 dark:bg-slate-900/95 text-slate-800 dark:text-slate-200 py-1 px-2.5 rounded-lg shadow-xs">
                  {prod.petCategory} • {prod.subcategory}
                </span>
              </div>

              {/* Content */}
              <div className="p-4 space-y-1.5">
                <div className="flex items-center space-x-1">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span className="text-[11px] font-bold text-slate-800 dark:text-slate-200">{prod.rating}</span>
                  <span className="text-[10px] text-slate-400">({prod.reviewsCount})</span>
                </div>

                <h4 className="text-xs font-bold text-slate-900 dark:text-white font-display line-clamp-1">{prod.name}</h4>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">{prod.description}</p>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="p-4 border-t border-slate-50 dark:border-slate-800/50 flex items-center justify-between mt-2">
              <span className="text-sm font-black text-slate-900 dark:text-white">₹{prod.price}</span>
              <button
                onClick={() => handleAddToCart(prod)}
                id={`add-to-cart-${prod.id}`}
                className="py-1.5 px-3 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-[11px] rounded-lg active:scale-95 transition-all flex items-center space-x-1"
              >
                <Plus className="w-3 h-3" />
                <span>Add to Cart</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Shopping Cart Drawer Panel */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs" id="cart-drawer-overlay">
          <div className="bg-white dark:bg-slate-900 w-full max-w-md h-full flex flex-col justify-between border-l border-slate-100 dark:border-slate-800 shadow-2xl relative animate-in slide-in-from-right" id="cart-drawer-box">
            
            {/* Header */}
            <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <h3 className="text-sm font-bold font-display text-slate-900 dark:text-white flex items-center space-x-2">
                <ShoppingCart className="w-5 h-5 text-emerald-500" />
                <span>My Shopping Cart</span>
              </h3>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Cart list loop */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar" id="cart-items-list">
              {cart.length === 0 ? (
                <div className="text-center py-20 text-slate-400" id="empty-cart-state">
                  <ShoppingBag className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p className="text-xs">Your shopping cart is currently empty.</p>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.product.id}
                    className="flex items-center space-x-3 bg-slate-50 dark:bg-slate-800/40 p-3 rounded-2xl border"
                  >
                    <img src={item.product.image} alt={item.product.name} className="w-12 h-12 object-cover rounded-xl border flex-shrink-0" />
                    <div className="flex-1 space-y-1">
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate max-w-[150px]">{item.product.name}</h4>
                      <p className="text-[11px] text-slate-800 dark:text-slate-200">₹{item.product.price}</p>
                    </div>

                    {/* Quantity Selector */}
                    <div className="flex items-center space-x-1.5 bg-white dark:bg-slate-900 rounded-lg p-1 border">
                      <button onClick={() => updateQty(item.product.id, -1)} className="p-0.5 rounded text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"><Minus className="w-3 h-3" /></button>
                      <span className="text-xs font-bold px-1">{item.qty}</span>
                      <button onClick={() => updateQty(item.product.id, 1)} className="p-0.5 rounded text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"><Plus className="w-3 h-3" /></button>
                    </div>

                    <button onClick={() => handleRemove(item.product.id)} className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg"><Trash2 className="w-4 h-4" /></button>
                  </div>
                ))
              )}
            </div>

            {/* Total Calculations */}
            {cart.length > 0 && (
              <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 space-y-4" id="cart-checkout-summary">
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Subtotal</span>
                    <span className="font-bold text-slate-950 dark:text-white">₹{cartSubtotal}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Shipping</span>
                    <span className="font-bold text-slate-950 dark:text-white">
                      {shippingFee === 0 ? "FREE" : `₹${shippingFee}`}
                    </span>
                  </div>
                  <div className="flex justify-between border-t pt-2 text-sm font-black text-slate-950 dark:text-white">
                    <span>Total Amount</span>
                    <span>₹{cartTotal}</span>
                  </div>
                </div>

                <button
                  onClick={() => setIsCheckoutOpen(true)}
                  id="cart-checkout-btn"
                  className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs rounded-xl shadow-lg"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Checkout Popup & Tracking Simulator */}
      {isCheckoutOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs" id="checkout-modal-overlay">
          <div className="bg-white dark:bg-slate-900 rounded-3xl w-full max-w-md p-6 border border-slate-100 dark:border-slate-800 shadow-2xl relative animate-in zoom-in-95" id="checkout-modal-box">
            <button
              onClick={() => setIsCheckoutOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400"
            >
              <X className="w-4 h-4" />
            </button>

            {isOrderPlaced ? (
              <div className="text-center py-6 space-y-4" id="order-success-box">
                <CheckCircle className="w-16 h-16 text-emerald-500 mx-auto animate-bounce" />
                <h3 className="text-xl font-bold text-slate-900 dark:text-white font-display">Order Confirmed!</h3>
                <p className="text-xs text-slate-400">Your same-day delivery order is successfully placed.</p>

                {/* Tracker */}
                <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl text-left border" id="delivery-tracker">
                  <div className="flex items-center justify-between text-xs font-bold pb-2 border-b">
                    <span>Delivery Live Tracking</span>
                    <span className="text-emerald-500 font-extrabold font-mono text-[10px]">ETA: 3 Hours</span>
                  </div>
                  {/* Status Steps */}
                  <div className="space-y-4 pt-3 text-[11px] relative">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-emerald-500" />
                      <span className="font-bold text-slate-800 dark:text-slate-200">Order Dispatched (Medicines Prioritized)</span>
                    </div>
                    <div className="flex items-center space-x-2 opacity-50">
                      <div className="w-4 h-4 rounded-full bg-slate-300 dark:bg-slate-700"></div>
                      <span>Out for Delivery (Rider matching)</span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleCheckout} className="space-y-4" id="checkout-form">
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white font-display">Secure Delivery Checkout</h3>
                  <p className="text-xs text-slate-400">Shipping Total: ₹{cartTotal}</p>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Delivery Address</label>
                  <textarea
                    id="checkout-address"
                    required
                    placeholder="Enter your exact door number, street name, pincode..."
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl py-2 px-3 h-20 outline-none focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-slate-100"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Payment Option</label>
                  <div className="grid grid-cols-2 gap-2" id="payment-methods">
                    {["UPI / QR", "Card Payment", "Cash on Delivery", "PayPal"].map((method) => (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setPaymentMethod(method)}
                        className={`py-2 px-3 rounded-xl border text-[11px] font-bold text-center ${
                          paymentMethod === method
                            ? "bg-slate-950 text-white border-slate-950"
                            : "bg-white text-slate-600 hover:bg-slate-50"
                        }`}
                      >
                        {method}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  id="confirm-order-btn"
                  className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs rounded-xl shadow-lg flex items-center justify-center space-x-1.5"
                >
                  <CreditCard className="w-4 h-4" />
                  <span>Pay ₹{cartTotal} & Place Order</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
