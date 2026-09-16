function getUser(id,callback){
    setTimeout(()=>{
        console.log("User Fetched");
        const user={
            id:1,
            username:"John Doe"
        }
        callback(null,user)
    },100)
}
function getProfile(userid,callback){
    setTimeout(()=>{
        console.log("Profile Fetched");
        const profile={
            username:"John Doe",;
           
        }
             callback(null,profile)
    },1000)
}
function getPosts(username,callback){
    setTimeout(()=>{
        console.log("Posts Fetched");
        const posts=["post1","post2","post3"]
        callback(null,posts)
    },1000)
}
getUser(1,(1,function(error,user)){
    if(error){
        console.error("Error in fetching user");
        return;
    }
     getProfile(user.id, function(error,profile){
        if(error){
            console.error("Error in fetching profile");
            return;
        }
        getPosts(user.username, function(error,posts){
            if(error){
                console.error("Error in fetching posts");
                return;
            }
            console.log("All Data Fetched");
            console.log(user,profile,posts);
        });
    });