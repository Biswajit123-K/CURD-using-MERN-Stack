const express = require("express");
const student = require('../model/student');

// here ../ is used for access outside file 

const router = express.Router();
try{
    router.post("/register",async(req,res)=>{
        const{name,email,age}=req.body;
        const Student = new student({name,email,age});
        await Student.save();
        // here students is the database
        res.status(201).json(Student);
    });
} 
catch(err){
console.log("Error Occoured",err); 
}


// retriving students
router.get("/getstudents",async(req,res)=>{
    try{
        const students = await student.find();
        res.json(students);

    }
    catch(err){
res.status(400).json({error:err.message});
    }
});
//retriving student by id
router.get('/getstudents/:id',async(req,res)=>{
try{
    const id = req.params.id;
    const students = await student.findById(id)
    if(!students){
 return res.status(404).json({error:"record not found"});
    }
    res.json(students);
       
   
}
 catch(err){
res.status(400).json({error:err.message});
    }
});

// update data
router.put("/updatestudents/:id",async(req,res)=>{
    try{
        const uid = req.params.id;
        const updates = req.body;
        const students = await student.findByIdAndUpdate(uid,updates);
      if(!students){
        return res.status(404).json({message:"record not found"});
      }
      res.status(200).json({message:"users updates successfully"});
    }
    catch(err){
res.status(500).json({error:err.message});
    }
});

// delete student data

router.delete('/deletdata/:id',async(req,res)=>{
try{
    const uid = req.params.id;

const students = await student.findByIdAndDelete(uid);
if(!students){
    return res.status(404).json({message:"User not found"});
}
res.status(200).json({message:"User deleted successfully"});
}
catch(err){
res.status(500).json({error:err.message});
}
});
    


module.exports = router;