const User = require("../models/user.js");

module.exports.renderSignupForm = (req , res)=>{
    res.render("user/signup.ejs");
}

module.exports.submitSignupForm = async (req , res)=>{
    try{
       let {username , email , password} = req.body;
    let newuser = new User({email , username});

    let resisterUser = await User.register(newuser , password);
    req.login(resisterUser , (err)=>{
        if(err) return next(err);
        req.flash("success" , "welcome to wonderlust");
        res.redirect("/listing");
    })
    }
    catch(e){
        req.flash("error" , e.message);
        res.redirect("/signup");
    }
 }

 module.exports.renderLoginForm = (req ,res)=>{
    res.render("user/login.ejs");
 }


 module.exports.submitLoginForm =  (req , res)=>{
      req.flash("success" , "Welcome back to WenderLust!");
      res.redirect(res.locals.redirectUrl || "/listing"); 
}

module.exports.logoutUser =  (req , res)=>{
    req.logout((err)=>{
        if(err) return next(err);

        req.flash("success" , "you have been logged out !!");
        res.redirect("/listing");
    })
 }