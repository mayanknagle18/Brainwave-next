"use client";
import { useEffect, useState } from 'react';
import Link from "next/link";
import Image from "next/image";
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import AppStoreImg from "../images/thumbnails/app-store-img.png";
import GooglePlayImg from "../images/thumbnails/play-store-img.png";
import CollaborateTeamImg1 from "../images/thumbnails/collaborate-with-img1.png";
import CollaborateTeamImg2 from "../images/thumbnails/collaborate-with-img2.png";
import CollaborateTeamImg3 from "../images/thumbnails/collaborate-with-img3.png";
import CollaborateTeamImg4 from "../images/thumbnails/collaborate-with-img4.png";
import CollaborateTeamImg5 from "../images/thumbnails/collaborate-with-img5.png";
import CollaborateTeamImg6 from "../images/thumbnails/collaborate-with-img6.png";
import CollaborateTeamImg7 from "../images/thumbnails/collaborate-with-img7.png";
import CollaborateTeamImg8 from "../images/thumbnails/collaborate-with-img8.png";
import CollaborateTeamDotImg from "../images/thumbnails/collaborate-with-dot-img.png";
import OrganizeRemoteTeamImg from "../images/thumbnails/organize-remote-team-img.png";
import HowDoesItWorkVideoImg from "../images/thumbnails/how-does-it-work-img.png";
import RightTriangleIcon from "../images/icons/right-triangle-icon.svg"; 
import HowDoesItWorkDotsImg from "../images/thumbnails/how-it-work-dots-img.png";
import WemadeThisAppImg1 from "../images/icons/we-made-this-app-icon1.svg";
import WemadeThisAppImg2 from "../images/icons/we-made-this-app-icon2.svg";
import WemadeThisAppImg3 from "../images/icons/we-made-this-app-icon3.svg";
import WemadeThisAppImg4 from "../images/icons/we-made-this-app-icon4.svg";
import WemadeThisAppImg5 from "../images/icons/we-made-this-app-icon5.svg";
import WemadeThisAppImg6 from "../images/icons/we-made-this-app-icon6.svg";
import RemoteTeamImg1 from "../images/thumbnails/remote-team-img1.png";
import RemoteTeamImg2 from "../images/thumbnails/remote-team-img2.png";
import RemoteTeamImg3 from "../images/thumbnails/remote-team-img3.png";
import RightArrowIcon from "../images/icons/right-green-arrow-icon.svg";
import PricingPlansGreenDots from "../images/thumbnails/pricing-plans-green-dots.png";

const MainComponent = () => {
    const [showWorkModal, setShowWorkModal] = useState(false);
    const workModalClose = () => setShowWorkModal(false);
    const workModalShow = () => setShowWorkModal(true);

    useEffect(() => {
        if (showWorkModal) {
            document.body.classList.add("bw_hiw_modal_open");
        } else {
            document.body.classList.remove("bw_hiw_modal_open");
        }
        return () => {
            document.body.classList.remove("bw_hiw_modal_open");
        };
    }, [showWorkModal]);

  return (
    <div className="bw_main_component">
        {/* banner */}
        <section className="bw_banner">
            <div className="bw_container">
                <div className="bw_banner_content">
                    <h1>Manage your remote team work</h1>
                    <h5>{`Manage your remote team's work seamlessly from one place. Track progress, improve collaboration, and keep everyone aligned—no matter where they work from.`}</h5>
                    <div className="bw_btn_wrap">
                        <button className="bw_btn bw_danger_btn">Explore more</button>
                    </div>
                    <h6>Download our app</h6>
                    <div className="bw_social_app_wrap">
                        <Link href={"/"} className="bw_social_app_store">
                            <Image src={AppStoreImg} alt="app store"/>
                        </Link>
                        <Link href={"/"} className="bw_social_google_play">
                            <Image src={GooglePlayImg} alt="app store"/>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
        {/* shape divider */}
        <div className="bw_shape_divider">
            <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
                <path d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,27.35V120H1200V95.8C1132.19,118.92,1055.71,111.31,985.66,92.83Z" className="bw_shape_fill"></path>
            </svg>
        </div>
        {/* collaborate with team member */}
        <section className="bw_collaborate_team_sec">
            <div className="bw_container">
                <div className="bw_collaborate_team_main">
                    <div className="bw_collaborate_team_left">
                        <div className="bw_collaborate_team_imgcenter">
                            <Image src={CollaborateTeamImg1} alt="bw-collaborate-team-img1"/>
                        </div>
                        <div className="bw_collaborate_team_img bw_collaborate_team_img2">
                            <Image src={CollaborateTeamImg2} alt="bw-collaborate-team-img2"/>
                        </div>
                        <div className="bw_collaborate_team_img bw_collaborate_team_img3">
                            <Image src={CollaborateTeamImg3} alt="bw-collaborate-team-img3"/>
                        </div>
                        <div className="bw_collaborate_team_img bw_collaborate_team_img4">
                            <Image src={CollaborateTeamImg4} alt="bw-collaborate-team-img4"/>
                        </div>
                        <div className="bw_collaborate_team_img bw_collaborate_team_img5">
                            <Image src={CollaborateTeamImg5} alt="bw-collaborate-team-img5"/>
                        </div>
                        <div className="bw_collaborate_team_img bw_collaborate_team_img6">
                            <Image src={CollaborateTeamImg6} alt="bw-collaborate-team-img6"/>
                        </div>
                        <div className="bw_collaborate_team_img bw_collaborate_team_img7">
                            <Image src={CollaborateTeamImg7} alt="bw-collaborate-team-img7"/>
                        </div>
                        <div className="bw_collaborate_team_img bw_collaborate_team_img8">
                            <Image src={CollaborateTeamImg8} alt="bw-collaborate-team-img8"/>
                        </div>
                        <div className="bw_collaborate_team_dot_img">
                            <Image src={CollaborateTeamDotImg} alt="bw-collaborate-team-dot-img"/>
                        </div>
                        <div className="bw_collaborate_team_overlay"></div>
                    </div>
                    <div className="bw_collaborate_team_right">
                        <div className="bw_collaborate_top_cont">
                            <h2>Collaborate with team members.</h2>
                            <h5>Collaborate effectively with team members to share ideas and solve problems together. Work closely to ensure smooth communication and timely project delivery.</h5>
                        </div>
                        <div className="bw_collaborate_bottom_cont">
                            <div className="bw_collaborate_titlepara">
                                <h4>Project Based Groups</h4>
                                <p>Work in project-based groups to collaborate efficiently and achieve shared goals.</p>
                            </div>
                            <div className="bw_collaborate_titlepara">
                                <h4>Unlimited Video Meetings</h4>
                                <p>Host unlimited video meetings with seamless connectivity, ensuring smooth collaboration.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        {/* organize remote team */}
        <section className="bw_organize_remote_team_sec">
            <div className="bw_container">
                <div className="bw_organize_remote_team_main">
                    <div className="bw_organize_remote_team_left">
                        <div className="bw_organize_remote_top_cont">
                            <h2>Organize remote team fast & easily.</h2>
                            <h5>Organize your remote team quickly and easily using simple, efficient tools. Improve coordination and collaboration across teams, no matter where they work from.</h5>
                        </div>
                        <div className="bw_organize_remote_bottom_cont">
                            <div className="bw_organize_remote_titlepara">
                                <h4>Create Unlimited Teams</h4>
                                <p>Create unlimited teams to manage projects, collaborate efficiently, and scale without limits.</p>
                            </div>
                            <div className="bw_organize_remote_titlepara">
                                <h4>Hasslefree Chat with Everyone</h4>
                                <p>Enjoy hassle-free chat with everyone for smooth, instant, and uninterrupted communication.</p>
                            </div>
                        </div>
                    </div>
                    <div className="bw_organize_remote_team_right">
                        <div className="bw_organize_remote_team_img">
                            <Image src={OrganizeRemoteTeamImg} alt="bw-organize-remote-team-img"/>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        {/* how does it work */}
        <section className="bw_how_does_it_work_sec">
            <div className="bw_container">
                <div className="bw_how_does_it_work_cont">
                    <h2>How does it work?</h2>
                    <h5>It works by connecting your team on one platform for communication and collaboration. You can create teams, chat, and manage meetings easily in just a few steps.</h5>
                </div>
                <div className="bw_how_does_it_work_card_main">
                    <div className="bw_how_does_it_work_card">
                        <span className="bw_how_does_it_work_step1">1</span>
                        <h4>Install App</h4>
                        <p>Install the app to get started quickly and access all features in one place.</p>
                    </div>
                    <div className="bw_how_does_it_work_card">
                        <span className="bw_how_does_it_work_step2">2</span>
                        <h4>Add Team Members</h4>
                        <p>Invite your team members easily and set up your workspace in minutes.</p>
                    </div>
                    <div className="bw_how_does_it_work_card">
                        <span className="bw_how_does_it_work_step3">3</span>
                        <h4>Start Rolling!</h4>
                        <p>Begin collaborating instantly with chats, meetings, and team tools.</p>
                    </div>
                </div>
                <div className="bw_how_does_it_work_videodots">
                    <div className="bw_how_does_it_work_videowrap">
                        <div className="bw_how_does_it_work_videoimg">
                            <Image src={HowDoesItWorkVideoImg} alt="bw-how-does-it-work-video-img"/>
                        </div>
                        <Button onClick={workModalShow} className="bw_how_does_it_work_videobtn">
                            <Image src={RightTriangleIcon} alt="right triangle icon"/>
                        </Button> 
                    </div>
                    <div className="bw_how_does_it_work_dots">
                        <Image src={HowDoesItWorkDotsImg} alt="bw-how-does-it-work-dots-img"/>
                    </div>
                </div>
            </div>
        </section>
      
        {/* we made this app */}
        <section className="bw_we_made_this_app_sec">
            {/* shape divider */}
            <div className="bw_we_made_shape_divider">
                <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
                    <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="bw_we_made_shape_fill"></path>
                </svg>
            </div>
            <div className="bw_container">
                <div className="bw_wmta_problemwrap">
                    <h2>We made this app to solve your problems.</h2>
                    <div className="bw_wmta_problem_card_wrap">
                        <Row>
                            <Col lg={4} md={6}>
                                <div className="bw_wmta_problem_card">
                                    <div className="bw_wmta_problem_card_img">
                                        <Image src={WemadeThisAppImg1} alt="we made this app img1"/>
                                    </div>
                                    <div className="bw_wmta_problem_card_wrap_content">
                                        <h4>Unlimited Projects</h4>
                                        <p>Create and manage unlimited projects with no restrictions, all in one place.</p>
                                    </div>
                                </div>
                            </Col>
                            <Col lg={4} md={6}>
                                <div className="bw_wmta_problem_card">
                                    <div className="bw_wmta_problem_card_img">
                                        <Image src={WemadeThisAppImg2} alt="we made this app img1"/>
                                    </div>
                                    <div className="bw_wmta_problem_card_wrap_content">
                                        <h4>Team Management</h4>
                                        <p>Team Management to efficiently organize, assign, and manage your entire workforce.</p>
                                    </div>
                                </div>
                            </Col>
                            <Col lg={4} md={6}>
                                <div className="bw_wmta_problem_card">
                                    <div className="bw_wmta_problem_card_img">
                                        <Image src={WemadeThisAppImg3} alt="we made this app img1"/>
                                    </div>
                                    <div className="bw_wmta_problem_card_wrap_content">
                                        <h4>File Sharing</h4>
                                        <p>File Sharing to securely upload, access, and collaborate on files in real time.</p>
                                    </div>
                                </div>
                            </Col>
                            <Col lg={4} md={6}>
                                <div className="bw_wmta_problem_card">
                                    <div className="bw_wmta_problem_card_img">
                                        <Image src={WemadeThisAppImg4} alt="we made this app img1"/>
                                    </div>
                                    <div className="bw_wmta_problem_card_wrap_content">
                                        <h4>Video Meetings</h4>
                                        <p>Video Meetings to connect with your team through seamless, high-quality communication.</p>
                                    </div>
                                </div>
                            </Col>
                            <Col lg={4} md={6}>
                                <div className="bw_wmta_problem_card">
                                    <div className="bw_wmta_problem_card_img">
                                        <Image src={WemadeThisAppImg5} alt="we made this app img1"/>
                                    </div>
                                    <div className="bw_wmta_problem_card_wrap_content">
                                        <h4>Time Tracking</h4>
                                        <p>Time Tracking to accurately monitor work hours and improve overall productivity.</p>
                                    </div>
                                </div>
                            </Col>
                            <Col lg={4} md={6}>
                                <div className="bw_wmta_problem_card">
                                    <div className="bw_wmta_problem_card_img">
                                        <Image src={WemadeThisAppImg6} alt="we made this app img1"/>
                                    </div>
                                    <div className="bw_wmta_problem_card_wrap_content">
                                        <h4>Payment System</h4>
                                        <p>Payment System to handle invoices, payments, and transactions with ease.</p>
                                    </div>
                                </div>
                            </Col>
                        </Row>
                    </div>
                    <div className="bw_wmta_line"></div>
                </div>
                <div className="bw_remote_team_exp_wrap">
                    <div className="bw_remote_team_exp_heading">
                        <h3>1,749 remote teams have shared their experience with our app!</h3>
                        <span className="bw_remote_team_line_before"></span>
                    </div>
                    <div className="bw_remote_team_exp_cardmain">
                        <div className="bw_remote_team_exp_card">
                            <div className="bw_remote_team_exp_cardimg">
                                <Image src={RemoteTeamImg1} alt="remote team img1"/>
                            </div>
                            <div className="bw_remote_team_exp_cardcont">
                                <h4>“OMG! I cannot believe that I have got a brand new landing page after getting Omega. It was super easy to edit and publish.”</h4>
                                <p>Isaac Olson</p>
                            </div>
                        </div>
                        <div className="bw_remote_team_exp_card">
                            <div className="bw_remote_team_exp_cardimg">
                                <Image src={RemoteTeamImg2} alt="remote team img1"/>
                            </div>
                            <div className="bw_remote_team_exp_cardcont">
                                <h4>“Simply the best. Better than all the rest. I’d recommend this product to beginners and advanced users who want success.”</h4>
                                <p>Barry Young</p>
                            </div>
                        </div>
                        <div className="bw_remote_team_exp_card">
                            <div className="bw_remote_team_exp_cardimg">
                                <Image src={RemoteTeamImg3} alt="remote team img1"/>
                            </div>
                            <div className="bw_remote_team_exp_cardcont">
                                <h4>“Must have book for all, who want to be Product Designer or Interaction Designer.”</h4>
                                <p>Esther Allison</p>
                            </div>
                        </div>
                    </div>
                    <div className="bw_remote_team_exp_link">
                        <Link href="/" className="bw_btn_link">Read more reviews
                            <Image src={RightArrowIcon} alt="right arrow icon"/>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
        {/* pricing made easy */}
        <section className="bw_pricing_made_easy_sec">
            <div className="bw_container">
                <div className="bw_pricing_made_easy_top">
                    <h2>Pricing made easy</h2>
                    <h5>Pricing made easy with simple, transparent plans that fit your needs with clear pricing options as you grow.</h5>
                </div>
                <div className="bw_pricing_made_easy_cardwrap">
                    <div className="bw_pricing_made_easy_card">
                        <span className="bw_pricing_badge">Starter</span>
                        <h2>$19 <span>/ mo</span></h2>
                        <ul>
                            <li>
                                Upto 100 Team Members
                            </li>
                            <li>
                                100 GB Cloud Storage
                            </li>
                            <li>
                                Unlimited Meetings
                            </li>
                            <li>
                                Premium Support
                            </li>
                        </ul>
                        <div className="bw_pricing_made_btn">
                            <button className="bw_btn bw_dark_btn">Get Started Now</button>
                        </div>
                    </div>
                    <div className="bw_pricing_made_easy_card">
                        <span className="bw_pricing_badge">Unlimited</span>
                        <h2>$99 <span>/ mo</span></h2>
                        <ul>
                            <li>
                                Unlimited Team Members
                            </li>
                            <li>
                                Unlimited Cloud Storage
                            </li>
                            <li>
                                Unlimited Meetings
                            </li>
                            <li>
                                Premium Support
                            </li>
                        </ul>
                        <div className="bw_pricing_made_btn">
                            <button className="bw_btn bw_danger_btn">Get Started Now</button>
                        </div>
                    </div>
                </div>
            </div> 
            <div className="bw_pricing_made_easy_shape">
                <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
                    <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="bw_pricing_made_fill"></path>
                </svg>
            </div>
            <div className="bw_pricing_made_dots">
                <Image src={PricingPlansGreenDots} alt="bw pricing made dot img"/>
            </div>
        </section>
        {/* modal */}
        <Modal show={showWorkModal} onHide={workModalClose} centered className="bw_how_it_work_modal">
            <Modal.Header closeButton> 
            </Modal.Header>
            <Modal.Body>
                <div className="bw_modal_video_wrap">
                    <video src="videos/dummy-video.mp4" className="bw_modal_video" controls></video>
                </div>
            </Modal.Body>
        </Modal>
    </div>
  )
}

export default MainComponent;