import {asyncHandler} from '../utils/asyncHandler.js'
import {ApiError} from '../utils/ApiError.js'
import {ApiResponses} from '../utils/ApiResponses.js'
import {User} from '../models/user.model.js'
import jwt from 'jsonwebtoken'

const registerUser = (asyncHandler(async(req, res, next) => {
    //get details
    //checks all details
    //check if user exist?
    //if not, create into db
    //remove password and refresh roken from response
    //check if user created
    //return res
    const {role, username, fullName, email, phoneNumber, address, aadharCardNumber, password} = req.body;
    console.log(req.body);
    if ([role, username, fullName, email, phoneNumber, address, aadharCardNumber, password].some((field)=> field?.trim() === "" )){
        throw new ApiError(400, "All fields are required")
    }

    // console.log(role, username, fullName, email, phoneNumber, address, aadharCardNumber, password)

    const existedUser = await User.findOne({ $or: [{email}, {username}, {phoneNumber}] });

    // console.log(existedUser)

    if(existedUser){
        throw new ApiError(400, "User already exist")
    }

    const user = await User.create({
        role,
        username, 
        fullName, 
        email, 
        phoneNumber, 
        address, 
        aadharCardNumber, 
        password
    })

    const createdUser = await User.findById(user._id).select("-password -refreshToken")

    if(!createdUser){
        throw new ApiError(500, "Something went wrong while registering user")
    }

    return res
    .status(200)
    .json(
        new ApiResponses(
            200,
            createdUser,
            "User registered successfully"
        )
    )

}))

const generateAccessTokenAndRefreshToken = async (userid) => {
    const user = await User.findById(userid); 
    
    if (!user) {
        throw new ApiError(404, "User not found");
    }

    const accessToken = user.generateAccessToken()

    const refreshToken =  user.generateRefreshToken()

    // console.log("Before saving user:", user);
    user.refreshToken = refreshToken;
    await user.save({ validateBeforeSave: false });
    // console.log("After saving user:", user);

    return { accessToken, refreshToken };
}

const loginUser = asyncHandler(async (req, res) => {
    const { username, email, phoneNumber, password } = req.body;

    // 1. Validation
    if ([username, email, phoneNumber, password].some(field => field?.trim() === "")) {
        throw new ApiError(400, "All fields are required");
    }

    // 2. Find user
    const user = await User.findOne({ $or: [{ username }, { email }, { phoneNumber }] });
    if (!user) throw new ApiError(404, "User does not exist");

    // 3. Verify password
    const validPassword = await user.isPasswordCorrect(password);
    if (!validPassword) throw new ApiError(401, "Invalid credentials");

    // 4. Generate tokens
    const { accessToken, refreshToken } = await generateAccessTokenAndRefreshToken(user._id);

    // 5. Get user data (without sensitive fields)
    const loggedInUser = await User.findById(user._id).select("-password -refreshToken");

    // 6. Cookie options (production-safe)
    const cookieOptions = {
        httpOnly: true,
        secure: true, // Always HTTPS (Render/Vercel enforce this)
        sameSite: 'none',
        maxAge: 15 * 60 * 1000
    };

    // 7. Set cookies and respond
    return res
        .status(200)
        .cookie("accessToken", accessToken, cookieOptions)
        .cookie("refreshToken", refreshToken, cookieOptions)
        .json(
            new ApiResponses(
                200,
                {
                    user: loggedInUser,
                    accessToken: process.env.TOKEN_IN_JSON === 'true' ? accessToken : undefined,
                    refreshToken: process.env.TOKEN_IN_JSON === 'true' ? refreshToken : undefined
                },
                "Login successful"
            )
        );
});

const logoutUser = asyncHandler(async (req, res, next)=>{
    const user = await User.findByIdAndUpdate(
        req.user._id,
        {
            $set: {refreshToken: 1}
        },
        {
            new: true
        }
    )

    const options = {
        httpOnly: true,
        secure: true,
        sameSite: 'none',
        path: '/'
    }
        
    return res
    .status(200)
    .clearCookie("accessToken", options)
    .clearCookie("refreshToken", options)
    .json(new ApiResponses(200, user, "User logged out successfully"))
})


const updateAccessToken = asyncHandler(async (req, res) => {
    const incomingRefreshToken = req.cookies.refreshToken || req.body.refreshToken || req.header("Authorization")?.replace("Bearer ", "");

    if (!incomingRefreshToken) {
        throw new ApiError(401, "Refresh token is missing");
    }

    // console.log("Incoming refresh token:", incomingRefreshToken);

    try {
        const decoded = jwt.verify(incomingRefreshToken, process.env.REFRESH_TOKEN_SECRET);

        // console.log("Decoded token:", decoded);
        // console.log("Decoded token ID:", decoded?._id);
        if (!decoded?._id) {
            console.error("Decoded token is missing _id field");
            throw new ApiError(401, "Invalid refresh token");
        }

        const user = await User.findById(decoded?._id).select("-password");

        // console.log("User found in database:", user);
        if (!user) {
            console.error("No user found for the decoded token ID");
            throw new ApiError(401, "User not found");
        }

        if (incomingRefreshToken !== user?.refreshToken) {
            console.error("Refresh token mismatch. Incoming:", incomingRefreshToken, "Stored:", user?.refreshToken);
            throw new ApiError(401, "Refresh token does not match");
        }

        const { accessToken, refreshToken } = await generateAccessTokenAndRefreshToken(user._id);
        // console.log("Incoming refresh token:", incomingRefreshToken);
        // console.log("Decoded token:", decoded);
        // console.log("User found:", user);

        const options = {
            httpOnly: true,
            secure: true,
            sameSite: 'none',
            path: '/'
        };

        const optionsRT = {
            httpOnly: true,
            secure: true,
            sameSite: 'none',
            path: '/',
            maxAge: 15 * 24 * 60 * 60 * 1000 // 15 days
        };



        return res
            .status(200)
            .cookie("accessToken", accessToken, options)
            .cookie("refreshToken", refreshToken, optionsRT)
            .json(new ApiResponses(200, { accessToken, refreshToken }, "Access token updated successfully"));
    } catch (error) {
        console.error("Refresh token validation failed:", error);
        return res.status(401).json({ message: "Invalid or expired refresh token" });
    }
});

const updateUserPassword = asyncHandler(async (req, res)=>{
    const {oldPassword, newPassword} = req.body;
    const user = await User.findById(req.user?._id);
    const verifiedPassword = await user.isPasswordCorrect(oldPassword);
    if (!verifiedPassword){
        throw new ApiError(400, "Old password is incorrect")
    }

    user.password = newPassword;
    user.save({validateBeforeSave : false})

    return res
    .status(200)
    .json(new ApiResponses(200, {}, "Password updated successfully"))
})

const getCurrentUser = asyncHandler(async (req, res) => {
    try {
      const user = await User.findById(req.user?._id)
        .populate('incomingRequests.ownerId')
        .populate('incomingRequests.roomId')
        .lean()
        // .select("incomingRequests, id, fullName, gmail, role, username, fullName, email, phoneNumber, address, aadharCardNumber");
  
      return res
        .status(200)
        .json(new ApiResponses(200, user, "User found"));
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: "Server Error" });
    }
  });
  

const updateAccountDetails = asyncHandler(async (req, res)=> {
    const {
        username, 
        fullName, 
        email, 
        phoneNumber, 
        address, 
        aadharCardNumber, 
    } = req.body;

    if (!email || !username || !fullName || !phoneNumber || !address || !aadharCardNumber){
        throw new ApiError(400, "All fields are required")
    }

    const user = await User.findByIdAndUpdate(
        req.user?._id,
        {
            $set: {
                username, 
                fullName, 
                email, 
                phoneNumber, 
                address, 
                aadharCardNumber, 
            }
        },
        {
            new: true
        }
    ).select("-password")

    return res
    .status(200)
    .json(new ApiResponses(
        200,
        user,
        "Profile data updated successfully"
    ))
})

const searchUser = asyncHandler(async (req, res)=>{
    const {query} = req.query;

    const user= await User.find({
        $or: [
            {username: { $regex: query, $options: "i" } },
            {phoneNumber: { $regex: query, $options: "i" } },
            {email: { $regex: query, $options: "i" } },
           
        ],
        role:'tenant'
    }).select("_id username phoneNumber email role")

    return res
    .status(200)
    .json(new ApiResponses(
        200,
        user,
        "Profile data searched successfully"
    ))
})

export {
    registerUser, 
    loginUser, 
    logoutUser,
    updateAccessToken,
    updateUserPassword,
    getCurrentUser,
    updateAccountDetails,
    searchUser,
    
}