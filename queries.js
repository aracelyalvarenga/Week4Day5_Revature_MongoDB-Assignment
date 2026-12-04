use shop

// ---------- Section A: Product catalog ----------
// A1
db.products.find({ category: "Electronics" })
// A2
db.products.find({ name: "Yoga Mat" })
// A3
db.products.find({}, { name: 1, price: 1, _id: 0 })
// A4
db.products.find({ price: { $gt: 50 } })
// A5
db.products.find({ stock: { $lt: 50 } })
// A6
db.products.find({ category: "Kitchen", price: { $lt: 40 } })

// ---------- Section B: Orders ----------
// B1
db.orders.find({ "shippingAddress.state": "CA" })
// B2
db.orders.find({ status: "Delivered" })
// B3
db.orders.find({ paymentMethod: "PayPal" })
// B4
db.orders.find({ "shippingAddress.state": { $in: ["TX", "FL"] } })
// B5
db.orders.find({ $or: [ { status: "Pending" }, { total: { $gt: 100 } } ] })
// B6
db.orders.countDocuments({ quantity: { $gte: 2 } })

// ---------- Section C: Search and website ----------
// C1
db.products.find({ tags: "outdoor" })
// C2
db.products.find({ tags: { $all: ["coffee", "appliance"] } })
// C3
db.products.find().sort({ price: -1 }).limit(1)
// C4
db.orders.distinct("shippingAddress.state")

// ---------- Section D: Catalog maintenance ----------
// D1
db.products.insertOne({
  productId: "P120", name: "Desk Lamp", category: "Home", brand: "BrightLite",
  price: 29.99, stock: 40, tags: ["lighting"], rating: 4.3, onSale: false
})
db.products.countDocuments()
// D2
db.products.updateOne({ productId: "P120" }, { $set: { price: 24.99 } })
// D3
db.products.updateOne({ productId: "P120" }, { $push: { tags: "office" } })
// D4
db.products.updateOne({ productId: "P120" }, { $inc: { stock: -5 } })
db.products.find({ productId: "P120" }, { stock: 1, _id: 0 })
// D5
db.products.deleteOne({ productId: "P120" })
db.products.countDocuments()
// D6
db.products.updateMany({ category: "Sports" }, { $set: { freeShipping: true } })
// D7 (expected to fail validation: price is negative)
db.products.insertOne({
  productId: "P121", name: "Phone Case", category: "Electronics",
  price: -5, stock: 10
})

// ---------- Section E: Management reports ----------
// E1
db.products.countDocuments({ category: "Electronics" })
// E2
db.products.find({}, { name: 1, rating: 1, _id: 0 }).sort({ rating: -1 })
// E3
db.products.find({}, { name: 1, price: 1, _id: 0 }).sort({ price: 1 }).limit(3)
// E4
db.orders.aggregate([
  { $group: { _id: "$status", count: { $sum: 1 } } },
  { $sort: { count: -1 } }
])
