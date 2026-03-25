const Listing = require("./models/listing.js");
const Review = require("./models/review.js");
const ExpressError = require("./utils/ExpressError.js");
const {listingSchema , reviewSchema} = require("./schema.js");



module.exports.isLoggedIn = (req ,res , next)=>{
    if(!req.isAuthenticated()){
        req.session.redirectUrl = req.originalUrl;
        req.flash("error" , "you must have logged in first");
       return  res.redirect("/login");
    }
    next();
}

module.exports.savedRedirectUrl = (req ,res , next)=>{
    if(req.session.redirectUrl){
        res.locals.redirectUrl = req.session.redirectUrl;
    }    
    next(); 
}

module.exports.isowner = async(req , res , next)=>{
    const { id } = req.params;
        const listing = await Listing.findById(id)
         if (!listing.owner.equals(req.user._id)) {
            req.flash("error" , "You are not the owner of the listing");
            return res.redirect(`/listing/${id}`);
        }
    next();
}


module.exports.validateListing = (req , res , next) =>{
   let { error } = listingSchema.validate(req.body);

   if(error){
      let errMsg = error.details.map(el => el.message).join(",");
      return next(new ExpressError(400 , errMsg));  // ⭐ FIX
   }
   next();
}

module.exports.validateReview = (req , res , next) =>{
    let { error } = reviewSchema.validate(req.body);
    if(error){
        return next(new ExpressError(400 , error.message));
    }
    next();
};


module.exports.isReviewAuthor = async(req , res , next)=>{
    const { id , reviewId } = req.params;
         const review = await Review.findById(reviewId);
        if(!review){
        req.flash("error" , "Review not found");
        return res.redirect("back");
    }
         if (!review.author.equals(req.user._id)) {
            req.flash("error" , "You are not the owner of the review");
            return res.redirect(`/listing/${id}`);
        }
    next();
}
