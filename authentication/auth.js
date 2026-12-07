const passport = require("passport");
const localStrategy = require("passport-local").Strategy;
const studentModel = require("../model/student");

const JWTstrategy = require("passport-jwt").Strategy;
const ExtractJwt = require("passport-jwt").ExtractJwt;

passport.use(
    new JWTstrategy(
        {
            secretOrKey:process.env.JWT_SECRET,
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken()
        },
        async (token, done) => {
            try {
               return done(null, token.student);
            } catch (error) {
               return done(error, false);
            }
        }
    )
);

passport.use("signup", new localStrategy({
    usernameField: "email",
    passwordField: "password",
    passReqToCallback: true
},
async (req, email, password, done) => {
    try {
        const {
            firstName,
            lastName,
            dateofBirth,
            department
        } = req.body;

        const student = await studentModel.create({
            firstName,
            lastName,
            dateofBirth,
            department,
            email,
            password
        });

        return done(null, student);

    } catch (error) {
        return done(error);
    }
}));

passport.use("login", new localStrategy({
    usernameField :"email",
    passwordField : "password"
},
async (email,password,done) => {
   try {
   const student = await studentModel.findOne({email});
    if(!student){
        return done(null, false, {message: "user not found"});
    }
    const validate = await student.isValidPassword(password);

    if(!validate) {
        return done(null, false,{message:"wrong password"});
    }
    return done(null, student);
   } catch (error) {
       return done(error);
   } 
}
));
