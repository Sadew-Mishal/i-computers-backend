import Product from "../models/product.js";
import { isAdmin } from "./userController.js";

export async function createProduct(req, res) {

    console.log("1. Request received");

    if (!isAdmin(req)) {
        return res.status(403).json({
            message: "Access denied. Admin Only"
        });
    }

    console.log("2. Admin verified");

    try {

        const existingProduct = await Product.findOne({
            productId: req.body.productId
        });

        if (existingProduct) {
            return res.status(400).json({
                message: "Product with given productId already exists"
            });
        }

        const data = {
            productId: req.body.productId,
            name: req.body.name,
            description: req.body.description,
            altName: req.body.altName || [],
            price: req.body.price,
            labelPrice: req.body.labelPrice || req.body.price,
            category: req.body.category || "Others",
            images: req.body.images || [
                "/image/default-product-1.png",
                "/image/default-product-2.png"
            ],
            isVisible: req.body.isVisible ?? true,
            brand: req.body.brand || "Generic",
            model: req.body.model || "Standard"
        };

        const newProduct = new Product(data);

        await newProduct.save();

        console.log("3. Product saved successfully");

        return res.status(201).json({
            message: "Product created successfully",
            product: newProduct
        });

    } catch (error) {

        console.log("ERROR:", error.message);

        return res.status(500).json({
            message: "Product Creation Failed",
            error: error.message
        });
    }
}



export async function getProducts(req, res){
    try{

        if(isAdmin(req)){
            const products = await Product.find()
            res.status(200).json(products)
        }else{
            const products = await Product.find({ isVisible: true })
            res.status(200).json(products)
        }
    }catch(error){
        res.status(500).json({
            message : "Failed to fetch products",error : error
        })
    }
}

export async function deleteProduct(req, res){
    if(!isAdmin(req)){
        res.status(403).json({
            message : "Access denied. Admin Only"
        })
        return;
    }
    try{
        const productId = req.params.productId
        await Product.deleteOne({ productId: productId })
        res.status(200).json({
            message : "Product deleted successfully"
        })
    }catch(error){
        res.status(500).json({
            message : "Failed to delete product",error : error
        })
    }
}


export async function updateProduct(req, res){
    if(!isAdmin(req)){
        res.status(403).json({
            message : "Access denied. Admin Only"
        })
        return;
    }
    try{
        const productId = req.params.productId;

        const data = {};
        if(req.body.name == null) {
            res.status(400).json({
                message: "Product name is required"
            });
            return;
        }
        data.name = req.body.name;
        data.description = req.body.description;
        data.altName = req.body.altName || [];

        if(req.body.price == null) {
            res.status(400).json({
                message: "Product price is required"
            });
            return;
        }
        data.price = req.body.price;
        data.labelPrice = req.body.labelPrice || req.body.price;
        data.category = req.body.category || "Others";
        data.images = req.body.images || [
            "/image/default-product-1.png",
            "/image/default-product-2.png"
        ];
        data.isVisible = req.body.isVisible ?? true;
        data.brand = req.body.brand || "Generic";
        data.model = req.body.model || "Standard";

        await Product.updateOne({ productId: productId }, data);
        res.status(200).json({
            message : "Product updated successfully"
        })
    }catch(error){
        res.status(500).json({
            message : "Failed to update product",error : error
        })
    }
}


export async function getProductById(req, res) {
    try {
        const productId = req.params.productId;

        const product = await Product.findOne({
            productId: productId
        });

        if (product == null) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        if (!product.isVisible && !isAdmin(req)) {
            return res.status(403).json({
                message: "Access denied. Product is not visible"
            });
        }

        return res.status(200).json(product);

    } catch (error) {
        return res.status(500).json({
            message: "Failed to fetch product",
            error: error.message
        });
    }
}

export async function searchProducts(req, res){
}
