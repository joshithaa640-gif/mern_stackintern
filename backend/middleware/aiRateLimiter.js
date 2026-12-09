import {rateLimit} from "express-rate-limit";
const aiRateLimiter=rateLimit({
    //time limit=1min
windowMs:1*60*1000,
//allow only 5 request
limit:5,
//send rate limit information in headers
standardHeaders:true,
//disable old headers
legacyHeaders:false,
//meassge after reaching the limit
message:{
    success:false,
    message:"Too many AI requests.Please try again later."
}
});
export default aiRateLimiter;