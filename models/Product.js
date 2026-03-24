import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
    name: { // product name
        type: String, // product name is a string
        required: [true, 'Product name is required'] // product name is required
    },
    description:{ // product description
        type: String, // product description is a string
        required:[true, 'Product description is required'], // product description is required
    },
    price:{ // product price
        type: Number, // product price is a number
        required:[true, 'Product price is required'], // product price is required
        min:[0.01, 'Price must be greater than 0'], // product price must be greater than 0
    },
    category:{
        type: String,
        required: [true, 'Product category is required'],
    }, 
    inStock:{ // product in stock
        type:Boolean, // product in stock is a boolean
        default: true, // product in stock defaults to true
    },
    tags: { // product tags
        type:[String], // product tags is an array of strings
        default:[], // product tags defaults to an empty array
    },
    createdAt: { // product created at
        type: Date, // product created at is a date
        default: Date.now, // product created at defaults to current date
    }
});

export default mongoose.model('Product', productSchema); // export the product model