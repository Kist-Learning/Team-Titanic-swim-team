import productsServices from "../services/products.services.js"


     const createProduct = async(req,res)=>{
          try{
               const createdproduct = await productsServices.createProduct(req.body,req.user._id);

          res.json(createdproduct);

}catch(error){
     res.status(400).json({message:error.message});
}

}

     const getProducts = async(req,res)=>{
          try{
               const products = await productsServices.getProducts();

          res.json(products);

}catch(error){
     res.status(400).json({message:error.message});
}

}

const getBrands = async(req,res)=>{
          try{
               const products = await productsServices.getBrands();

          res.json(products);

}catch(error){
     res.status(400).json({message:error.message});
}

}
  const getProductById = async(req,res)=>{
          try{
               const product = await productsServices.getProductById(req.params.id);

          res.json(product);

}catch(error){
     res.status(400).json({message:error.message});
}

}
  const updateProduct = async(req,res)=>{
          try{
               const product = await productsServices.updateProduct(req.params.id,req.body,req.user._id,);

          res.json(product);

}catch(error){ 
     res.status(400).json({message:error.message});
}

}

  const deleteProduct = async(req,res)=>{
          try{
               const product = await productsServices.deleteProduct(req.params.id,);

          res.json(product);

}catch(error){ 
     res.status(400).json({message:error.message});
}

}



export default {createProduct , getProducts,getProductById,updateProduct,deleteProduct,getBrands}