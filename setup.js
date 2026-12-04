// Section A
db.products.find({ category: "Electronics" })
db.products.find({ name: "Yoga Mat" })
db.products.find({}, { name: 1, price: 1, _id: 0 })
db.products.find({ price: { $gt: 50 } })
db.products.find({ stock: { $lt: 50 } })
db.products.find({ category: "Kitchen", price: { $lt: 40 } })

// Section B
db.orders.find({ "shippingAddress.state": "CA" })
db.orders.find({ status: "Delivered" })
db.orders.find({ paymentMethod: "PayPal" })
db.orders.find({ "shippingAddress.state": { $in: ["TX", "FL"] } })
db.orders.find({ $or: [ { status: "Pending" }, { total: { $gt: 100 } } ] })
db.orders.countDocuments({ quantity: { $gte: 2 } })

// Section C
db.products.find({ tags: "outdoor" })
db.products.find({ tags: { $all: ["coffee", "appliance"] } })
db.products.find().sort({ price: -1 }).limit(1)
db.orders.distinct("shippingAddress.state")

// Section D
db.products.insertOne({
  productId: "P120", name: "Desk Lamp", category: "Home", brand: "BrightLite",
  price: 29.99, stock: 40, tags: ["lighting"], rating: 4.3, onSale: false
})
db.products.countDocuments()
db.products.updateOne({ productId: "P120" }, { $set: { price: 24.99 } })
db.products.updateOne({ productId: "P120" }, { $push: { tags: "office" } })
db.products.updateOne({ productId: "P120" }, { $inc: { stock: -5 } })
db.products.find({ productId: "P120" }, { stock: 1, _id: 0 })
db.products.deleteOne({ productId: "P120" })
db.products.countDocuments()
db.products.updateMany({ category: "Sports" }, { $set: { freeShipping: true } })
db.products.insertOne({
  productId: "P121", name: "Phone Case", category: "Electronics",
  price: -5, stock: 10
})

// Section E
db.products.countDocuments({ category: "Electronics" })
db.products.find({}, { name: 1, rating: 1, _id: 0 }).sort({ rating: -1 })
db.products.find({}, { name: 1, price: 1, _id: 0 }).sort({ price: 1 }).limit(3)
db.orders.aggregate([
  { $group: { _id: "$status", count: { $sum: 1 } } },
  { $sort: { count: -1 } }
])
