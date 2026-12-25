// import the fileUpload model (it is not used in this function yet)
const fileUpload = require("../model/fileUpload")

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