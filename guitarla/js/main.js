import { db } from './db.js'

/* =========================================================
   Estado global del carrito
   ========================================================= */
const STORAGE_KEY = 'guitarla-cart'

let cart = loadCart()

function loadCart() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : []
  } catch (error) {
    return []
  }
}

function saveCart() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cart))
}

/* =========================================================
   Referencias al DOM
   ========================================================= */
const guitarGrid = document.querySelector('#guitar-grid')
const cartCountEl = document.querySelector('#cart-count')
const cartItemsEl = document.querySelector('#cart-items')
const cartEmptyEl = document.querySelector('#cart-empty')
const cartTotalEl = document.querySelector('#cart-total')
const cartToggleBtn = document.querySelector('#cart-toggle')
const cartCloseBtn = document.querySelector('#cart-close')
const cartClearBtn = document.querySelector('#cart-clear')
const cartOverlay = document.querySelector('#cart-overlay')
const cartPanel = document.querySelector('#cart-panel')

document.querySelector('#year').textContent = new Date().getFullYear()

/* =========================================================
   Formateo de precios
   ========================================================= */
const formatPrice = (amount) =>
  amount.toLocaleString('es-GT', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 })

/* =========================================================
   Renderizado del catálogo (manipulación segura del DOM)
   ========================================================= */
function renderCatalog() {
  db.forEach((guitar) => {
    const card = document.createElement('article')
    card.className = 'guitar-card'

    const imageWrap = document.createElement('div')
    imageWrap.className = 'guitar-card__image-wrap'

    const image = document.createElement('img')
    image.src = `img/${guitar.image}.jpg`
    image.alt = `Guitarra ${guitar.name}`
    image.loading = 'lazy'
    imageWrap.appendChild(image)

    const body = document.createElement('div')
    body.className = 'guitar-card__body'

    const name = document.createElement('h3')
    name.className = 'guitar-card__name'
    name.textContent = guitar.name

    const description = document.createElement('p')
    description.className = 'guitar-card__description'
    description.textContent = guitar.description

    const price = document.createElement('p')
    price.className = 'guitar-card__price'
    price.textContent = formatPrice(guitar.price)
    const priceLabel = document.createElement('span')
    priceLabel.textContent = 'USD'
    price.appendChild(priceLabel)

    const addButton = document.createElement('button')
    addButton.className = 'btn btn--primary btn--block'
    addButton.type = 'button'
    addButton.textContent = 'Agregar al carrito'
    addButton.addEventListener('click', () => addToCart(guitar.id))

    body.append(name, description, price, addButton)
    card.append(imageWrap, body)
    guitarGrid.appendChild(card)
  })
}

/* =========================================================
   Lógica del carrito
   ========================================================= */
function addToCart(id) {
  const guitar = db.find((item) => item.id === id)
  if (!guitar) return

  const existing = cart.find((item) => item.id === id)

  if (existing) {
    existing.quantity += 1
  } else {
    cart.push({
      id: guitar.id,
      name: guitar.name,
      image: guitar.image,
      price: guitar.price,
      quantity: 1
    })
  }

  syncCart()
  openCart()
}

function increaseQuantity(id) {
  const item = cart.find((item) => item.id === id)
  if (!item) return
  item.quantity += 1
  syncCart()
}

function decreaseQuantity(id) {
  const item = cart.find((item) => item.id === id)
  if (!item) return

  item.quantity -= 1

  if (item.quantity <= 0) {
    cart = cart.filter((cartItem) => cartItem.id !== id)
  }

  syncCart()
}

function removeFromCart(id) {
  cart = cart.filter((item) => item.id !== id)
  syncCart()
}

function clearCart() {
  cart = []
  syncCart()
}

function syncCart() {
  saveCart()
  renderCart()
  renderCartCount()
}

/* =========================================================
   Renderizado del carrito (panel lateral)
   ========================================================= */
function renderCartCount() {
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0)
  cartCountEl.textContent = totalItems
}

function renderCart() {
  cartItemsEl.innerHTML = ''

  const isEmpty = cart.length === 0
  cartEmptyEl.style.display = isEmpty ? 'block' : 'none'
  cartItemsEl.style.display = isEmpty ? 'none' : 'flex'

  cart.forEach((item) => {
    const row = document.createElement('div')
    row.className = 'cart-item'

    const image = document.createElement('img')
    image.src = `img/${item.image}.jpg`
    image.alt = `Guitarra ${item.name}`

    const info = document.createElement('div')

    const name = document.createElement('p')
    name.className = 'cart-item__name'
    name.textContent = item.name

    const price = document.createElement('p')
    price.className = 'cart-item__price'
    price.textContent = `${formatPrice(item.price)} c/u`

    const controls = document.createElement('div')
    controls.className = 'cart-item__controls'

    const decreaseBtn = document.createElement('button')
    decreaseBtn.className = 'qty-btn'
    decreaseBtn.type = 'button'
    decreaseBtn.textContent = '-'
    decreaseBtn.setAttribute('aria-label', `Quitar una unidad de ${item.name}`)
    decreaseBtn.addEventListener('click', () => decreaseQuantity(item.id))

    const quantity = document.createElement('span')
    quantity.className = 'cart-item__qty'
    quantity.textContent = item.quantity

    const increaseBtn = document.createElement('button')
    increaseBtn.className = 'qty-btn'
    increaseBtn.type = 'button'
    increaseBtn.textContent = '+'
    increaseBtn.setAttribute('aria-label', `Agregar una unidad de ${item.name}`)
    increaseBtn.addEventListener('click', () => increaseQuantity(item.id))

    controls.append(decreaseBtn, quantity, increaseBtn)
    info.append(name, price, controls)

    const subtotal = document.createElement('p')
    subtotal.className = 'cart-item__subtotal'
    subtotal.textContent = formatPrice(item.price * item.quantity)

    row.append(image, info, subtotal)
    cartItemsEl.appendChild(row)
  })

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  cartTotalEl.textContent = formatPrice(total)
}

/* =========================================================
   Apertura / cierre del panel
   ========================================================= */
function openCart() {
  cartPanel.classList.add('is-open')
  cartOverlay.classList.add('is-visible')
  cartPanel.setAttribute('aria-hidden', 'false')
  cartToggleBtn.setAttribute('aria-expanded', 'true')
}

function closeCart() {
  cartPanel.classList.remove('is-open')
  cartOverlay.classList.remove('is-visible')
  cartPanel.setAttribute('aria-hidden', 'true')
  cartToggleBtn.setAttribute('aria-expanded', 'false')
}

cartToggleBtn.addEventListener('click', () => {
  const isOpen = cartPanel.classList.contains('is-open')
  isOpen ? closeCart() : openCart()
})
cartCloseBtn.addEventListener('click', closeCart)
cartOverlay.addEventListener('click', closeCart)
cartClearBtn.addEventListener('click', clearCart)

/* =========================================================
   Inicio
   ========================================================= */
renderCatalog()
renderCart()
renderCartCount()
