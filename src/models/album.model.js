const mongoose = require('mongoose');

const albumSchema = new mongoose.Schema({
   title:{
    type:string,
    required: true
   },
   uri:{
    type: String,
    required: true                
    
   },
    artist:{
        Type: mongoose.Schema.Types.ObjectId,
        ref: 'Artist',
        required: true
    }
})
const albumModel = mongoose.model("album", albumSchema)

module.exports = albumModel;