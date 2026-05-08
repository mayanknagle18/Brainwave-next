"use client";

import Image from "next/image";
import callUsIcon from "../../../src/images/icons/call-us-icon.svg";
import emailUsIcon from "../../../src/images/icons/email-us-icon.svg";
import visitUsIcon from "../../../src/images/icons/visit-us-icon.svg";
import { Col, Row } from "react-bootstrap";

const ContactUs = () => {
  return (
    <div className="bw_main_component">
        <div className="bw_auth_main">
            <div className="bw_container">
                <div className="bw_contact_head">
                    <h1>Contact us</h1>
                    <h5>{`Have a question, need support, or want to work with us? We're here to help.
                        Reach out to our team and we'll get back to you as soon as possible.`}</h5>
                </div>
                <div className="bw_contact_details">
                    <div className="bw_contact_block">
                        <div className="bw_contact_block_img">
                            <Image src={callUsIcon} alt="call us icon"/>
                        </div>
                        <div className="bw_contact_block_cont">
                            <h4>Call us</h4>
                            <p>+1-940-394-2948 <br/> +1-389-385-3807</p>
                        </div>
                    </div>
                    <div className="bw_contact_block">
                        <div className="bw_contact_block_img">
                            <Image src={emailUsIcon} alt="email us icon"/>
                        </div>
                        <div className="bw_contact_block_cont">
                            <h4>Email us</h4>
                            <p>support@brainwave.io <br/> contact@brainwave.io</p>
                        </div>
                    </div>
                    <div className="bw_contact_block">
                        <div className="bw_contact_block_img">
                            <Image src={visitUsIcon} alt="visit us icon"/>
                        </div>
                        <div className="bw_contact_block_cont">
                            <h4>Visit us</h4>
                            <p>+1-940-394-2948 <br/>+1-389-385-3807</p>
                        </div>
                    </div>
                </div>
                <div className="bw_auth_block bw_contact_form">
                    <form action="">
                        <Row className="bw_cus_row">
                            <Col md={6} className="bw_cus_col"> 
                                <div className="bw_label_input_wrap">
                                    <label className="bw_label">First & Last Name</label>
                                    <input type="text" className="bw_input" placeholder="First & Last Name"/>
                                </div>
                            </Col>
                            <Col md={6} className="bw_cus_col"> 
                                <div className="bw_label_input_wrap">
                                    <label className="bw_label">Email</label>
                                    <input type="email" className="bw_input" placeholder="Email"/>
                                </div>
                            </Col>
                            <Col md={6} className="bw_cus_col"> 
                                <div className="bw_label_input_wrap">
                                    <label className="bw_label">Phone Number</label>
                                    <input type="text" className="bw_input" placeholder="Phone Number"/>
                                </div>
                            </Col>
                            <Col md={6} className="bw_cus_col"> 
                                <div className="bw_label_input_wrap">
                                    <label className="bw_label">Subject</label>
                                    <input type="text" className="bw_input" placeholder="Subject"/>
                                </div>
                            </Col>
                            <Col md={12} className="bw_cus_col"> 
                                <div className="bw_label_input_wrap">
                                    <label className="bw_label">Message</label>
                                    <input type="text" className="bw_input" placeholder="Message"/>
                                </div>
                            </Col>
                        </Row>
                        <div className="bw_contact_btn">
                            <button className="bw_btn bw_primary_btn">Send</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>
  )
}

export default ContactUs;