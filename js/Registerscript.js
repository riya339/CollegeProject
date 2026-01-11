$(document).ready(function(){
    // get email data
    $("#email").keyup(function(){
  
       let emaildata = $("#email").val();
       console.log(emaildata)
       //regx pattern of prefect email id
        let regexEmail = /^[a-zA-Z0-9._+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
        if(emaildata==""){
          $("#errorEmail").html("<font color='red' >Email required </font>")
        } 
        else if(regexEmail.test(emaildata))
          {
           $("#errorEmail").html("<font color='#92eaa5' > valid email </font>")
          }
          else{
           $("#errorEmail").html("<font color='red'> invalid email </font>")
          }
    })
    
   $("#phone").keyup(function(){
  
    let Phonedata = $("#phone").val();
    //regx pattern of phone no
     let regexPhone = /^\(?([0-9]{3})\)?[-.●]?([0-9]{3})[-.●]?([0-9]{4})$/
     if(Phonedata==""){
      $("#errorPhone").html("<font color='red' >Phone no. required </font>")
    } 
     else if(regexPhone.test(Phonedata))
       {
        $("#errorPhone").html("<font color='#92eaa5' > valid phone no. </font>")
       }
       else{
        $("##errorPhone").html("<font color='red'> phone no. should be 10 digit</font>")
       }
  })
  $("#password").keyup(function(){

    let Passwordata = $("#password").val();
  
    //regx pattern of prefect password
     let regexPassword = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#^()_+=\-])[A-Za-z\d@$!%*?&#^()_+=\-]{8,}$/
     if(Passwordata==""){
      $("#errorPassword").html("<font color='red' >Password required </font>")
    } 
     if(regexPassword.test(Passwordata))
       {
        $("#errorPassword").html("<font color='#92eaa5' > valid password </font>")
       }
       else{
        $("##errorPassword").html("<font color='red'> invalid password</font>")
       }
 })
  
  })