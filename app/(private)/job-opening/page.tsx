"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Col, Row } from "react-bootstrap";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import JobOpeningImageBg from "../../../src/images/background/job-opening-img-bg.jpg";
import WhiteRightTriangleIcon from "../../../src/images/icons/white-right-triangle-icon.svg";
import PersonalGrowthIcon from "../../../src/images/icons/personal-growth-icon.svg";
import CompetitiveSalaryIcon from "../../../src/images/icons/competitive-salary-icon.svg";
import CasualDressCodeIcon from "../../../src/images/icons/casual-dress-code-icon.svg";
import UnlimitedTimeOffIcon from "../../../src/images/icons/unlimited-time-off-icon.svg";
import YearlyBonusesIcon from "../../../src/images/icons/yearly-bonuses-icon.svg";
import GlobalCommunityIcon from "../../../src/images/icons/global-community-icon.svg";
import RightGrayArrowIcon from "../../../src/images/icons/right-gray-arrow-icon.svg";

const JobOpening = () => {
  const [showWorkModal, setShowWorkModal] = useState(false);
  const workModalClose = () => setShowWorkModal(false);
  const workModalShow = () => setShowWorkModal(true);

  useEffect(() => {
    document.body.classList.toggle(
        "bw_hiw_modal_open",
        showWorkModal
    );
    return () => {
        document.body.classList.remove("bw_hiw_modal_open");
    };
  }, [showWorkModal]);

  return (
    <div className="bw_main_component">
        {/* Job Opening */}
        <section className="bw_job_openings_sec">
            <div className="bw_container">
            <div className="bw_job_openings_head">
                <h1>Join at Grayic</h1>
                <h5>
                By accessing and placing an order with UXTheme, you confirm that you
                are in agreement with and bound by the terms and conditions
                </h5>
            </div>
            </div>
            <div className="bw_job_openings_video_wrap">
            <div className="bw_job_openings_video_img">
                <Image src={JobOpeningImageBg} alt="Job opening background" width={1920} height={800} priority />
            </div>
            <Button onClick={workModalShow} className="bw_how_does_it_work_videobtn">
                <Image src={WhiteRightTriangleIcon} alt="Play video" width={24} height={24} />
            </Button>
            </div>
        </section>
        {/* why you should join us */}
        <section className="why_you_should_join_us_sec">
            <div className="bw_container">
                <div className="why_you_should_join_us_head">
                    <h2>Why you should join us?</h2>
                    <h5>Join a team that values innovation, collaboration, and growth. Work on impactful projects while advancing your skills and career.</h5>
                </div>
                <div className="why_you_should_join_us_cardwrap">
                    <Row>
                        <Col lg={4} md={6}>
                            <div className="wysjoin_us_card">
                                <div className="wysjoin_us_card_img">
                                    <Image src={PersonalGrowthIcon} alt="personal-growth-icon" width={40} height={40} />
                                </div>
                                <div className="wysjoin_us_card_cont">
                                    <h4>Personal growth</h4>
                                    <p>Enhance your skills and unlock your full potential. We invest in your growth every step of the way.</p>
                                </div>
                            </div>
                        </Col>
                        <Col lg={4} md={6}>
                            <div className="wysjoin_us_card">
                                <div className="wysjoin_us_card_img">
                                    <Image src={CompetitiveSalaryIcon} alt="competitive-salary-icon" width={40} height={40} />
                                </div>
                                <div className="wysjoin_us_card_cont">
                                    <h4>Competitive salary</h4>
                                    <p>Earn a salary that matches your expertise and impact. We believe great work deserves great pay.</p>
                                </div>
                            </div>
                        </Col>
                        <Col lg={4} md={6}>
                            <div className="wysjoin_us_card">
                                <div className="wysjoin_us_card_img">
                                    <Image src={CasualDressCodeIcon} alt="casual-dress-code-icon" width={40} height={40} />
                                </div>
                                <div className="wysjoin_us_card_cont">
                                    <h4>Casual dress code</h4>
                                    <p>No suits, no stress—just comfortable workdays. Focus on your work, not your outfit.</p>
                                </div>
                            </div>
                        </Col>
                        <Col lg={4} md={6}>
                            <div className="wysjoin_us_card">
                                <div className="wysjoin_us_card_img">
                                    <Image src={UnlimitedTimeOffIcon} alt="unlimited-time-off-icon" width={40} height={40} />
                                </div>
                                <div className="wysjoin_us_card_cont">
                                    <h4>Unlimited time off</h4>
                                    <p>Take the time you need, when you need it. We believe balance leads to better work.</p>
                                </div>
                            </div>
                        </Col>
                        <Col lg={4} md={6}>
                            <div className="wysjoin_us_card">
                                <div className="wysjoin_us_card_img">
                                    <Image src={YearlyBonusesIcon} alt="yearly-bonuses-icon" width={40} height={40} />
                                </div>
                                <div className="wysjoin_us_card_cont">
                                    <h4>Yearly bonuses</h4>
                                    <p>{`Get rewarded for the impact you make each year. Your hard work doesn't go unnoticed.`}</p>
                                </div>
                            </div>
                        </Col>
                        <Col lg={4} md={6}>
                            <div className="wysjoin_us_card">
                                <div className="wysjoin_us_card_img">
                                    <Image src={GlobalCommunityIcon} alt="global-community-icon" width={40} height={40} />
                                </div>
                                <div className="wysjoin_us_card_cont">
                                    <h4>Global community</h4>
                                    <p>Join a team without borders. Different cultures, one shared vision.</p>
                                </div>
                            </div>
                        </Col>
                    </Row>
                </div>
            </div>
        </section>
        {/* current job opening */}
        <section className="bw_current_job_openings_sec">
            <div className="bw_container">
                <div className="bw_current_job_openings_head">
                    <h2>Current job openings</h2>
                </div>
                <div className="bw_current_job_opening_cardwrap">
                    <div className="bw_current_job_opening_card">
                        <div className="bw_current_job_opening_details">
                            <h4>Account Manager</h4>
                            <p>Full Time, New York</p>
                        </div>
                        <div className="bw_current_job_opening_img">
                            <Image src={RightGrayArrowIcon} alt="right-gray-arrow-icon" />
                        </div>
                    </div>
                    <div className="bw_current_job_opening_card">
                        <div className="bw_current_job_opening_details">
                            <h4>Full Stack Developer</h4>
                            <p>Full Time, Remote</p>
                        </div>
                        <div className="bw_current_job_opening_img">
                            <Image src={RightGrayArrowIcon} alt="right-gray-arrow-icon" />
                        </div>
                    </div>
                    <div className="bw_current_job_opening_card">
                        <div className="bw_current_job_opening_details">
                            <h4>Senior Project Manager</h4>
                            <p>Full Time, New York</p>
                        </div>
                        <div className="bw_current_job_opening_img">
                            <Image src={RightGrayArrowIcon} alt="right-gray-arrow-icon" />
                        </div>
                    </div>
                    <div className="bw_current_job_opening_card">
                        <div className="bw_current_job_opening_details">
                            <h4>UX Designer</h4>
                            <p>Full Time, Remote</p>
                        </div>
                        <div className="bw_current_job_opening_img">
                            <Image src={RightGrayArrowIcon} alt="right-gray-arrow-icon" />
                        </div>
                    </div>
                    <div className="bw_current_job_opening_card">
                        <div className="bw_current_job_opening_details">
                            <h4>Software Engineer</h4>
                            <p>Full Time, Remote</p>
                        </div>
                        <div className="bw_current_job_opening_img">
                            <Image src={RightGrayArrowIcon} alt="right-gray-arrow-icon" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
        {/* Modal */}
        <Modal show={showWorkModal} onHide={workModalClose} centered className="bw_how_it_work_modal">
            <Modal.Header closeButton />
            <Modal.Body>
            <div className="bw_modal_video_wrap">
                <video src="/videos/dummy-video.mp4" className="bw_modal_video" controls />
            </div>
            </Modal.Body>
        </Modal>
    </div>
  );
};

export default JobOpening;
