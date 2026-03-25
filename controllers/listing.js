const Listing = require("../models/listing.js");

module.exports.index = async (req, res,next) => {
    const allListings = await Listing.find({});
    res.render("listings/index.ejs", { allListings });
}

module.exports.renderNewForm =  (req, res) => {  
    res.render("listings/new.ejs");
}


module.exports.submitNewForm = async (req, res) => {
    let url = req.file.path;
    let filename = req.file.filename;
    let newListing = new Listing(req.body.listing);
    newListing.owner = req.user._id; 
    newListing.image = {url , filename}
    await newListing.save();
    req.flash("success", "New Listing Created!");
    res.redirect("/listing");
}

module.exports.renderEditForm = async (req, res) => {
    let { id } = req.params;
    let listing = await Listing.findById(id);
    if(!listing){
        req.flash("error" , "the listing you are requesting for does not exist");
        return res.redirect("/listing");
    }

    let originalImageurl = listing.image.url;
    originalImageurl = originalImageurl.replace("/upload" , "/upload/w_300")
    res.render("listings/edit.ejs", { listing , originalImageurl });
}

module.exports.submitEditForm = async (req, res) => {

    if (!req.body || !req.body.listing) {
        throw new ExpressError(400, "Please send the correct request");
    }
    const { id } = req.params;
    let listing = await Listing.findByIdAndUpdate(
        id,
        req.body.listing,
        {
            runValidators: true, //  enforces schema rules
            new: true           //  returns updated document (good practice)
        },
    )
    
    if(typeof req.file !== "undefined"){
     let url = req.file.path;
    let filename = req.file.filename;
    listing.image = {url , filename}
    await listing.save();
    }

    req.flash("success" , "Listing edited seccessfuly");
    res.redirect(`/listing/${id}`);

}

module.exports.deleteListing = async (req, res) => {
    let { id } = req.params;
    await Listing.findByIdAndDelete(id);
    req.flash("success" , "Listing deleted!");
    res.redirect("/listing");
}

module.exports.showListing = async (req, res) => {
    let { id } = req.params;
    let listing = await Listing.findById(id).populate({path :"reviews" , populate : {path : "author"}}).populate("owner");
    if(!listing){
        req.flash("error" , "the listing you are requesting for does not exist");
        return res.redirect("/listing");
    }
    res.render("listings/show.ejs", { listing });
}