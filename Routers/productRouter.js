import express from "express";
import {
    createProduct,
    getProducts,
    deleteProduct,
    updateProduct,
    getProductById
} from "../controllers/productController.js";

const productRouter = express.Router();

productRouter.post("/", createProduct);
productRouter.get("/", getProducts);
productRouter.delete("/:productId", deleteProduct);
productRouter.put("/:productId", updateProduct);
productRouter.get("/:productId", getProductById);
productRouter.get("/trending", (req, res)=>{
    res.json({
        message : "Trending Products"
    })
});


export default productRouter;