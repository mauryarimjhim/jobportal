//here we will start writing our bussines logic 
export const register = async (req, res) => {
    try {
        const { fullname, email, phoneno, role } = req.body;

        if (!fullname || !email || !phoneno || !role)
        {
            return res.status(400).json(
             {
                message: "Something is missing",
                success: false
            });
        }
        let user =await user.findOne({email});
        if(user)
        {
            return res.status(400).json({
                message: "User already exists with this email",
                success: false,
        }
        )
       };
       //bcrypt is a library used for password encryption.
       //bcrypt.hash() Function that converts plain password → hashed password
        const hashedPassword =await bcrypt.hash(password,10);//It converts the user's password into a secure encrypted form before saving it in the database
        //10 here is the salt rounds,How many times the password should be processed (mixed + encrypted) before creating the final hash.Think of it like encryption strength level
        await   user.create({
            fullname,
            email,  
            phoneno,
            role,
            password: hashedPassword
     });
        return res.status(201).json({
            message: "User registered successfully",
            success: true
        });
    }
    catch(error) 
    {
        console.log("Error in register controller", error);
    }
}

export const login =async (req,res)=>{
    try{
        const {email,password,role}=req.body;
        if(!email || !password || !role)
     {
        return res.status(400).json({
            message:'Something is missing',
            success:false
        });
     };
     const user =await user.findOne({email});
     if(!user)
     {
        return res.status(400).json({
            message:'User not found with this email',
            success:false
        })
     }
     const isPasswordMatch =await bcrypt.compare(password, user.password);
     if(!isPasswordMatch)
     {
        return res.status(400).json({
            message:'Incorrect password',
            success:false
        })
     };
     //check role is correct or not 
     if(role!= user.role)
     {
        return res.status(400).json({
            message:"Incorret role  selected",
             success:false
        })
     };

     //jwt  authentication  -it creates a JWT token after successful login 
     //it means user login is verified -> creats a digital indentity card .
     //we need token as http is stateless protocol,so we need something to remember who logged in , which user is sending request ..jwt tokem solves this 
     const tokennData={
        userId:user._id,

     }
     const token= await jwt.sign(
        tokennData,
        process.env.SECRET_KEY,
        {expiresIn:"1d"}
    );

     user={
        id:user._id,
        fullname:user.fullname,
        email:user.email,
        phoneno:user.phoneno,
        role:user.role,
        profile:user.profile
     }
    return res.status(200).cookie(
        "token",
        token,
        {maxAge:1*24*60*60*1000,httpOnly:true,sameSite:'strict'})
        .json({ 
        message:`Welcome back ${user.fullname}`,
        success:true,
      })
    }

 catch(error){
    console.log( error);
 }
}
export const logout=async (req,res)=>{
    try{
        return res.status(200).cookie("token","",{maxAge:0}).json({
            message:"Logged out successfully",
            success:true
        })
    }
    catch(error){
        console.log(error);
    }
}