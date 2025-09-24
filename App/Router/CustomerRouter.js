const express =require("express");
const router = express.Router();
const CustomerController = require("../Controller/CustomerController")

router.get('/',CustomerController.Display_all_products);
router.get('/products/detail/:id',CustomerController.product_detailsbyId);
module.exports  =router;