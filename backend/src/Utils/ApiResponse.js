class ApiRespose {
    constructor(
        statusCode,
        data,
        message = "success"
    ) {
        this.statusCode = statusCode;
        this.data = data;
        this.message =  message;
        
        //below one is an fixed value property 
        this.success = statusCode<400 //it will return an BOOLEAM VALUE
    }
}

export {ApiRespose};