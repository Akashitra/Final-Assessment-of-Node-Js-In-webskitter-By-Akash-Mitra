const { json } = require("stream/consumers");
const category = require("../Model/CategoryModel");
const product = require("../Model/ProductModel");
const fs = require("fs");
const path = require("path");
const slugify = require("slugify");
const { name } = require("ejs");


/***Inputvalidation**/
const AddInputValidation = require("../InputValidation/AddProductValidation");
const EditInputValidation = require("../InputValidation/EditProductValidation"); 
const { error } = require("console");
/**InputValidation***/ 




/**Process of unlink**/
const removefile = (filepath) => {
    const fullpath = path.join(__dirname, '..', '..', filepath)
    fs.unlink(filepath, (error, _) => {
        if (error) {
            console.log("Error occured: ", error);

        }
        else
            console.log("File removed..");

    })
}
/**Process of unlink**/ 

class AdminController {
    /*************Category*************/ 
    async add_categoryform(req,res){
           try {
    res.render('add_category');
  } catch (error) {
    res.status(500).json({
      Message: "Internal Server Error",
      Error: error.message
    });
}
    } 

   async add_category(req,res){
    try{
             const {name} = req.body;
              const product_added = await category.create({
                name:name,
                slug:slugify(name)
              });
              await product_added.save();
              res.redirect('/admin/categories');
    }
    catch(error){
        res.status(500),json({
            Message:"Internal Server Error",
            Error:error.message
        })
    }
   }


   async Edit_CategoryForm(req,res){
     try {
    const id = req.params.id;
    const categoryData = await category.findById(id);

    if (!categoryData) {
      return res.status(404).json({ Message: "No such ID found..." });
    }

    res.render('edit_category', { category: categoryData });
  } catch (error) {
    res.status(500).json({
      Message: "Internal Server Error",
      Error: error.message
    });
  }

   }

   async Edit_category(req,res){
    try{
                 const id= req.params.id;
                 const {name} = req.body;
          const idexists = await category.findById(id);
          if(!idexists){
            return res.status(404).json({
                Message:"No such Id found....."
            })
          }
          const edit_category = await category.findByIdAndUpdate(id,{
            name:name,
            slug:slugify(name)
          });

          res.redirect('/admin/categories')
    }
    catch(error){
        res.status(500),json({
            Message:"Internal Server Error",
            Error:error.message
        })
    }
   }

async isDeleted_category(req,res){
    try{
        const id = req.params.id;
        const idexist = await category.findById(id);
        if(!idexist){
            return res.status(404).json({
                Message:"Category not found..."
            })
        }
        idexist.isDeleted = true;
        await idexist.save();
        res.redirect('/admin/categories');
    }
     catch(error){
        res.status(500),json({
            Message:"Internal Server Error",
            Error:error.message
        })
    }
}
 
  
  async all_categories(req,res){
   try {
    const all_category = await category.aggregate([
      { $match: { isDeleted: false } },
      {
        $project: {
          _id: 1,
          name: 1,
          slug: 1
        }
      }
    ]);

    res.render("categories", { all_category });
  } catch (error) {
    res.status(500).json({
      Message: "Internal Server Error",
      Error: error.message
    });
  }
  }
   /*************Category*************/


/***************Products**********************/ 
 async dashboard(req,res){
   try {
    const total_category = await category.countDocuments();
    const total_product = await product.countDocuments();
    
    req.flash(success_msg,"Welcome")
    res.render("admindashboard", {
      total_category,
      total_product
    });
  } catch (error) {
    res.status(500).json({
      Message: "Internal Server Error",
      Error: error.message
    });
  }
  }

   async all_products(req,res){
    try {
    const all_products = await product.aggregate([
    {
           $match:{
            isDeleted:false
           }
      },
      {
        $lookup: {
          from: "categories",
          localField: "categoryId",
          foreignField: "_id",
          as: "category"
        }
      },
      { $unwind: "$category" },
      {
        $group: {
          _id: { name: "$category.name" },
          All_products: {
            $push: {
                _id:"$_id",
                isDeleted:1,
              product_name: "$name",
              description: "$description",
              image: "$image"
            }
          }
        }
      },
     
      {
        $project: {
          Category_Name: "$_id.name",
          All_products: 1,
          _id: 0
        }
      }
    ]);

    res.render("all_products", { all_products }); 
  } catch (error) {
    res.status(500).json({
      Message: "Internal Server Error",
      Error: error.message
    });
  }
  }

async AddproductForm(req,res){
     try {
    const categories = await category.find({ isDeleted: false });
    res.render("add_products", { categories });
  } catch (error) {
    res.status(500).json({
      Message: "Internal Server Error",
      Error: error.message
    });
  }
  }

  async Addproduct(req,res){
     const filepath = req.file?.path;

  try {
    req.body.image = filepath;

    const { error, value } = AddInputValidation.validate(req.body);

    if (error) {
      if (filepath) removefile(filepath);
      return res.status(400).json({
        Message: "Validation Failed",
        Error: error.details
      });
    }

    const categoryExists = await category.findById(value.categoryId);
    if (!categoryExists) {
      if (filepath) removefile(filepath);
      return res.status(404).json({ Message: "Category not found" });
    }

    const AddProduct = await product.create({
      name: value.name,
      description: value.description,
      image: value.image,
      categoryId: value.categoryId,
      slug: slugify(value.name)
    });

    res.redirect("/admin/products");
  } catch (error) {
    if (filepath) removefile(filepath);
    res.status(500).json({
      Message: "Internal Server Error",
      Error: error.message
    });
  }
  }

  async Editproduct(req,res){
    const filepath = req.file?.path;
  try {
    const id = req.params.id; // product ID
    const { name,description } = req.body;

    const idexists = await product.findById(id);
    if (!idexists) {
      return res.status(404).json({
        Message: "Product not found...",
      });
    }

    // Include image path in validation object
    const dataToValidate = {
      name,
      description,
      image: filepath || idexists.image // Use existing image if not replaced
    };

    const { error, value } = EditInputValidation.validate(dataToValidate);
    if (error) {
      if (filepath) removefile(filepath); // Clean new uploaded file only if exists
      return res.status(400).json({
        Message: "Validation Error",
        Error: error.details,
      });
    }

    // Remove old image if a new one is uploaded
    if (filepath) {
      removefile(idexists.image);
    }

    // Update
    const update_product = await product.findByIdAndUpdate(
      id,
      {
        name:value.name,
        description: value.description,
        image: value.image,
      },
      { new: true }
    );

    res.redirect("/admin/products");
  } catch (error) {
    if (filepath) removefile(filepath);
    res.status(500).json({
      Message: "Internal Server Error",
      Error: error.message,
    });
  }
  }

    async Editproductform(req,res){
   try {
    const id = req.params.id;
    const productData = await product.findById(id);

    if (!productData) {
      return res.status(404).render("error_page", {
        message: "Product not found"
      });
    }

    res.render("editproduct", {
      product: productData
    });
  } catch (error) {
    res.status(500).render("error_page", {
      message: "Internal Server Error",
      error: error.message
    });
  }
  }


  async Delete_product(req,res){
    try{
          const id = req.params.id;
          const idexist = await product.findById(id);
          if(!idexist){
            return res.status(404).json({
                Message:"No such id found......"
            })
          }
           idexist.isDeleted = true;
           await idexist.save();
           res.redirect('/admin/products')
    }
    catch (error) {
    res.status(500).json({
      Message: "Internal Server Error",
      Error: error.message
    });
  }
  }

  async login(req,res){
    try{

    }
    catch(error){
       res.status(500).json({
      Message: "Internal Server Error",
      Error: error.message
    });
    }
  }
   /***************Products**********************/   
     
}
module.exports = new AdminController;