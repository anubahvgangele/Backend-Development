// import the fileUpload model (it is not used in this function yet)
const File = require("../model/fileUpload")

const cloudinary = require("cloudinary").v2;
const mongoose = require("mongoose");


// controller to upload a file and save it on the local server
exports.localFileUpload = (req,res) =>{
    try{
        // get the file sent by the client (the key name must be "file")
        const file = req.files.file;

        // print the file details, like name, size and type
        console.log("file ->",file);

        // create the path where the file will be saved:
        // __dirname  -> folder of this current file
        // Date.now() -> current time, used to make a different file name
        // split(".")[1] -> takes the text after the first dot as the extension
        let path = __dirname + "/files/" + Date.now() + `.${file.name.split(".")[1]}`;
        
        // move (save) the file to the path
        file.mv(path,(err) =>{
            // prints the error if saving fails (prints undefined or null if no error)
            console.log(err);
        })

        // send the success response to the client
        // note: this runs before the file has finished saving
        res.json({
            message:'file Uploaded Successfully',
            success: true
        })
    }
    catch(err){
        // runs if any error happens inside the try block
        console.log(err);
        console.log("File uploaded faild")
    }
}

function IsFormat(fileType,ImageFormat){
    console.log(ImageFormat.includes(fileType))
    return ImageFormat.includes(fileType);
    
}
async function uploadImage(imageUrl,Folder) {
    const result = await cloudinary.uploader.upload(imageUrl.tempFilePath, {
    folder: Folder
    });
    
    return result;
}


exports.imageUpload = async (req, res) => {
    try {
        // Request body se data nikalna
        const { name, tags, email } = req.body;

        // User ki bheji hui file nikalna
        const imageUrl = req.files.imageUrl;

        // File name se extension nikalna (jaise "photo.PNG" se "png")
        const fileFormat = imageUrl.name.split(".").pop().toLowerCase();

        // Sirf ye file types allowed hain
        const ImageFormat = ["jpg", "jpeg", "png"];

        // File type galat hai to error bhejna
        if (!IsFormat(fileFormat, ImageFormat)) {
            return res.status(400).json({
                success: false,
                message: "File not supported",
            });
        }

        // Cloudinary par upload karna
        const response = await uploadImage(imageUrl, "AnubhavCollection");
        console.log(response)

        // Database mein entry save karna
        await File.create({
            name,
            email,
            tags,
            imageUrl: response.secure_url, // uploaded image ka link
        });

        // Success response bhejna
        return res.status(200).json({
            success: true,
            message: "Image uploaded successfully",
            imageUrl: response.secure_url,
        });
    } catch (err) {
        // Koi bhi error aaye to yahan handle hoga
        console.error(err);
        return res.status(500).json({
            success: false,
            message: "Something went wrong",
        });
    }
};