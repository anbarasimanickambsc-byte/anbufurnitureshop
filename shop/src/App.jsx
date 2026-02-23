import React, { useState } from "react";
import "./App.css";
import "./assets/Login";

const productsData = [
  {
    id: 1,
    name: "Sofa Set",
    price:( 5999),
    description: "Perfect for living rooms, offering great comfort and long-lasting durability",
    image:
      "https://images.woodenstreet.de/image/data/fabric-sofa/osbert-3-seater-curved-sofa/boucle-grey/1.jpg",
  },
  {
    id: 2,
    name: "Double Door Fridge",
    price: 14999,
    description: "Temperature between 3 to 5 °C (37 to 41 °F)",
    image: "https://www.bing.com/th/id/OIP.im3NCnoXJXwn_hXxh04b1QHaIK?w=201&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.5&pid=3.1&rm=2",
  },
  {
    id: 3,
    name: "Smart TV",
    price: 15999,
    description: "HD/4K display, powerful sound, and built-in Wi-Fi",
    image: "https://www.bing.com/th/id/OIP._pTjE7ZghfMupA9jnbEfvwHaE8?w=305&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.5&pid=3.1&rm=2",
  },
  {
    id: 4,
    name: "Dying Table",
    price: 1999,
    description: "modern look—perfect for family meals and gatherings",
    image: "https://tse4.mm.bing.net/th/id/OIP.7SYh2VP4QyrKBeV7QfF4pwHaHT?pid=ImgDet&w=178&h=175&c=7&dpr=1.5&o=7&rm=3",
  },
  {
    id: 5,
    name: "dressing table",
    price: 3499,
    description: "Stylish and functional dressing table designed with a smooth finish and spacious storage",
    image: "https://m.media-amazon.com/images/I/81QntSgAspL.jpg",
  },
  {
    id: 6,
    name: "Bed",
    price: 14999,
    description: "comfort and long-lasting support, perfect for a peaceful night’s sleep",
    image: "https://www.bing.com/th/id/OIP.-NSQY00YEPhfEJjfL3t0JAHaE8?w=300&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.5&pid=3.1&rm=2",
  },
  {
    id: 7,
    name: "Chair",
    price: 1999,
    description: "335 & 615,chair made with high-quality materials",
    image: "https://tse1.mm.bing.net/th/id/OIP.GAkbLNuDSjFZ2IW-xlpCNwAAAA?pid=ImgDet&w=178&h=326&c=7&dpr=1.5&o=7&rm=3",
  },
  {
    id: 8,
    name: "Fan",
    price: 5499,
    description: "Powerful and energy-efficient fan,strong airflow,room cool and comfortable",
    image: "https://www.bing.com/th/id/OIP.JfF8GFJw8huWddAFHUT3UAHaEv?w=252&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.5&pid=3.1&rm=2",
  },
  {
    id: 9,
    name: "Wall Mirror",
    price: 2999,
    description: "Stylish wall mirror clear reflection and modern look ",
    image:"https://www.bing.com/th/id/OIP.Dsr1TlrM-tyPci_2s5O4jgHaHa?w=202&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.5&pid=3.1&rm=2"
  },
  {
    id: 10,
    name: "Dress Table",
    price: 1599,
    description:"Elegant dressing table,ample storage space,cosmetics and stylish your bedroom",
    image:"https://tse3.mm.bing.net/th/id/OIP.xGteR3KcNBSsXtuL_dvBTwHaHa?pid=ImgDet&w=178&h=178&c=7&dpr=1.5&o=7&rm=3"
  },
  {
    id: 11,
    name: "Washing Machine",
    price: 18999,
    description: "Fully automatic washing machine with quick wash",
    image:"https://tse1.mm.bing.net/th/id/OIP.RGySgoGtRdu1YdQd7yo-mQHaHa?pid=ImgDet&w=181&h=181&c=7&dpr=1.5&o=7&rm=3",
  },
  {
    id: 12,
    name: "Microwave Oven",
    price: 6999,
    description: "Compact microwave oven for fast cooking",
    image:
      "https://tse2.mm.bing.net/th/id/OIP.BVK6CeF-H3ToG9hNIoS-1gHaFp?pid=ImgDet&w=178&h=135&c=7&dpr=1.5&o=7&rm=3",
  },
  {
    id: 13,
    name: "Laptop",
    price: 45999,
    description: "High-performance laptop for work and study",
    image:
      "https://tse2.mm.bing.net/th/id/OIP.naTIPIhVMCRY_2v9VUdSnQHaE8?rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    id: 14,
    name: "Mobile Phone",
    price: 12999,
    description: "Smartphone with powerful battery and camera",
    image:
      "https://th.bing.com/th/id/OIP.4fMbt3QcCffFTLNkI0km-gAAAA?w=132&h=194&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3",
  },
  {
    id: 15,
    name: "Wardrobe",
    price: 9999,
    description: "Spacious wooden wardrobe with modern design",
    image:
      "https://th.bing.com/th/id/OIP.ZYvOJBEKuAUa7rguULqyrQHaHa?w=216&h=216&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3",
  },
  {
    id: 16,
    name: "Bluetooth Speaker",
    price: 2499,
    description: "Portable speaker with deep bass sound",
    image:
      "https://m.media-amazon.com/images/I/81XN15CDupL.jpg",
  },
   {
    id: 17,
    name: "Bookshelf",
    price: 3999,
    description: "Compact wooden bookshelf for home storage",
    image: "https://tse3.mm.bing.net/th/id/OIP.0ZtkvLmTMF3LXdnzRyDdMgHaLH?rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    id: 18,
    name: "TV Unit",
    price: 11999,
    description: "Modern TV unit with storage cabinets",
    image: "https://tse4.mm.bing.net/th/id/OIP.KCZYVcPAqZBnmXZuvgjBCwHaF7?rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    id: 19,
    name: "Recliner Chair",
    price: 16999,
    description: "Single seater recliner chair with premium comfort",
    image: "https://tse1.mm.bing.net/th/id/OIP._22rrPOE4ym8JC4vMfQVmwHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    id: 20,
    name: "Office Chair",
    price: 6999,
    description: "Ergonomic office chair with adjustable height",
    image: "https://th.bing.com/th/id/OIP.AbiAgnftP8AgMOV2SSS7SQHaHa?w=213&h=213&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3",
  }
];

function Navbar({ currentPage, onNavigate, cartCount, isLoggedIn }) {
  return (
    <nav className="navbar">
      <div className="navbar-logo" onClick={() => onNavigate("home")}>
        MyEcommerce
      </div>
      <div className="navbar-links">
        <button
          className={currentPage === "home" ? "active" : ""}
          onClick={() => onNavigate("home")}
        >
          Home
        </button>
        <button
          className={currentPage === "login" ? "active" : ""}
          onClick={() => onNavigate("login")}
        >
          {isLoggedIn ? "Profile" : "Login"}
        </button>
        <button
          className={currentPage === "products" ? "active" : ""}
          onClick={() => onNavigate("products")}
        >
          Products
        </button>
        <button
          className={currentPage === "cart" ? "active" : ""}
          onClick={() => onNavigate("cart")}
        >
          Cart ({cartCount})
        </button>
        
      </div>
    </nav>
  );
}

function HomePage({ onShopNow, isLoggedIn }) {

  return (
    <div className="home-container">
      <div className="home-overlay">
        <h1>Welcome to MyEcommerce</h1>
        <p>Your one-stop online shopping destination.</p>
        <button className="primary-btn" onClick={() => onShopNow(isLoggedIn)}>
          Shop Now
           </button>

      </div>
    </div>
  );
}

function LoginPage({ onLogin, user }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && password) {
      onLogin({ name: email.split("@")[0], email });
    } else {
      alert("Please enter email and password");
    }
  };

  if (user) {
    return (
      <div className="page-container">
        <h2>Welcome, {user.name}</h2>
        <p>You are logged in as: {user.email}</p>
      </div>
    );
  }

  return (
    <div className="page-container">
      <h1>Login</h1>
      <form className="form" onSubmit={handleSubmit}>
        <label>
          Email
          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
        <label>
          Password
          <input
            type="password"
            placeholder="********"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>
        <button className="primary-btn" type="submit">
          Login
        </button>
      </form>
    </div>
  );
}

function ProductList({ products, onAddToCart }) {
  return (
    <div className="page-container1">
      <h2>Products</h2>
      <div className="product-grid">
        {products.map((p) => (
          <div className="product-card" key={p.id}>
            <img src={p.image} alt={p.name} />
            <h3>{p.name}</h3>
            <p className="product-desc">{p.description}</p>
            <p className="product-price">₹{p.price}</p>
            <button className="primary-btn" onClick={() => onAddToCart(p)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
function CartPage({ cart, onRemoveFromCart, onGoToPayment }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  if (cart.length === 0) {
    return (
      <div className="page-container2">
        <h2>Your Cart</h2>
        <p>Your cart is empty.</p>
      </div>
    );
  }

  return (
    <div className="page-container3">
      <h2>Your Cart</h2>
      <div className="cart-list">
        {cart.map((item) => (
          <div className="cart-item" key={item.id}>
            <div>
              <h3>{item.name}</h3>
              <p>Price: ₹{item.price}</p>
              <p>Quantity: {item.qty}</p>
            </div>
            <button
              className="secondary-btn"
              onClick={() => onRemoveFromCart(item.id)}
            >
              Remove
            </button>
          </div>
        ))}
      </div>
      <div className="cart-summary">
        <p>
          <strong>Total: ₹{total}</strong>
        </p>
        <button className="primary-btn" onClick={onGoToPayment}>
          Proceed to Payment
        </button>
      </div>
    </div>
  );
}

function PaymentPage({ cart, onPaymentSuccess }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cvv, setCvv] = useState("");
  const [address, setAddress] = useState("");

  const handlePayment = (e) => {
    e.preventDefault();
    if (!cardName || !cardNumber || !cvv || !address) {
      alert("Please fill all payment details");
      return;
    }
    alert("Payment Successful!");
    onPaymentSuccess();
  };

  if (cart.length === 0) {
    return (
      <div className="page-container">
        <h1>Payment</h1>
        <p>No items in cart.</p>
      </div>
    );
  }

  return (
    <div className="page-container4">
      <h1>Payment</h1>
      <p>
        Order Total: <strong>₹{total}</strong>
      </p>
      <form className="form" onSubmit={handlePayment}>
        <label>
          Name on Card
          <input
            type="text"
            value={cardName}
            onChange={(e) => setCardName(e.target.value)}
          />
        </label>
        <label>
          Card Number
          <input
            type="text"
            maxLength={16}
            value={cardNumber}
            onChange={(e) => setCardNumber(e.target.value)}
          />
        </label>
        <label>
          CVV
          <input
            type="password"
            maxLength={4}
            value={cvv}
            onChange={(e) => setCvv(e.target.value)}
          />
        </label>
        <label>
          Shipping Address
          <textarea
            rows={3}
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />
        </label>
        <button className="primary-btn" type="submit">
          Pay Now
        </button>
      </form>
    </div>
  );
}

function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);

  const handleNavigate = (page) => {
    setCurrentPage(page);
  };

  // const handleLogin = (userData) => {
  //   setUser(userData);
  //   setCurrentPage("home");
  // };
  const handleLogin = (userData) => {
  setUser(userData);
  setCurrentPage("products");
};


  const handleAddToCart = (product) => {
    setCart((prev) => {
      const found = prev.find((item) => item.id === product.id);
      if (found) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const handleRemoveFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const handlePaymentSuccess = () => {
    setCart([]);
    setCurrentPage("home");
  };

  const renderPage = () => {
    switch (currentPage) {
      // case "home":
      //   return <HomePage onShopNow={() => setCurrentPage("products")} />;
      case "home":
  return (
    <HomePage
      isLoggedIn={!!user}
      onShopNow={(isLoggedIn) => {
        if (isLoggedIn) {
          setCurrentPage("products");
        } else {
          setCurrentPage("login");
        }
      }}
    />
  );

      case "login":
        return <LoginPage onLogin={handleLogin} user={user} />;
      case "products":
        return (
          <ProductList products={productsData} onAddToCart={handleAddToCart} />
        );
      case "cart":
        return (
          <CartPage
            cart={cart}
            onRemoveFromCart={handleRemoveFromCart}
            onGoToPayment={() => setCurrentPage("payment")}
          />
        );
      case "payment":
        return (
          <PaymentPage
            cart={cart}
            onPaymentSuccess={handlePaymentSuccess}
          />
        );
      default:
        return <HomePage onShopNow={() => setCurrentPage("products")} />;
    }
  };

  return (
    <div className="app">
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        cartCount={cart.reduce((sum, item) => sum + item.qty, 0)}
        isLoggedIn={!!user}
      />
      {renderPage()}
    </div>
  );
}

export default App;