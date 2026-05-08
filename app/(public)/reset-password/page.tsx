"use client";
import Link from "next/link";

const ResetPassword = () => {
  return (
    <div className="bw_main_component">
       <div className="bw_auth_main">
        <div className="bw_container">
          <div className="bw_auth_head">
            <h1>Reset Password</h1>
            <h5>Enter your email to get reset link</h5>
          </div>
          <div className="bw_auth_block">
            <form action="">
              <div className="bw_label_input_wrap">
                <label className="bw_label">Email</label>
                <input type="email" className="bw_input" placeholder="Email" />
              </div> 
              <div className="bw_auth_btnwrap">
                <button className="bw_btn bw_primary_btn">Send Reset Link</button>
              </div>
            </form>
          </div>
          <div className="bw_auth_bottom">
            <h5>{`Rememered the password? `}<Link href="/login" className="bw_auth_link">Sign in now</Link></h5>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ResetPassword