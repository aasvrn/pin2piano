const { v4: uuidv4 } = require("uuid");
const ProductsModel = require("./products.entity");

/* 
  saveProduct should be a function that calls the save() function on Products Model 
  to persist products data in MongoDB Products collection of shoppingcartDB
*/
const saveProduct = (productReq, done) => {
  const doc = new ProductsModel({
    productId: uuidv4(),
    productName: productReq.productName,
    description: productReq.description,
    price: productReq.price,
    unitsAvailable: productReq.unitsAvailable,
    tags: productReq.tags,
    category: productReq.category,
    metadata: productReq.metadata,
    updatedBy: 'SYSTEM'
  });

  doc.save((err, savedProduct) => {
    if (err) return done(err);
    return done(null, savedProduct);
  });
};

/* 
  getProductById should be a function that calls the findOne() function on Products Model 
  to fetch the Product document by provided Id from the Products collection of shoppingcartDB
*/
const getProductById = (productId, done) => {
  ProductsModel.findOne({ productId }).lean().exec((err, result) => {
    if (err) return done(err);
    return done(null, result);
  });
};

/* 
  findProductsByQuery should be a function that calls the find() function on Products Model 
  with query specifying criteria on category and productName fields
  The function should fetch all documents that matches the criteria from Products 
  collection of shoppingcartDB
*/
const findProductsByQuery = (productsQuery, done) => {
  const filter = {};
  if (productsQuery && productsQuery.category) {
    filter.category = productsQuery.category;
  }
  if (productsQuery && productsQuery.name) {
    filter.productName = productsQuery.name;
  }

  ProductsModel.find(filter).lean().exec((err, results) => {
    if (err) return done(err);
    return done(null, results);
  });
};

/* 
  updateProductDetails should be a function that calls the findOneAndUpdate() 
  function on Products Model that fetches product by id from Products collection of shoppingcartDB and updates it
*/
const updateProductDetails = (productId, updateReq, done) => {
  ProductsModel.findOneAndUpdate(
    { productId },
    { $set: updateReq },
    { new: true }
  ).lean().exec((err, result) => {
    if (err) return done(err);
    return done(null, result);
  });
};


module.exports = {
  saveProduct,
  getProductById,
  findProductsByQuery,
  updateProductDetails
}