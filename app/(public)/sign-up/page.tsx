"use client";
import Link from "next/link";
import { useState } from "react";

const SignUp = () => {
    const [checkboxChecked, setCheckboxChecked] = useState(false);
    return (
        <div className="bw_main_component">
            <div className="bw_auth_main">
                <div className="bw_container">
                    <div className="bw_auth_head">
                        <h1>Sign up</h1>
                        <h5>To get started, you need to sign up here.</h5>
                    </div>
                    <div className="bw_auth_block">
                        <form action="">
                            <div className="bw_label_input_wrap">
                                <label className="bw_label">First & Last Name</label>
                                <input type="text" className="bw_input" placeholder="First & Last Name" />
                            </div>
                            <div className="bw_label_input_wrap">
                                <label className="bw_label">Email</label>
                                <input type="email" className="bw_input" placeholder="Email" />
                            </div>
                            <div className="bw_label_input_wrap">
                                <div className="bw_label_link_wrap">
                                    <label className="bw_label">Password</label> 
                                </div>
                                <input type="password" className="bw_input" placeholder="Password" />
                            </div>
                            <div className="bw_label_input_wrap">
                                <div className="bw_label_link_wrap">
                                    <label className="bw_label">Confirm Password</label> 
                                </div>
                                <input type="password" className="bw_input" placeholder="Confirm Password" />
                            </div>
                            <label className="bw_checkbox_container">I agree to the Terms & Conditions
                                <input type="checkbox" checked={checkboxChecked} onChange={(e) => setCheckboxChecked(e.target.checked)}/>
                                <span className="bw_checkbox_checkmark"></span>
                            </label>
                            <div className="bw_auth_btnwrap">
                                <button className="bw_btn bw_primary_btn">Create an account</button>
                            </div>
                        </form>
                    </div>
                    <div className="bw_auth_bottom">
                        <h5>{`Already have an account? `}<Link href="/login" className="bw_auth_link">Sign in now</Link></h5>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default SignUp