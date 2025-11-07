const { v4: uuidv4 } = require("uuid");
const OrdersModel = require("./orders.entity");

/* 
  saveOrder should be a function that calls the save() function on Orders Model 
  to persist order data in MongoDB Orders collection of shoppingcartDB
*/
const saveOrder = (orderReq, done) => {
  const doc = new OrdersModel({
    orderId: uuidv4(),
    orderName: orderReq.orderName,
    productId: orderReq.productId,
    productName: orderReq.productName,
    userId: orderReq.userId,
    userName: orderReq.userName,
    unitsPlaced: orderReq.unitsPlaced,
    updatedBy: 'SYSTEM'
  });

  doc.save((err, savedOrder) => {
    if (err) return done(err);
    return done(null, savedOrder);
  });
};


/* 
  findOrdersPlacedByUser should be a function that calls the find() function on Orders Model 
  to fetch all documents from Orders collection of shoppingcartDB,
  containing data of Orders for a given UserId
*/
const findOrdersPlacedByUser = (userId, done) => {
  OrdersModel.find({ userId }).lean().exec((err, results) => {
    if (err) return done(err);
    return done(null, results);
  });
};


module.exports = {
  saveOrder,
  findOrdersPlacedByUser
}