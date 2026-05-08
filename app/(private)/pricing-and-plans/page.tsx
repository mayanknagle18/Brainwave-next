"use client";
import Image from "next/image";
import { Col, Row } from "react-bootstrap";
import RightWhiteArrowIcon from "@/src/images/icons/right-white-arrow-icon.svg";
import RightPrimaryArrowIcon from "@/src/images/icons/right-primary-arrow-icon.svg";
import CheckOurFeaturesIcon1 from "@/src/images/icons/check-our-features-icon1.svg";
import CheckOurFeaturesIcon2 from "@/src/images/icons/check-our-features-icon2.svg";
import CheckOurFeaturesIcon3 from "@/src/images/icons/check-our-features-icon3.svg";
import CheckOurFeaturesIcon4 from "@/src/images/icons/check-our-features-icon4.svg";
import CheckOurFeaturesIcon5 from "@/src/images/icons/check-our-features-icon5.svg";
import CheckOurFeaturesIcon6 from "@/src/images/icons/check-our-features-icon6.svg";

const PricingAndPlans = () => {
  return (
    <div className="bw_main_component">
        <section className="bw_pp_pricing_and_plans_sec">
            <div className="bw_container">
                <div className="bw_pp_pricing_and_plans_head">
                    <h1>Pricing & Plans</h1>
                    <h5>Pricing & Plans are designed to be simple, transparent, and flexible for every business size. Choose a plan that fits your needs and scale easily as your goals grow.</h5>
                </div>
                <div className="bw_pricing_and_plans_mon_year">
                    <div className="bw_pricing_and_plans_mon">
                        <h4>Monthly</h4>
                        <label className="bw_switch">
                            <input type="checkbox" />
                            <span className="bw_switch_slider bw_switch_round"></span>
                        </label>
                    </div>
                    <div className="bw_pricing_and_plans_yearly">
                        <h4>Yearly</h4>
                        <span className="bw_web_pp_badge">Save 25%</span>
                    </div>
                </div>
                <Row className="bw_cus_row">
                    <Col md={4} className="bw_cus_col">
                        <div className="bw_pricing_and_plans_card">
                            <span className="bw_pap_card_bdge">Starter</span>
                            <h3>$19<span className="bw_pap_card_month">/month</span></h3>
                            <h5>billed monthly</h5>
                            <ul>
                                <li className="bw_pap_card_checked"><span className="bw_pap_plans_ch"></span>Basic License</li>
                                <li className="bw_pap_card_checked"><span className="bw_pap_plans_ch"></span>5 Projects</li>
                                <li className="bw_pap_card_checked"><span className="bw_pap_plans_ch"></span>Community Support</li>
                                <li className="bw_pap_card_crossed"><span className="bw_pap_plans_cr"></span>Advanced Analytics</li>
                                <li className="bw_pap_card_crossed"><span className="bw_pap_plans_cr"></span>Priority Support</li>
                            </ul>
                            <button className="bw_btn bw_light_primary_btn">Start free trial
                                <Image src={RightPrimaryArrowIcon} alt="right-white-arrow-icon"/>
                            </button>
                            <h6>No credit card required</h6>
                        </div>
                    </Col>
                    <Col md={4} className="bw_cus_col">
                        <div className="bw_pricing_and_plans_card">
                            <span className="bw_pap_card_bdge">Standard</span>
                            <h3>$49<span className="bw_pap_card_month">/month</span></h3>
                            <h5>billed monthly</h5>
                            <ul>
                                <li className="bw_pap_card_checked"><span className="bw_pap_plans_ch"></span>Commercial License</li>
                                <li className="bw_pap_card_checked"><span className="bw_pap_plans_ch"></span>15 Projects</li>
                                <li className="bw_pap_card_checked"><span className="bw_pap_plans_ch"></span>Email Support</li>
                                <li className="bw_pap_card_crossed"><span className="bw_pap_plans_cr"></span>Basic Analytics</li>
                                <li className="bw_pap_card_crossed"><span className="bw_pap_plans_cr"></span>Dedicated Manager</li>
                            </ul>
                            <button className="bw_btn bw_primary_btn">Start free trial
                                <Image src={RightWhiteArrowIcon} alt="right-white-arrow-icon"/>
                            </button>
                            <h6>No credit card required</h6>
                        </div>
                    </Col>
                    <Col md={4} className="bw_cus_col">
                        <div className="bw_pricing_and_plans_card">
                            <span className="bw_pap_card_bdge">Starter</span>
                            <h3>$99<span className="bw_pap_card_month">/month</span></h3>
                            <h5>billed monthly</h5>
                            <ul>
                                <li className="bw_pap_card_checked"><span className="bw_pap_plans_ch"></span>Extended Commercial License</li>
                                <li className="bw_pap_card_checked"><span className="bw_pap_plans_ch"></span>Unlimited Projects</li>
                                <li className="bw_pap_card_checked"><span className="bw_pap_plans_ch"></span>Priority Support</li>
                                <li className="bw_pap_card_crossed"><span className="bw_pap_plans_cr"></span>Advanced Analytics</li>
                                <li className="bw_pap_card_crossed"><span className="bw_pap_plans_cr"></span>Dedicated Account Manager</li>
                            </ul>
                            <button className="bw_btn bw_light_primary_btn">Start free trial
                                <Image src={RightPrimaryArrowIcon} alt="right-white-arrow-icon"/>
                            </button>
                            <h6>No credit card required</h6>
                        </div>
                    </Col>
                </Row>
            </div>
        </section>
        {/* check our features */}
        <section className="bw_check_our_features_sec">
            <div className="bw_container">
                <div className="bw_check_our_features_cont">
                    <h2>Check our features</h2>
                    <h5>Check our features designed to simplify your workflow and boost productivity. From powerful tools to smart integrations, everything is built to help you work faster and better.</h5>
                </div>
                <Row>
                    <Col lg={4} md={6} className="bw_check_our_features_col">
                        <div className="bw_check_our_logo_card">
                            <div className="bw_check_our_logo_card_img">
                                <Image src={CheckOurFeaturesIcon1} alt="web-app-logo-icon1"/>
                            </div>
                            <div className="bw_check_our_logo_card_content">
                                <h5>Quick setup process</h5>
                                <p>Quick and hassle-free setup with minimal steps, so you can start working without delays.</p>
                            </div>
                        </div>
                    </Col>
                    <Col lg={4} md={6} className="bw_check_our_features_col">
                        <div className="bw_check_our_logo_card">
                            <div className="bw_check_our_logo_card_img">
                                <Image src={CheckOurFeaturesIcon2} alt="web-app-logo-icon2"/>
                            </div>
                            <div className="bw_check_our_logo_card_content">
                                <h5>Create custom orders</h5>
                                <p>Create custom orders tailored to your business requirements with complete flexibility and control.</p>
                            </div>
                        </div>
                    </Col>
                    <Col lg={4} md={6} className="bw_check_our_features_col">
                        <div className="bw_check_our_logo_card">
                            <div className="bw_check_our_logo_card_img">
                                <Image src={CheckOurFeaturesIcon3} alt="web-app-logo-icon3"/>
                            </div>
                            <div className="bw_check_our_logo_card_content">
                                <h5>Multiple coupons</h5>
                                <p>Manage multiple coupons effortlessly while maintaining clear visibility over all discounts.</p>
                            </div>
                        </div>
                    </Col>
                    <Col lg={4} md={6} className="bw_check_our_features_col">
                        <div className="bw_check_our_logo_card">
                            <div className="bw_check_our_logo_card_img">
                                <Image src={CheckOurFeaturesIcon4} alt="web-app-logo-icon4"/>
                            </div>
                            <div className="bw_check_our_logo_card_content">
                                <h5>Organize your campaigns</h5>
                                <p>Organize, launch, and manage your campaigns smoothly from one centralized dashboard.</p>
                            </div>
                        </div>
                    </Col>
                    <Col lg={4} md={6} className="bw_check_our_features_col">
                        <div className="bw_check_our_logo_card">
                            <div className="bw_check_our_logo_card_img">
                                <Image src={CheckOurFeaturesIcon5} alt="web-app-logo-icon5"/>
                            </div>
                            <div className="bw_check_our_logo_card_content">
                                <h5>Manage customers</h5>
                                <p>Manage customers efficiently with detailed insights, history, and streamlined workflows.</p>
                            </div>
                        </div>
                    </Col>
                    <Col lg={4} md={6} className="bw_check_our_features_col">
                        <div className="bw_check_our_logo_card">
                            <div className="bw_check_our_logo_card_img">
                                <Image src={CheckOurFeaturesIcon6} alt="web-app-logo-icon6"/>
                            </div>
                            <div className="bw_check_our_logo_card_content">
                                <h5>Track progress fast</h5>
                                <p>Track progress faster with real-time analytics and clear performance indicators.</p>
                            </div>
                        </div>
                    </Col>
                </Row>
            </div>
        </section>
    </div>
  )
}

export default PricingAndPlans