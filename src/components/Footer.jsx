"use client";

import Image from "next/image";
import Link from "next/link";
import RightPrimaryArrowIcon from "../images/icons/right-primary-arrow-icon.svg";
import RightWhiteArrowIcon from "../images/icons/right-white-arrow-icon.svg";
import DarkTwitterIcon from "../images/icons/twitter-dark-logo-icon.svg";
import DarkFacebookIcon from "../images/icons/facebook-dark-logo-icon.svg";
import DarkInstagramIcon from "../images/icons/instagram-dark-logo-icon.svg";
import DarkLinkedinIcon from "../images/icons/linkedin-dark-logo-icon.svg";

const Footer = () => {
    return ( 
        <footer className="bw_footer bw_subs_footer bw_white_bg_color">
            <div className="bw_container">
                <div className="bw_footer_top">
                    <div className="bw_footer_top_left">
                        <h3 className="bw_black_light_color">Build better landing page fast</h3>
                        <p className="bw_black_light_color">With lots of unique blocks, you can easily build a page without coding. Build your next landing page.</p>
                    </div>
                    <div className="bw_footer_top_right">
                        <button className="bw_btn bw_light_primary_btn">Lern more
                            <Image src={RightPrimaryArrowIcon} alt="right-primary-arrow-icon"/>
                        </button>
                        <button className="bw_btn bw_primary_btn">Get it now
                            <Image src={RightWhiteArrowIcon} alt="right-white-arrow-icon"/>
                        </button>
                    </div>
                </div>
                <div className="bw_footer_bottom">
                    <div className="bw_footer_bottom_left">
                        <h4 className="bw_black_light_color">Brainwave.io</h4>
                        <h6 className="bw_black_light_color">With lots of unique blocks, you can easily build a page without coding. Build your next landing page.</h6>
                        <ul className="bw_footer_social_wrap">
                            <li> 
                                <Link href="javascript:void(0);">
                                    <Image src={DarkTwitterIcon} alt="twitter-logo-icon"/>
                                </Link>
                            </li>
                            <li> 
                                <Link href="javascript:void(0);">
                                    <Image src={DarkFacebookIcon} alt="facebook-logo-icon"/>
                                </Link>
                            </li>
                            <li> 
                                <Link href="javascript:void(0);">
                                    <Image src={DarkInstagramIcon} alt="instagram-logo-icon"/>
                                </Link> 
                            </li>
                            <li> 
                                <Link href="javascript:void(0);">
                                    <Image src={DarkLinkedinIcon} alt="linkedin-logo-icon"/>
                                </Link> 
                            </li>
                        </ul>
                    </div>
                    <div className="bw_footer_bottom_right">
                        <div className="bw_footer_nav_linkscont">
                            <div className="bw_footer_nav_links_wrap">
                                <h5 className="bw_black_light_color">Company</h5>
                                <ul>
                                    <li> 
                                        <Link href="javascript:void(0);" className="bw_black_light_color">About us</Link>
                                    </li>
                                    <li> 
                                        <Link href="/contact-us" className="bw_black_light_color">Contact us</Link>
                                    </li>
                                    <li> 
                                        <Link href="javascript:void(0);" className="bw_black_light_color">Careers</Link>
                                    </li>
                                    <li> 
                                        <Link href="javascript:void(0);" className="bw_black_light_color">Press</Link>
                                    </li>
                                </ul>
                            </div>
                            <div className="bw_footer_nav_links_wrap">
                                <h5 className="bw_black_light_color">Product</h5>
                                <ul>
                                    <li> 
                                        <Link href="javascript:void(0);" className="bw_black_light_color">Features</Link>
                                    </li>
                                    <li> 
                                        <Link href="/pricing-and-plans" className="bw_black_light_color">Pricing</Link>
                                    </li>
                                    <li> 
                                        <Link href="javascript:void(0);" className="bw_black_light_color">News</Link>
                                    </li>
                                    <li> 
                                        <Link href="javascript:void(0);" className="bw_black_light_color">Help desk</Link>
                                    </li>
                                    <li> 
                                        <Link href="javascript:void(0);" className="bw_black_light_color">Support</Link>
                                    </li>
                                </ul>
                            </div>
                            <div className="bw_footer_nav_links_wrap">
                                <h5 className="bw_black_light_color">Services</h5>
                                <ul>
                                    <li> 
                                        <Link href="javascript:void(0);" className="bw_black_light_color">Digital Marketing</Link>
                                    </li>
                                    <li> 
                                        <Link href="javascript:void(0);" className="bw_black_light_color">Content Writing</Link>
                                    </li>
                                    <li> 
                                        <Link href="javascript:void(0);" className="bw_black_light_color">SEO for Business</Link>
                                    </li>
                                    <li> 
                                        <Link href="javascript:void(0);" className="bw_black_light_color">UI Design</Link>
                                    </li>
                                </ul>
                            </div>
                            <div className="bw_footer_nav_links_wrap">
                                <h5 className="bw_black_light_color">Legal</h5>
                                <ul>
                                    <li> 
                                        <Link href="javascript:void(0);" className="bw_black_light_color">Privacy Policy</Link>
                                    </li>
                                    <li>
                                        <Link href="/terms-and-condition" className="bw_black_light_color">Terms & Conditions</Link>
                                    </li>
                                    <li> 
                                        <Link href="javascript:void(0);" className="bw_black_light_color">Return Policy</Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer> 
    )
}

export default Footer