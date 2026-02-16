import { useState } from 'react'
import { menuItems } from './Data/db' // Esta es la línea que soluciona el error
import './App.css'

function App() {
  const [order, setOrder] = useState([])
  const [tip, setTip] = useState(0)

  // Función para agregar al consumo
  const addItem = (item) => {
    const itemExists = order.find(orderItem => orderItem.id === item.id)
    if (itemExists) {
      const updatedOrder = order.map(orderItem =>
        orderItem.id === item.id
          ? { ...orderItem, quantity: orderItem.quantity + 1 }
          : orderItem
      )
      setOrder(updatedOrder)
    } else {
      setOrder([...order, { ...item, quantity: 1 }])
    }
  }

  // Función para eliminar un producto (botón X rojo)
  const removeItem = (id) => {
    setOrder(order.filter(item => item.id !== id))
  }

  // Reiniciar la app
  const placeOrder = () => {
    setOrder([])
    setTip(0)
  }

  // Cálculos financieros
  const subtotal = order.reduce((total, item) => total + (item.quantity * item.price), 0)
  const tipAmount = subtotal * tip
  const total = subtotal + tipAmount

  return (
    <>
      <header className="header">
        <h1>Calculadora de Propinas y Consumo</h1>
      </header>

      <main className="container">
        {/* Columna Izquierda: Menú */}
        <section>
          <h2 className="section-title">Menú</h2>
          <div className="menu-list">
            {menuItems.map(item => (
              <button 
                key={item.id} 
                className="menu-item"
                onClick={() => addItem(item)}
              >
                <span>{item.name}</span>
                <span className="price">${item.price}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Columna Derecha: Consumo y Propinas */}
        <section className="order-container">
          <h2 className="section-title">Consumo</h2>
          
          {order.length === 0 ? (
            <p className="empty-text">La orden está vacía</p>
          ) : (
            <div className="order-details">
              {order.map(item => (
                <div key={item.id} className="order-item">
                  <div>
                    <p className="item-name">{item.name} - ${item.price}</p>
                    <p className="item-quantity">Cantidad: {item.quantity} - <b>${item.price * item.quantity}</b></p>
                  </div>
                  <button className="btn-remove" onClick={() => removeItem(item.id)}>X</button>
                </div>
              ))}

              <div className="tip-section">
                <h3>Propina:</h3>
                <form>
                  {[0.10, 0.20, 0.50].map(percentage => (
                    <div key={percentage} className="tip-option">
                      <input 
                        type="radio" 
                        name="tip" 
                        value={percentage} 
                        onChange={() => setTip(percentage)}
                        checked={tip === percentage}
                      />
                      <label>{percentage * 100}%</label>
                    </div>
                  ))}
                </form>
              </div>

              <div className="totals">
                <h3>Totales y Propina:</h3>
                <p>Subtotal a pagar: <b>${subtotal}</b></p>
                <p>Propina: <b>${tipAmount}</b></p>
                <p>Total a Pagar: <b>${total}</b></p>
              </div>

              <button className="btn-save" onClick={placeOrder}>
                GUARDAR ORDEN
              </button>
            </div>
          )}
        </section>
      </main>
    </>
  )
}

export default App