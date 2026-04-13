const express =  require('express');
const { count } = require('node:console');
const app = express();
app.use((req, res, next)=>{
    if(limiter.isAllowed(req.ip)){
        return next()
    }
    return res.status(429).send("Too Many Request")
});



app.get('/',(req,res)=>{
    console.log('Server Hit!!',count);
    res.send('Hello World');
})


function RateLimiter(req, res, next){
    console.log('Rate Limit');
    next()
}


app.listen(3000,()=>{
    console.log('Server Running on http:localhost:3000');
})


// userID here means IP Address

class Rate_Limiter{
    limit;
    windowMS;     
    map;
    constructor(limit, windowMS){
        this.limit = limit;
        this.windowMS = windowMS;
        this.map = new Map();
    }
    isAllowed(userID){

        const now = Date.now()
        if(!this.map.has(userID)){
            this.map.set(userID,{
                count:1,
                startTime: now
            })
            return true;
        }
        const userData = this.map.get(userID)
        if( now-userData.startTime > this.windowMS ){
            userData.count = 1;
            userData.startTime = now;
            return true;
        } 

        //Limit Check 

        if( userData.count > this.limit){
            return false;
        }
        userData.count++;
        return true;
    }
}

const limiter =new Rate_Limiter(3, 10000)