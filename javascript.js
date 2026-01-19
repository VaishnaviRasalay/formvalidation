// /let form = document.getElementsByClassName('signup')[0]

// form.addEventListener('submit', function (e) {
//     e.preventDefault()

//     // NAME
//     let nameInput = document.getElementById('name')
//     let name = nameInput.value.trim()
//     let nameerror = document.getElementById('nameError')

//     nameerror.innerHTML = ''
//     nameInput.style.border = '1px solid #ccc'

//     if (name === '') {
//         nameerror.innerHTML = 'name is required'
//         nameInput.style.border = '1px solid red'
//         return
//     } else if (!/^[A-Za-z ]+$/.test(name)) {
//         nameerror.innerHTML = 'name contains only alphabets'
//         nameInput.style.border = '1px solid red'
//         return
//     }

//     // EMAIL
//     let emailInput = document.getElementById('email')
//     let email = emailInput.value.trim()
//     let emailerror = document.getElementById('emailError')

//     emailerror.innerHTML = ''
//     emailInput.style.border = '1px solid #ccc'

//     if (email === '') {
//         emailerror.innerHTML = 'email is required'
//         emailInput.style.border = '1px solid red'
//         return
//     } else if (!/^[a-z0-9_]+@[a-z]+\.com$/.test(email)) {
//         emailerror.innerHTML = 'enter the email correctly'
//         emailInput.style.border = '1px solid red'
//         return
//     }

//     // PHONE
//     let pnoInput = document.getElementById('pno')
//     let pno = pnoInput.value.trim()
//     let pnoerror = document.getElementById('pnoError')

//     pnoerror.innerHTML = ''
//     pnoInput.style.border = '1px solid #ccc'

//     if (pno === '') {
//         pnoerror.innerHTML = 'phone number required'
//         pnoInput.style.border = '1px solid red'
//         return
//     } else if (!/^[0-9]{10}$/.test(pno)) {
//         pnoerror.innerHTML = 'enter phone number correctly'
//         pnoInput.style.border = '1px solid red'
//         return
//     }

//     // PASSWORD
//     if (checkpassword()) {
//         alert('form submitted successfully')
//         form.reset()
//     }
// })

























let body=document.getElementsByTagName('body')[0]
let form=document.getElementsByClassName('signup')[0]

form.addEventListener('submit',function(e){
    e.preventDefault();
    let name=document.getElementById('name').value.trim()
    let nameerror=document.getElementById('nameError')
    let nameborder=document.getElementById('name')
    
    nameborder.style.border='none'
    nameerror.innerHTML=''
     if(name===''){
        nameerror.innerHTML='name is required'
        nameborder.style.border="1px solid red"

                    return;
    }
   else if(!/^[A-Za-z ]+$/.test(name)){
        nameerror.innerHTML="name contains only alphabets "
        nameborder.style.border="1px solid red"
        return;
    }
    
    
    let email=document.getElementById('email').value.trim()
    let emailerror=document.getElementById('emailError');
    let emailborder=document.getElementById('email')
    emailborder.style.border='none'
    emailerror.innerHTML=''
    if(email===''){
       emailerror.innerHTML="email is required"
       emailborder.style.border="1px solid red"
        return;
    }
    
    else if(!/^[a-z0-9_]+@[a-z]+\.com$/.test(email))
    {
        emailerror.innerHTML="enter the email correctly"
         emailborder.style.border="1px solid red"
        return;
    }
    
    let pno=document.getElementById('pno').value.trim()
    let pnoerror=document.getElementById('pnoError')
    let pborder=document.getElementById('pno')
    pborder.style.border='none'
    pnoerror.innerHTML=''
     if(pno===''){
        pnoerror.innerHTML="phone number required"
        pborder.style.border="1px solid red"
        return;
    }
    else if(!/^[0-9]{10}$/.test(pno)){
        pnoerror.innerHTML="enter phone number correctly"
         pborder.style.border="1px solid red"
        return;
    }
   

    // checkpassword()
    if(checkpassword()){
        let submit=document.getElementById('submiting')
        submit.innerHTML="ThankYou"
        form.reset()
    }
    
   
})

function checkpassword() {
    let passwordInput = document.getElementById('password')
    let cpasswordInput = document.getElementById('cpassword')

    let password = passwordInput.value.trim()
    let cpassword = cpasswordInput.value.trim()

    let passworderror = document.getElementById('passwordError')

    // reset
    passworderror.innerHTML = ''
    passwordInput.style.border = 'none'
    cpasswordInput.style.border = 'none'

    if (password === '' || cpassword === '') {
        passworderror.innerHTML = "password required"
        passwordInput.style.border = "1px solid red"
        cpasswordInput.style.border = "1px solid red"
        return false
    }

    else if (!/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[$#*@_])[A-Za-z\d$#*@_]{6,}$/.test(password)) {
        passworderror.innerHTML = "password should contain letters, numbers & special symbols"
        passwordInput.style.border = "1px solid red"
        return false
    }

    else if (password !== cpassword) {
        passworderror.innerHTML = "password mismatched"
        cpasswordInput.style.border = "1px solid red"
        return false
    }

    return true
}









 
// function checkpassword(){
//      let password=document.getElementById('password').value//input
// let cpassword=document.getElementById('cpassword').value//cinput
// let passworderror=document.getElementById('passwordError')//passdiv
//  let cborder=document.getElementById('cpasswordError')//cpasserrore
// passworderror.innerHTML=''
//         if(password===''|| cpassword===''){
//            passworderror.innerHTML="password required"
//             password.style.border = "1px solid red"
// cpassword.style.border = "1px solid red"

//             return false;
            
//         }
//         else if(!/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[$#*@_])[A-Za-z\d$#*@_]{6,}$/.test(password)){
//            passworderror.innerHTML="password should conatins letters numbers and special symbols"
//            password.style.border="1px solid red"
//            return false;
//         }
//     else if(password!=cpassword){
//         passworderror.innerHTML="password mismatched"
//        cpassword.style.border="1px solid red"
//         return false;
//     }
//    return true;
    
// }
