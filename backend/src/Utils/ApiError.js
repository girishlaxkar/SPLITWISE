class ApiError extends Error {
  //- The built‑in Error class only gives you: message name stack
  constructor(statuscode,message = "something went wrong", errors = [],stack ="") {
    super(message);
    this.message = message;
    this.statuscode =statuscode,
    this.errors = errors;
    if (stack) {
      this.stack = stack;
    }else{
      Error.captureStackTrace(this,this.constructor);
    }
  }
}

export {ApiError};