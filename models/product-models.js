//we connect the database in usemodel file so we don't need to connect again in this 

const productSchema = mongoose.Schema({
    image  :String,
    name : String,
    price : Number,
    discount:{
        type: Number,
        default  :0,
    },
    bgcolor: String,
    panelcolor: String,
    textcolor  : String,
});

module.exports = mongoose.model("product", productSchema);


