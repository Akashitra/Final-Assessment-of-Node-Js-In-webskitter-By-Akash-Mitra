const express =require("express");
const router = express.Router();
const AdminController =require("../Controller/AdminController");
const upload = require("../Helper/ImageUpload")
router.get('/',AdminController.dashboard);
router.get('/categories',AdminController.all_categories);

// routes/categoryRoutes.js
router.get('/categories/add',AdminController.add_categoryform);
router.post('/categories/add',AdminController.add_category);

router.get('/categories/delete/:id',AdminController.isDeleted_category);

router.get('/categories/edit/:id',AdminController.Edit_CategoryForm);
router.post('/categories/edit/:id',AdminController.Edit_category);

router.get('/products',AdminController.all_products)

router.get('/products/add', AdminController.AddproductForm);
router.post('/products/add', upload.single('image'), AdminController.Addproduct);

router.get('/products/edit/:id',AdminController.Editproductform)
router.post('/products/edit/:id',upload.single('image'),AdminController.Editproduct)


router.post('/products/delete/:id',AdminController.Delete_product)
module.exports  =router;