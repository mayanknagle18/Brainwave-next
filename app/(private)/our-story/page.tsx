"use client";
import Link from 'next/link';
import Image from 'next/image'; 
import { Col, Row } from 'react-bootstrap';
import OurStoryImage from "@/src/images/thumbnails/our-story-img.png";
import OurSkilledCoderImage1 from "@/src/images/thumbnails/our-skilled-coder-img1.png";
import OurSkilledCoderImage2 from "@/src/images/thumbnails/our-skilled-coder-img2.png";
import OurSkilledCoderImage3 from "@/src/images/thumbnails/our-skilled-coder-img3.png";
import OurSkilledCoderImage4 from "@/src/images/thumbnails/our-skilled-coder-img4.png";
import MeetOurTeamImg1 from "@/src/images/thumbnails/meet-our-team-img1.png";
import MeetOurTeamImg2 from "@/src/images/thumbnails/meet-our-team-img2.png";
import MeetOurTeamImg3 from "@/src/images/thumbnails/meet-our-team-img3.png";
import MeetOurTeamImg4 from "@/src/images/thumbnails/meet-our-team-img4.png";
import MeetOurTeamImg5 from "@/src/images/thumbnails/meet-our-team-img5.png";
import MeetOurTeamImg6 from "@/src/images/thumbnails/meet-our-team-img6.png";
import MeetOurTeamImg7 from "@/src/images/thumbnails/meet-our-team-img7.png";
import RightPrimaryArrowIcon from "@/src/images/icons/right-primary-arrow-icon.svg";

const OurStory = () => {
  return (
    <div className="bw_main_component">
      {/* our story section */}
      <section className="bw_os_our_story_sec">
        <div className="bw_container">
          <div className="bw_os_our_story_head">
            <h1>Our story</h1>
            <h5>Our story began with a clear vision to create meaningful digital experiences. Driven by passion and innovation, we focus on quality, consistency, and growth.</h5>
          </div>
          <div className="bw_os_our_story_img">
            <Image src={OurStoryImage} alt="our-story-img"/>
          </div>
          <div className="bw_os_our_story_content">
            <div className="bw_os_our_story_left">
              <h2>We are here to help the customers to get their success.</h2>
            </div>
            <div className="bw_os_our_story_right">
              <h5>We are here to help our customers achieve success by providing reliable solutions and dedicated support. Our focus is on understanding their needs and delivering results that truly make a difference.</h5>
              <h5>Through continuous improvement and a customer-first approach, we build long-term partnerships that empower growth. Every step we take is guided by our commitment to quality, trust, and shared success.</h5>
            </div>
          </div>
        </div>
      </section>
      {/* high skilled coder */}
      <section className="bw_os_high_skilled_coder_sec">
        <div className="bw_container">
          <div className="bw_os_high_skilled_coder">
            <div className="bw_os_high_skilled_left">
              <div className="bw_os_high_skilled_top">
                <div className="bw_os_high_skilled_img">
                  <Image src={OurSkilledCoderImage1} alt="our-skilled-coder-img1"/>
                </div>
                <div className="bw_os_high_skilled_img">
                  <Image src={OurSkilledCoderImage2} alt="our-skilled-coder-img2"/>
                </div>
              </div>
              <div className="bw_os_high_skilled_bottom">
                <div className="bw_os_high_skilled_img">
                  <Image src={OurSkilledCoderImage3} alt="our-skilled-coder-img3"/>
                </div>
                <div className="bw_os_high_skilled_img">
                  <Image src={OurSkilledCoderImage4} alt="our-skilled-coder-img4"/>
                </div>
              </div>
            </div>
            <div className="bw_os_high_skilled_right">
              <h2>High skilled coders from worldwide.</h2>
              <h5>High-skilled coders from around the world bring diverse perspectives, deep technical expertise, and innovative problem-solving approaches to every project. With experience across modern technologies and industry best practices.</h5>
              <h5>By collaborating with global talent, teams gain access to a wide range of skills, faster development cycles, and continuous innovation. This worldwide network of expert developers ensures flexibility, efficiency</h5>
            </div>
          </div>
        </div>
      </section>
      {/* meet our team */}
      <section className="bw_os_meet_our_team_sec">
        <div className="bw_container">
          <div className="bw_os_meet_our_team_head">
            <h2>Meet our team</h2>
            <h5>Meet our team of passionate professionals who combine creativity, technical expertise, and real-world experience to deliver exceptional results.</h5>
          </div>
          <div className="bw_os_meet_our_team_cont">
            <Row className="bw_cus_row">
              <Col lg={3} md={6} className="bw_cus_col">
                <div className="bw_meet_your_team_card">
                  <div className="bw_meet_your_team_img">
                    <Image src={MeetOurTeamImg1} alt="meet-our-team-img1"/>
                  </div>
                  <div className="bw_meet_your_team_detail">
                    <h4>Joe Bridges</h4>
                    <p>Founder</p>
                  </div>
                </div>
              </Col>
              <Col lg={3} md={6} className="bw_cus_col">
                <div className="bw_meet_your_team_card">
                  <div className="bw_meet_your_team_img">
                    <Image src={MeetOurTeamImg2} alt="meet-our-team-img2"/>
                  </div>
                  <div className="bw_meet_your_team_detail">
                    <h4>Jeffrey Walters</h4>
                    <p>Cheif Executive Officer</p>
                  </div>
                </div>
              </Col>
              <Col lg={3} md={6} className="bw_cus_col">
                <div className="bw_meet_your_team_card">
                  <div className="bw_meet_your_team_img">
                    <Image src={MeetOurTeamImg3} alt="meet-our-team-img3"/>
                  </div>
                  <div className="bw_meet_your_team_detail">
                    <h4>Jason Reed</h4>
                    <p>Chief Technology Officer</p>
                  </div>
                </div>
              </Col>
              <Col lg={3} md={6} className="bw_cus_col">
                <div className="bw_meet_your_team_card">
                  <div className="bw_meet_your_team_img">
                    <Image src={MeetOurTeamImg4} alt="meet-our-team-img4"/>
                  </div>
                  <div className="bw_meet_your_team_detail">
                    <h4>Nellie Padilla</h4>
                    <p>Creative Director</p>
                  </div>
                </div>
              </Col>
              <Col lg={3} md={6} className="bw_cus_col">
                <div className="bw_meet_your_team_card">
                  <div className="bw_meet_your_team_img">
                    <Image src={MeetOurTeamImg5} alt="meet-our-team-img5"/>
                  </div>
                  <div className="bw_meet_your_team_detail">
                    <h4>Dean Bell</h4>
                    <p>Lead Programmer</p>
                  </div>
                </div>
              </Col>
              <Col lg={3} md={6} className="bw_cus_col">
                <div className="bw_meet_your_team_card">
                  <div className="bw_meet_your_team_img">
                    <Image src={MeetOurTeamImg6} alt="meet-our-team-img6"/>
                  </div>
                  <div className="bw_meet_your_team_detail">
                    <h4>Pearl Brooks</h4>
                    <p>Digital Marketer</p>
                  </div>
                </div>
              </Col>
              <Col lg={3} md={6} className="bw_cus_col">
                <div className="bw_meet_your_team_card">
                  <div className="bw_meet_your_team_img">
                    <Image src={MeetOurTeamImg7} alt="meet-our-team-img7"/>
                  </div>
                  <div className="bw_meet_your_team_detail">
                    <h4>Isaiah Griffin</h4>
                    <p>UX Designer</p>
                  </div>
                </div>
              </Col>
              <Col lg={3} md={6} className="bw_cus_col">
                <div className="bw_meet_your_team_intrest">
                  <h4>Interested to join our team ?</h4>
                  <Link href="javascript:void(0);" className="bw_meet_your_team_link"> Apply now
                    <Image src={RightPrimaryArrowIcon} alt="right-primary-arrow-icon"/>
                  </Link>
                </div>
              </Col>
            </Row>
          </div>
        </div>
      </section>
    </div>
  )
}

export default OurStory;