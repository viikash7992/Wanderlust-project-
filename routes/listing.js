const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const { isLoggedIn, isowner, validateListing } = require("../middleware.js");

const multer  = require('multer')
const {storage} = require("../cloudconfug.js");
const upload = multer({ storage })

const listingcontrollers = require("../controllers/listing.js")


router.get("/", wrapAsync(listingcontrollers.index));



router
    .route("/new")
    .get(isLoggedIn, listingcontrollers.renderNewForm)
    .post(isLoggedIn, upload.single("listing[image]") , validateListing, wrapAsync(listingcontrollers.submitNewForm));
    

router
    .route("/:id/edit")
    .get(isLoggedIn, isowner, wrapAsync(listingcontrollers.renderEditForm))
    .patch(isLoggedIn, isowner, upload.single("listing[image]") , validateListing, wrapAsync(listingcontrollers.submitEditForm));


router
    .route("/:id")
    .delete(isLoggedIn, isowner, wrapAsync(listingcontrollers.deleteListing))
    .get(wrapAsync(listingcontrollers.showListing));

    
module.exports = router;