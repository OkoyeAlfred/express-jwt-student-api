const studentModel = require("../model/student");

module.exports.getAll = async (req,res) => {
    try {
        const student = await studentModel.find();
        res.status(200).json({
            message:"Students in the database",
            data:student
        });
    } catch (error) {
        res.status(500).send(error)
        console.log(error);
        
    }
}

module.exports.getOne = async (req,res) => {
    try {
       const studentId = req.user._id;

       const student = await studentModel.findById(studentId);
       
       if(!student){
        return res.status(404).json({
            message:"Student not found"
        });
       }  
       res.status(200).json({
        message:"Student found successfully",
        data:student
       });
    } catch (error) {
           res.status(500).send(error)
        console.log(error);
    }
}

module.exports.UpdateById = async (req,res) => {
    const studentId = req.user._id;
    try {
         const student = await studentModel.findByIdAndUpdate(studentId,req.body,
            {new:true, runValidators:true});
         if(!student){
        return res.status(404).json({
            message:"Student Not Found"
        });
    } res.status(200).json({
            message:"Student updated Successfully",
            data:student
        });
    }catch (error) {
        res.status(500).send(error)
        console.log(error);
    }
}

module.exports.DeleteById = async (req,res) => {
    const studentId = req.user._id;
    try {
         const student = await studentModel.findByIdAndDelete(studentId);
       if(!student){
        return res.status(404).json({
            message:"Student not found"
        });
    }
         res.status(200).json({
            message:"Student deleted successfully"
        }); 
    } catch (error) {
       res.status(500).send(error);
       console.log(error);
        
    }
}