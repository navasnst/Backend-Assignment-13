const express=require("express")
const Product=require("../model/Product")
const bcrypt=require("bcryptjs")
const router=express.Router()



router.post("/addProduct",async(req,res)=>{
    try{
        const {name,price,quantity}=req.body
        if(!name||!price||!quantity){
            return res.status(400).json({message:"Name, price and quantity are required."})
        }
        const product= new Product({name,price,quantity})
        await product.save()

        const productObj=product.toObject()
        res.status(200).json(productObj)

    }catch(error){
        console.error(error)

        if(error.code===11000){
            return res.status(400).json({message:"Product already exist"})
        }
         res.status(500).json({message:"Server error"})
    }
})


router.get("/",async(req,res)=>{
    try {
        const products=await Product.find()

        return res.status(200).json(products)

    } catch (error) {
        console.log(error)
        res.status(500).json({message:"Server error"})
    }
})


router.get("/:id",async(req,res)=>{
    try {
        const product= await Product.findById(req.params.id)

        if(!product){
            return res.status(404).json({message:"Product not found."})
        }
        return res.status(200).json(product)

    } catch (error) {
        console.log(error)
        return res.status(500).json({message:"Server error."})
    }
})


router.put("/:id",async(req,res)=>{
    try {
        const {name,price,quantity}=req.body
        const update=await Product.findByIdAndUpdate(req.params.id,{name,price,quantity})

        if(!update){
            return res.status(404).json({message:"Product not found."})
        }
        return res.status(200).json(update)

    } catch (error) {
        console.log(error)
        res.status(500).json({message:"Server error."})
    }
})


router.delete("/:id",async(req,res)=>{
    try {
        const remove= await Product.findByIdAndDelete(req.params.id)

        return res.status(200).json({message:"Product deleted successfully."})

    } catch (error) {
        console.log(error)
       return res.status(500).json({message:"Server error!"})
    }
})




module.exports=router