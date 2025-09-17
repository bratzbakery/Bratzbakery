import { useState } from 'react'
import { motion } from 'framer-motion'
import { Cookie, ShoppingCart, CreditCard, Mail } from 'lucide-react'

export default function Home() {
  const [cart, setCart] = useState([])
  const [showCheckout, setShowCheckout] = useState(false)
  const [customerName, setCustomerName] = useState('')
  const [cardNumber, setCardNumber] = useState('')
  const [address, setAddress] = useState('')
  const [email, setEmail] = useState('')
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [orderDetails, setOrderDetails] = useState(null)

  const cookies = [
    { name: 'Chocolate Chip', description: 'Classic gooey cookies with melty chocolate chips.', price: 3 },
    { name: 'Sugar Cookie', description: 'Sweet, soft cookies with colorful sprinkles.', price: 2 },
    { name: 'Peanut Butter', description: 'Rich and nutty cookies that melt in your mouth.', price: 3 },
    { name: 'Oatmeal Raisin', description: 'Chewy cookies with oats and sweet raisins.', price: 2.5 },
    { name: 'Double Chocolate', description: 'Chocolate cookies packed with extra chocolate chunks.', price: 3.5 }
  ]

  const addToCart = (cookie) => setCart([...cart, cookie])
  const total = cart.reduce((s,c) => s + c.price, 0)

  const placeOrder = () => {
    if (customerName && cardNumber && address && email && cart.length > 0) {
      setOrderPlaced(true)
      setOrderDetails({ name: customerName, email, address, cart, total })
      setCart([])
      setCustomerName('')
      setCardNumber('')
      setAddress('')
      setEmail('')
      setShowCheckout(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-300 via-yellow-200 to-pink-400 p-6 overflow-hidden relative">
      {/* Sprinkles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({length:24}).map((_,i)=>(
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-pink-500"
            initial={{ y: -20, x: Math.random()*1200, opacity: 0 }}
            animate={{ y: [0, 1000], opacity: [1,0] }}
            transition={{ duration: Math.random()*6+4, repeat: Infinity, delay: Math.random()*5 }}
            style={{ left: `${Math.random()*100}%` }}
          />
        ))}
      </div>

      <motion.header initial={{ y:-80, opacity:0 }} animate={{ y:0, opacity:1 }} transition={{ duration:0.8 }} className="text-center mb-10">
        <h1 className="text-5xl font-bold text-white drop-shadow-lg flex justify-center items-center gap-2">
          <Cookie className="w-12 h-12 text-yellow-600 animate-bounce" /> Bratz Bakery
        </h1>
        <p className="text-xl mt-2 text-pink-700 font-medium">Sweet, colorful, and cookie-licious!</p>
      </motion.header>

      <motion.section initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.5 }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {cookies.map((cookie,i)=>(
          <motion.div key={i} initial={{scale:0.8, opacity:0}} animate={{scale:1, opacity:1}} transition={{duration:0.5}}>
            <div className="bg-white/80 rounded-2xl shadow-lg p-4 border-2 border-yellow-300">
              <h3 className="text-xl font-bold text-yellow-800 mb-2 flex items-center gap-2">
                <Cookie className="w-6 h-6 text-pink-600" /> {cookie.name}
              </h3>
              <p className="text-yellow-900 mb-2">{cookie.description}</p>
              <p className="text-pink-700 font-semibold mb-3">${cookie.price.toFixed(2)}</p>
              <button onClick={()=>addToCart(cookie)} className="bg-pink-500 hover:bg-pink-600 text-white rounded-xl shadow-md px-4 py-2 flex items-center gap-2">
                <ShoppingCart className="w-5 h-5" /> Add to Cart
              </button>
            </div>
          </motion.div>
        ))}
      </motion.section>

      <motion.section initial={{ x:100, opacity:0 }} animate={{ x:0, opacity:1 }} transition={{ duration:0.8 }} className="max-w-xl mx-auto bg-white/90 rounded-2xl shadow-xl p-6 border-2 border-pink-200 mb-12">
        <h2 className="text-2xl font-semibold text-pink-600 mb-4 flex items-center gap-2"><ShoppingCart className="w-6 h-6" /> Your Cart</h2>
        {cart.length===0 ? <p className="text-pink-700">Your cart is empty. Add some cookies!</p> : (
          <>
            <ul className="space-y-2 mb-4">
              {cart.map((c,i)=>(<li key={i} className="flex justify-between text-yellow-800"><span>{c.name}</span><span>${c.price.toFixed(2)}</span></li>))}
            </ul>
            <p className="text-lg font-bold text-pink-700 mb-4">Total: ${total.toFixed(2)}</p>
            <button onClick={()=>setShowCheckout(true)} className="bg-yellow-400 hover:bg-yellow-500 text-pink-800 rounded-xl shadow-md w-full py-2">Proceed to Checkout</button>
          </>
        )}
      </motion.section>

      {showCheckout && !orderPlaced && (
        <motion.section initial={{ y:50, opacity:0 }} animate={{ y:0, opacity:1 }} transition={{ duration:0.6 }} className="max-w-lg mx-auto bg-white/95 rounded-2xl shadow-xl p-6 border-2 border-yellow-300">
          <h2 className="text-2xl font-semibold text-yellow-700 mb-4 flex items-center gap-2"><CreditCard className="w-6 h-6" /> Checkout</h2>
          <input placeholder="Your Name" value={customerName} onChange={e=>setCustomerName(e.target.value)} className="mb-3 w-full p-2 border rounded-md" />
          <input placeholder="Card Number" value={cardNumber} onChange={e=>setCardNumber(e.target.value)} className="mb-3 w-full p-2 border rounded-md" />
          <input placeholder="Delivery Address" value={address} onChange={e=>setAddress(e.target.value)} className="mb-3 w-full p-2 border rounded-md" />
          <input placeholder="Email Address" value={email} onChange={e=>setEmail(e.target.value)} className="mb-3 w-full p-2 border rounded-md" />
          <button onClick={placeOrder} className="w-full bg-pink-500 hover:bg-pink-600 text-white rounded-xl shadow-md py-2">Place Order</button>
        </motion.section>
      )}

      {orderPlaced && orderDetails && (
        <motion.div initial={{ scale:0.8, opacity:0 }} animate={{ scale:1, opacity:1 }} transition={{ duration:0.6 }} className="max-w-md mx-auto mt-8 text-center">
          <h3 className="text-2xl font-bold text-green-700 mb-2">Thank You!</h3>
          <p className="text-green-800 mb-4">Your cookie order has been placed successfully! 🍪✨</p>

          <motion.div initial={{ y:50, opacity:0 }} animate={{ y:0, opacity:1 }} transition={{ duration:0.8 }} className="flex justify-center mb-6">
            <motion.div initial={{ rotateX:-90 }} animate={{ rotateX:0 }} transition={{ duration:1 }} className="w-40 h-28 bg-pink-200 relative shadow-lg rounded-b-xl overflow-hidden" style={{ perspective:1000 }}>
              <motion.div initial={{ rotateX:0 }} animate={{ rotateX:-180 }} transition={{ duration:1.2, delay:1 }} className="absolute top-0 left-0 w-full h-1/2 bg-pink-400 origin-top rounded-t-xl" />
              <div className="absolute inset-0 flex items-center justify-center"><Mail className="w-10 h-10 text-pink-700" /></div>
            </motion.div>
          </motion.div>

          <motion.div initial={{ y:30, opacity:0 }} animate={{ y:0, opacity:1 }} transition={{ duration:0.6, delay:1.5 }} className="bg-white rounded-xl shadow-md p-4 text-left border border-green-200">
            <h4 className="flex items-center gap-2 text-pink-600 font-semibold mb-2"><Mail className="w-5 h-5" /> Order Confirmation Email</h4>
            <p className="text-gray-700 mb-2">Hi {orderDetails.name},</p>
            <p className="text-gray-700 mb-2">Thank you for ordering from <span className="font-bold text-pink-600">Bratz Bakery</span>! 🎉</p>
            <p className="text-gray-700 mb-2">We’ll deliver your cookies to:</p>
            <p className="font-medium text-gray-800 mb-4">{orderDetails.address}</p>
            <p className="text-gray-700 font-semibold mb-2">Your Order:</p>
            <ul className="list-disc list-inside text-gray-800 mb-4">{orderDetails.cart.map((c,i)=>(<li key={i}>{c.name} - ${c.price.toFixed(2)}</li>))}</ul>
            <p className="font-bold text-pink-600 mb-2">Total: ${orderDetails.total.toFixed(2)}</p>
            <p className="text-gray-700">A copy of this confirmation has been sent to <span className="font-medium">{orderDetails.email}</span>.</p>
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}
