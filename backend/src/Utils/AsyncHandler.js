// asyncHandler wraps async route functions to catch errors automatically  
// It resolves the handler’s promise and forwards rejections to Express via next(err)  
// This avoids writing try/catch in every async route (e.g., MongoDB operations)
const asyncHandler = (reqHandler)=>{
    return(req,res,next)=>{
        Promise.resolve(reqHandler(req,res,next))
        .catch(err=>next(err))
    }
}

export {asyncHandler};