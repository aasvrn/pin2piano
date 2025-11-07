const { v4: uuidv4 } = require("uuid");
const UsersModel = require("./users.entity");

/* 
  saveUser should be a function that calls the save() function on Users Model 
  to persist user data in MongoDB Users collection of shoppingcartDB
*/
const saveUser = (userReq, done) => {
  const doc = new UsersModel({
    userId: uuidv4(),
    userName: userReq.userName,
    email: userReq.email,
    ordersPlaced: userReq.ordersPlaced,
    tags: userReq.tags,
    description: userReq.description,
    updatedBy: 'SYSTEM'
  });

  doc.save((err, savedUser) => {
    if (err) return done(err);
    return done(null, savedUser);
  });
};

/* 
  findUsers should be a function that calls the find() function on Users Model 
  to fetch all documents from Users collection of shoppingcartDB
*/
const findUsers = (done) => {
  UsersModel.find({}).lean().exec((err, results) => {
    if (err) return done(err);
    return done(null, results);
  });
};

/* 
  getUserByEmail should be a function that calls the findOne() function on Users Model 
  to fetch User document from Users collection of shoppingcartDB,
  containing data of Users for given email
*/
const getUserByEmail = (email, done) => {
  UsersModel.findOne({ email }).lean().exec((err, result) => {
    if (err) return done(err);
    return done(null, result);
  });
};

/* 
  getUserById should be a function that calls the findOne() function on Users Model 
  to fetch User document from Users collection of shoppingcartDB,
  containing data of Users for given userId
*/
const getUserById = (userId, done) => {
  UsersModel.findOne({ userId }).lean().exec((err, result) => {
    if (err) return done(err);
    return done(null, result);
  });
};

/* 
  updateUserDetails should be a function that calls the findOneAndUpdate() 
  function on Users Model that fetches user by id from Products collection of shoppingcartDB and updates it
*/
const updateUserDetails = (userId, updateReq, done) => {
  UsersModel.findOneAndUpdate(
    { userId },
    { $set: updateReq },
    { new: true }
  ).lean().exec((err, result) => {
    if (err) return done(err);
    return done(null, result);
  });
};

module.exports = {
  saveUser,
  findUsers,
  getUserByEmail,
  updateUserDetails,
  getUserById
}