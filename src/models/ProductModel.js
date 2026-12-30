import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema(
   {
    name: {
       type: String,
       required: true,
       trime: true,
    },
    description: {
       type: String,
       required: true,
       trime: true,
    },
    price: {
       type: Number,
       required: true,
       min: 0,
    },
    stock: {
       type: Number,
       required: true,
       min: 0,
    },
    imageUrl: {
       type: String,
       required: true,
    },
  }, 
  {timestamps: true} 
) 

export default mongoose.model('Product', ProductSchema)