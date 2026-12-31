import Product from '../models/Product.js'



const getProducts = async()=>{
    return await Product.find();
};

const getProductById = async(id) =>{
    const product = await Product.findById(id)
    if(!product){
        throw{
            message:"product not found"
        }
    }
    return product;
}



const updateProduct = async(id,data,userId) =>{
    const product = await Product.findById(id)
    if(!product){
        throw{
            message:"product not found"
        }
    }    
    if(product.createdBy.toString() !== userId)
        throw{
    message:"access denied"
    }
    return await Product.findByIdAndUpdate(id,data,{new:true});
}

const deleteProduct = async(id,userId) =>{
    const product = await Product.findById(id)
    if(!product){
        throw{
            message:"product not found"
        }
    }
        if(product.createdBy.toString() !== userId)
        throw{
    message:"access denied"
    }
    await Product.findByIdAndDelete(id);

    return {message:"product deleted successfully"};
}


const createProduct = async(data,userId)=>{
return await Product.create({...data,createdBy:userId});
}

const getBrands = async()=>{
    return await Product.distinct("brand");
};
export default {createProduct ,getProducts,getProductById,updateProduct,deleteProduct,getBrands};