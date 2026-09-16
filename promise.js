const promise =new Promise(resolve,reject) =>{
    let success = true;
    if(success){
        resolve({
            id:124589,
            username:"John Doe"
        })
    }else{
        reject({
            message:"Data not fetched",
            success:false
        })
    }
        const promise2 =new Promise(resolve,reject) =>{
    let success = true;
    if(success){
        resolve({
            username:"John Doe"
        })
    }       
    promise.then((user)=>{
        console.log("User Fetched");
        console.log(user);
        return promise2;
    })
    .catch((error)=>{
    
        console.error("Error in fetching user");
        console.error(error);
    }
}
promise.any([promise1, promise2])
.then(response)=``>{
    console.log("All Data Fetche");
    console.log(user,profile);
}
async Function getUser(){
    const user = wairt fetchUserdata()
    console.log(user),
}