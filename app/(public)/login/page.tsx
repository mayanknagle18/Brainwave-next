"use client";
import Link from "next/link";
import React, { useState } from "react";

const Login = () => {
  const [checkboxChecked, setCheckboxChecked] = useState(false);
  return (
    <div className="bw_main_component">
      <div className="bw_auth_main">
        <div className="bw_container">
          <div className="bw_auth_head">
            <h1>Login</h1>
            <h5>To get started, you need to sign in here.</h5>
          </div>
          <div className="bw_auth_block">
            <form action="">
              <div className="bw_label_input_wrap">
                <label className="bw_label">Email</label>
                <input type="email" className="bw_input" placeholder="Email" />
              </div>
              <div className="bw_label_input_wrap">
                <div className="bw_label_link_wrap">
                  <label className="bw_label">Password</label>
                  <Link href="/reset-password" className="bw_auth_link">Forgot password?</Link>
                </div>
                <input type="password" className="bw_input" placeholder="Password" />
              </div>
              <label className="bw_checkbox_container">Remember me
                <input type="checkbox" checked={checkboxChecked} onChange={(e) => setCheckboxChecked(e.target.checked)}/>
                <span className="bw_checkbox_checkmark"></span>
              </label>
              <div className="bw_auth_btnwrap">
                <button className="bw_btn bw_primary_btn">Sign In</button>
              </div>
            </form>
          </div>
          <div className="bw_auth_bottom">
            <h5>{`Don't have an account? `}<Link href="/sign-up" className="bw_auth_link">Create an account</Link></h5>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login;