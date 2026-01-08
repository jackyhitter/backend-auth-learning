import { ApiResponse } from "../utils/apiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
// const healthCheck = async(req, res, next)=>{
//     try {
//         const user = await getUserData();
//         res
//         .status(200)
//         .json(new ApiResponse(200, {message:"server is running "}))
//     } catch (err) {
//         next(err)
//     }
// };

const healthCheck = asyncHandler(async (req, res) => {
  res.status(200).json(new ApiResponse(200, { message: "server is running" }));
});

export { healthCheck };
