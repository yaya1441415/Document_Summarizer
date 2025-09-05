const axios = require("axios")
const User = require('../models/User');
const express = require("express") 
const multer = require('multer')
const mammoth = require('mammoth');
const router = express.Router();
const storage = multer.memoryStorage();
const upload = multer({storage})



async function summarise(text){
    try{
        const response = await axios.post("http://127.0.0.1:8000/summarize",
            {text,}
        )
        
        return response.data.summary;

    }catch(err){
        console.error("Summarization failed:", err.message);
        return null;
    }
}

router.post("/Summary", upload.single('doc') ,async(req, res)=>{
    if(!req.file) return res,status(400).send('No file uploaded');

    try{
        const result = await mammoth.extractRawText({buffer: req.file.buffer});
        const text = result.value;


        const summary = await summarise(text);
        
        res.json({summary});

    }catch(error){
        res.status(500).json({error: 'Failed to read .docx file'})
    }
})




router.post("/Profile", async (req, res)=>{
    try{
        const summary = req.body.text;
        const _id = req.body._id;
        console.log(_id)
        const user = await User.findById(_id)
        if(!user){
            
            return res.status(404).json({error: "User Not Found"});

        }
        console.log(summary)

        user.summaries.push(summary)
        user.save()

        res.status(200).json({message:"Summary added successfully"})
    }catch(error){
         console.error("Error saving summary:", error);
        res.status(500).json({ error: "Server error" });
    }



})


router.get("/profile/:id", async (req, res) =>{
    try{

        const user = await User.findById(req.params.id);
        if(!user) return res.status(404).json({error: "User not Found"});
        console.log("kkk")

        res.json({summaries: user.summaries});
    }catch(err){
        console.error("Error fetching summaries", err);
        res.status(500).json({ error: "Server error" });
    }
})

module.exports = router;
