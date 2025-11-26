const mongoose = require('mongoose');
const studentSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{type:String,required:true},
    age:{type:Number,require:true}
});
const Student = mongoose.model('student',studentSchema);
module.exports=Student;