import express from 'express';
import Product  from '../models/Product.js';


const router = express.Router(); // creates a new router object

// Post /api/products (create a Product)
router.post('/', async (req, res) => { 

    try { 

        const product = new Product(req.body); // creates a new product instance
        await product.save(); // saves the product to the database
        res.status(201).json(product); // responds with the created product data

    } catch (err) { // if there is an error, responds with a 500 status code
        if (err.name === 'ValidationError') { // if there is a validation error, responds with a 400 status code
            return res.status(4000).json({message: err.message }); // responds with the error message
        }
        res.status(500).json({message: 'Server error'}); // if there is a server error, responds with a 500 status code
    }
});

// Get /api/products/:id (Read a single Product)
router.get('/:id', async (req, res) => { 

    try {
    const product = await Product.findById(req.params.id);// finds the product by id
    if (!product) { // if the product is not found, responds with a 404 status code
        return res.status(404).json({message: 'Product not found'});// responds with a 404 status code
        
    }
    // if the product is found, responds with the product object
    res.json(product); // responds with the product object
} catch (err) { // if there is an error, responds with a 500 status code
if (err.kind === 'ObjectId') {// if the id is invalid, responds with a 404 status code
    return res.status(404).json({message: 'Product not found'}); // responds with a 404 status code
}
res.status(500).json({message: 'Server error'});// if there is a server error, responds with a 500 status code
}
    
});

// Put /api/products/:id (Update a Product)
router.put('/:id', async (req, res) => { 
    try {
        const product = await Product.findByIdAndUpdate(req.params.id, req.body,  // finds the product by id and updates it
            {new: true, runValidators: true} // returns the updated product and runs validators
        );
        if (!product){ //if no product is found to update, responds with a 404 status code 
            return res.status(404).json({message: 'Product not found'}); // responds with a 404 status code
        }
        res.json(product); // if the product is found, responds with the updated product data using 
        //{new: true} option
     } catch (err) {  // if there is an error, responds with a 500 status code
        if (err.kind === 'ObjectId') { // if the id is invalid, responds with a 404 status code
            return res.status(404).json({message: 'Product not found'}); // responds with a 404 status code
            // if the product is not found, catch the error then respond with a 404 status code
        }
        res.status(500).json({message: 'Server error'}); // if there is a server error, responds with a 500 status code
     }
});

//delete /api/products/:id (delete a Product)
router.delete('/:id', async (req, res) => {  

    try { 
        const product = await Product.findbyIdAndDelete(req.params.id); // finds the product by id and deletes it
        if (!product) { // if no product is found to delete, responds with a 404  
            return res.status(404).json({message: 'Product not found'});
        }
        res.json({message: 'Product deleted successfully'}); // responds with a 200 status code
    } catch (err) {
        if (err.kind === 'ObjectId') { // if the id is invalid, responds with a 404 status code
            return res.status(404).json({message: 'Product not found'}); // responds with a 404 status code
        }
        res.status(500).json({message: 'Server error'}); // if there is a server error, responds with a 500 status code
    }

});

//Get /api/products (Read All Products with Advanced Quering)
router.get('/', async (req, res) => { 
    try {
        const filter = {}; // create an empty filter object
    if(req.query.category) { // if the category query parameter is provided
        filter.category = req.query.category; // add the category to the filter object
    }
    if (req.query.minPrice || req.query.MaxPrice) {// if the minPrice or maxPrice query parameter is provided
    filter.price = {}; // create an empty price object
    }

    if (req.query.minPrice){
        filter.price.$gte = req.query.minPrice; // add the minimum price to the filter object
    }
    if (req.query.maxPrice){
        filter.price.$lte = req.query.maxPrice; // add the maximum price to the filter object
    }

    let sort = {}; // create an empty sort object
    if (req.query.sortBy) {
        const [field, order] = req.query.sortBy.split('_'); // split the sortBy query parameter into field and order
        sort[field] = req.query.order === 'desc' ? -1 : 1; // set the sort order
    }
    const page = parseInt(req.query.page) || 1; // get the page number from the query parameter
    const limit = parseInt(req.query.limit) || 10; // get the limit from the query parameter
    const skip = (page -1) * limit; // calculate the skip value

    const products = await Product.find(filter).sort(sort).skip(skip).limit(limit); // find the products with the filter, sort them, skip the skip value and limit the limit value

    res.json(products); // respond with the products


    }  catch (err) {
        console.error('Get /api/products error:', err);
        res.status(500).json({message: 'Server error'}); // if there is a server error, responds with a 500 status code
    }
    });

    export default router; // export the router