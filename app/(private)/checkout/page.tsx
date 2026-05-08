"use client";
import Link from 'next/link';
import Image from 'next/image';
import React, { useState } from 'react';
import CreditCardImg from "../../../src/images/thumbnails/credit-card-img.png";
import CardNumberCardImg from "../../../src/images/thumbnails/card-number-card-img.png";
import PinCodeIcon from "../../../src/images/icons/pin-code-icon.svg";
import PaypalCardImg from "../../../src/images/thumbnails/paypal-card-img.png";
import ProductItemImg from "../../../src/images/thumbnails/product-item-img2.png";
import CrossGrayIcon from "../../../src/images/icons/cross-gray-small-icon.svg";

const Checkout = () => {
    const [creditRadioChecked, setCreditRadioChecked] = useState(false);
    const [paypalRadioChecked, setPaypalRadioChecked] = useState(false);
  return (
    <div className="bw_main_component">
        <div className="bw_checkout_sec">
            <div className="bw_container">
                <div className="bw_checkout_head">
                    <h1>Checkout</h1>
                    <h5>2 Items on your cart</h5>
                </div>
                <div className="bw_checkout_cont">
                    <div className="bw_checkout_card">
                        <div className="bw_checkout_billing_wrap">
                            <div className="bw_checkout_billing_details">
                                <h4>Billing Details</h4>
                                <div className="bw_label_input_wrap">
                                    <label className="bw_label">First & Last Name</label>
                                    <input type="text" className="bw_input" placeholder="First & Last Name"/>
                                </div>
                                <div className="bw_label_input_wrap">
                                    <label className="bw_label">Email Address</label>
                                    <input type="email" className="bw_input" placeholder="Email Address"/>
                                </div>
                                <div className="bw_label_input_wrap">
                                    <label className="bw_label">Country</label>
                                    <div className="bw_select_wrap">
                                        <select name="" id="" className="bw_input bw_select">
                                            <option value="">Select Country</option>
                                            <option value="">United States</option>
                                            <option value="">United Kingdom</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="bw_label_input_main">
                                    <div className="bw_label_input_wrap">
                                        <label className="bw_label">City/State</label>
                                        <input type="text" className="bw_input" placeholder="City"/>
                                    </div>
                                    <div className="bw_label_input_wrap">
                                        <label className="bw_label">Zip/Postal Code</label>
                                        <input type="text" className="bw_input" placeholder="Zip Code"/>
                                    </div>
                                </div>
                            </div>
                            <div className="bw_checkout_payment_method">
                                <h4>Payment Method</h4>
                                <div className="bw_radio_block_wrap">
                                    <label className="bw_radio_container">Credit Cards
                                        <input type="radio" checked={creditRadioChecked} onChange={(e)=> setCreditRadioChecked(e.target.checked)} name="credit_radio"/>
                                        <span className="bw_radio_checkmark"></span>
                                    </label>
                                    <div className="bw_radio_block_img">
                                        <Image src={CreditCardImg} alt="credit card img"/>
                                    </div>
                                </div>
                                <div className="bw_label_input_wrap">
                                    <label className="bw_label">Card Number</label>
                                    <div className="bw_input_img_main">
                                        <input type="number" className="bw_input" placeholder="Card Number"/>
                                        <div className="bw_input_img_wrap">
                                            <Image src={CardNumberCardImg} alt="card number card img"/>
                                        </div>
                                    </div>
                                </div>
                                <div className="bw_label_input_main mb-2">
                                    <div className="bw_label_input_wrap">
                                        <label className="bw_label">Expire Date </label>
                                        <input type="number" className="bw_input" placeholder="Expire Date"/>
                                    </div>
                                    <div className="bw_label_input_wrap">
                                        <label className="bw_label">Security Code</label>
                                        <div className="bw_pin_input_main">
                                            <input type="number" className="bw_input" placeholder="Security Code"/>
                                            <div className="bw_pin_code_img_wrap">
                                                <Image src={PinCodeIcon} alt="pin code icon"/>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="bw_radio_block_wrap">
                                    <label className="bw_radio_container">Paypal
                                        <input type="radio" checked={paypalRadioChecked} onChange={(e)=> setPaypalRadioChecked(e.target.checked)} name="paypal_radio"/>
                                        <span className="bw_radio_checkmark"></span>
                                    </label>
                                    <div className="bw_paypal_card_img_wrap">
                                        <Image src={PaypalCardImg} alt="paypal card img"/>
                                    </div>
                                </div>
                                <div className="bw_agree_terms_and_condition"> 
                                    <h5>By clicking the button you agree the <Link className="bw_auth_link" href="/terms-and-condition">Terms and Conditions</Link></h5>
                                </div>
                                <div className="bw_payment_btn_wrap">
                                    <button className="bw_btn bw_primary_btn">Proceed to checkout</button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="bw_checkout_card bw_checkout_card_order">
                        <div className="bw_checkout_order_wrap">
                            <h6>Order Details</h6>
                            <div className="bw_checkout_order_list">
                                <h5>Total Items</h5>
                                <h5>02 items</h5>
                            </div>
                            <div className="bw_checkout_order_item">
                                <div className="bw_checkout_order_item_left">
                                    <div className="bw_checkout_order_item_img">
                                        <Image src={ProductItemImg} alt="card number card img"/>
                                    </div>
                                    <div className="bw_checkout_order_item_cont">
                                        <h5>Apple AirPods Pro</h5>
                                        <div className="bw_checkout_order_item_detail">
                                            <h6>2 items</h6>
                                            <h6 className="bw_checkout_order_high">$280</h6>
                                        </div>
                                    </div>
                                </div>
                                <button className="bw_checkout_order_btn">
                                    <Image src={CrossGrayIcon} alt="cross gray icon"/>
                                </button>
                            </div>
                            <div className="bw_checkout_order_item">
                                <div className="bw_checkout_order_item_left">
                                    <div className="bw_checkout_order_item_img">
                                        <Image src={ProductItemImg} alt="card number card img"/>
                                    </div>
                                    <div className="bw_checkout_order_item_cont">
                                        <h5>Apple AirPods Pro</h5>
                                        <div className="bw_checkout_order_item_detail">
                                            <h6>2 items</h6>
                                            <h6 className="bw_checkout_order_high">$280</h6>
                                        </div>
                                    </div>
                                </div>
                                <button className="bw_checkout_order_btn">
                                    <Image src={CrossGrayIcon} alt="cross gray icon"/>
                                </button>
                            </div>
                            <div className="bw_checkout_order_list">
                                <h5>Delivery Fee</h5>
                                <h5 className="bw_checkout_order_success">free</h5>
                            </div>
                            <div className="bw_checkout_order_total">
                                <h4>Delivery Fee</h4>
                                <h4>$580</h4>
                            </div>
                            <div className="bw_checkout_order_btn_wrap">
                                <button className="bw_btn bw_primary_btn">Proceed to checkout</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Checkout