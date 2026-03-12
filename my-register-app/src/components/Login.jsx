import InputField from "./InputField"
import SocialContainer from "./SocialContainer"

function Login(){

  return(

    <div className="login-container">
      <h2 className="form-title">Login page</h2>
    <SocialContainer />
       <p className="separator"><span>OR</span></p>



<form action="#" method="post" className="login-form">
 <InputField  type="email" placeholder="Email Address" icon="mail"/>
  <InputField type="password" placeholder="Password" icon="lock"/>
 

    <p className="link-pass-reset"><a href="#" >Forgot Password</a></p>

      <button type='button' class="login-button" >Log in</button>
    <p className="signup-link" onClick={onSwitchToRegister}>Don't have an account? <a href="#">Sign Up</a></p>

  
    
</form>

</div>
)

}
export default Login