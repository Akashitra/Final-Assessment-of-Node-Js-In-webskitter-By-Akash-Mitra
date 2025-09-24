
const product =require("../Model/ProductModel");
const category = require("../Model/CategoryModel");
const { mongo, default: mongoose } = require("mongoose");
class CustomerController{
/*
Customer Portal (/)
1. Homepage
 Display all products
 Filter by category
 Search by keyword (product name or description)
2. Product Detail Page
 Accessible at /product/:slug or /product/:id
 Show:
 Product name
 Category Name
 Full description
 Image
*/
async Display_all_products(req,res){
    try {

    const details = await product.aggregate([
      {$match:{isDeleted:false}},
       {
        $lookup:{
          from:"categories",
          foreignField:"_id",
          localField:"categoryId",
          as:"category"
        }
      },
      {
        $unwind:"$category"
      },
      {
        $project:{
          _id:1,
          name:1,
          description:1,
          slug:1,
          image:1,
          CategoryName:"$category.name"
        }
      }
    ]);
   
    
    res.render("display_all_products", {
      title: "All Products",
      details
    });

  } catch (error) {
    res.status(500).json({
      Message: "Internal Server Error",
      Error: error.message
    });
  }
}


async product_detailsbyId(req,res){
  try{
    const id = req.params.id;
    category
     const details = await product.aggregate([
      {$match:{_id:new mongoose.Types.ObjectId(id)}},
      
      {
        $lookup:{
          from:"categories",
          foreignField:"_id",
          localField:"categoryId",
          as:"category"
        }
      },
      {
        $unwind:"$category"
      },
      {
        $project:{
          _id:0,
          name:1,
          description:1,
          slug:1,
          image:1,
          CategoryName:"$category.name",
        }
      }
     ]);

     res.render("ViewDetailsCustomer",{
      details
     })
  }
  catch (error) {
    res.status(500).json({
      Message: "Internal Server Error",
      Error: error.message
    });
  }
}
}
module.exports = new CustomerController