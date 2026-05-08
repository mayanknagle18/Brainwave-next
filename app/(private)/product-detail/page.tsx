"use client";
import React, { useState } from "react";
import { Col, Nav, Row, Tab } from "react-bootstrap";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Navigation, Thumbs } from "swiper/modules";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import Image from "next/image";
import ProductImage1 from "../../../src/images/thumbnails/product-img1.png";
import ProductImage2 from "../../../src/images/thumbnails/product-img2.png";
import ProductImage3 from "../../../src/images/thumbnails/product-img3.png";
import ProductImage4 from "../../../src/images/thumbnails/product-img4.png"; 
import StarIcon from "../../../src/images/icons/yellow-star-icon.svg";
import RelatedProductImage1 from "../../../src/images/thumbnails/related-product-img1.png";
import RelatedProductImage2 from "../../../src/images/thumbnails/related-product-img2.png";
import RelatedProductImage3 from "../../../src/images/thumbnails/related-product-img3.png";
import RelatedProductImage4 from "../../../src/images/thumbnails/related-product-img4.png";


const productImages = [
  ProductImage1,
  ProductImage2,
  ProductImage3,
  ProductImage4, 
];

const relatedProducts = [
  RelatedProductImage1,
  RelatedProductImage2,
  RelatedProductImage3,
  RelatedProductImage4,
];

const ProductDetail = () => {
  const [thumbsSwiper, setThumbsSwiper] = useState<any>(null);

  return (
    <div className="bw_main_component">
      <section className="bw_product_detail_sec">
        <div className="bw_container">
          <div className="bw_product_slider_detailwrap">
            <div className="bw_swiper_slider_wrap">
              {/* Main Slider */}
              <Swiper
                loop={true}
                spaceBetween={10}
                navigation={true}
                thumbs={{ swiper: thumbsSwiper }}
                modules={[FreeMode, Navigation, Thumbs]}
                className="bw_swiper_main"
              >
                {productImages.map((img, index) => (
                  <SwiperSlide key={index}>
                    <img src={img.src} alt={`slide-${index}`} />
                  </SwiperSlide>
                ))}
              </Swiper>
              {/* Thumbnail Slider */}
              <Swiper
                onSwiper={setThumbsSwiper}
                loop={true}
                spaceBetween={10}
                slidesPerView={4}
                freeMode={true}
                watchSlidesProgress={true}
                modules={[FreeMode, Thumbs]}
                className="bw_swiper_thumbs"
              >
                {productImages.map((img, index) => (
                  <SwiperSlide key={index}>
                    <img src={img.src} alt={`thumb-${index}`} />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
            <div className="bw_product_slider_details">
              <div className="bw_product_slider_rating">
                <button className="bw_product_slider_rating_btn">
                  <Image src={StarIcon} alt="star icon" width={16} height={16} />
                </button>
                <button className="bw_product_slider_rating_btn">
                  <Image src={StarIcon} alt="star icon" width={16} height={16} />
                </button>
                <button className="bw_product_slider_rating_btn">
                  <Image src={StarIcon} alt="star icon" width={16} height={16} />
                </button>
                <button className="bw_product_slider_rating_btn">
                  <Image src={StarIcon} alt="star icon" width={16} height={16} />
                </button>
                <button className="bw_product_slider_rating_btn">
                  <Image src={StarIcon} alt="star icon" width={16} height={16} />
                </button>
              </div>
              <h3 className="bw_product_detail_heading">Apple AirPods with Wired Charging Case</h3>
              <p>by Apple</p>
              <div className="bw_product_slider_listprice">
                List Price: $90
              </div>
              <h3 className="bw_product_detail_price">Price: <span>$70</span></h3>
              <ul>
                <li><span className="bw_list_dot"></span>Active noise cancellation for immersive sound</li>
                <li><span className="bw_list_dot"></span>Transparency mode for hearing and connecting</li>
                <li><span className="bw_list_dot"></span>Three sizes of soft, tapered silicone tips</li>
                <li><span className="bw_list_dot"></span>Sweat and water resistant</li>
              </ul>
              <div className="bw_product_slider_quantity">
                <h5>Quantity:</h5>
                <button className="bw_product_quantity_btn">-</button>
                <input type="number" className="bw_product_quantity_input" defaultValue="1"/>
                <button className="bw_product_quantity_btn">+</button>
              </div>
              <div className="bw_product_quantity_btnwrap">
                <button className="bw_btn bw_primary_btn">Buy now</button>
                <button className="bw_btn bw_light_btn">Add to cart</button>
              </div>
            </div>
          </div>
          <div className="bw_product_detail_tabmain">
            <Tab.Container defaultActiveKey="description">
              {/* Tabs */}
              <Nav variant="tabs" className="bw_product_detail_nav">
                <Nav.Item>
                  <Nav.Link eventKey="description">Description</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                  <Nav.Link eventKey="specification">Specification</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                  <Nav.Link eventKey="reviews">Reviews</Nav.Link>
                </Nav.Item>
              </Nav>
              {/* Tab Content */}
              <Tab.Content className="bw_product_detail_navcontent">
                <Tab.Pane eventKey="description">
                  <div className="bw_product_detail_cont">
                    <p>
                      Apple Earbuds deliver a clean, immersive audio experience that feels effortless from the moment you put them on. Designed with Apple’s signature minimalism, they offer a comfortable, lightweight fit that works perfectly for long listening sessions—whether you’re on calls, watching videos, or enjoying your favorite music. The sound is balanced and clear, with crisp highs and rich mids that make every detail stand out.
                    </p>
                    <p>
                      Seamless integration with Apple devices is where these earbuds truly shine. Pairing is instant, switching between devices is smooth, and controls feel intuitive and responsive. Built-in microphones ensure clear voice quality during calls and virtual meetings, while smart features enhance everyday convenience without getting in your way.
                    </p>
                    <p>
                      With reliable battery performance and a durable, everyday-ready design, Apple Earbuds are made to keep up with your routine. From workouts to workdays, they deliver consistent performance and dependable sound quality. Simple, powerful, and thoughtfully engineered, they’re an ideal choice for users who value both style and functionality in their audio accessories.
                    </p>
                  </div>
                </Tab.Pane>
                <Tab.Pane eventKey="specification">
                  <div className="bw_product_detail_cont">
                    <h4>General Audio & Connectivity</h4>
                    <ul>
                      <li>
                        <span className="bw_list_dot"></span><span className="bw_list_highlight_text">Bluetooth:</span> Bluetooth 5.x wireless connectivity for stable pairing with Apple devices and others.
                      </li>
                      <li>
                        <span className="bw_list_dot"></span><span className="bw_list_highlight_text">Chip:</span> Apple-designed chip (e.g., H2) for fast device switching, low-latency performance, and enhanced audio processing.
                      </li>
                      <li>
                        <span className="bw_list_dot"></span><span className="bw_list_highlight_text">Controls:</span> Touch or press controls on each earbud for playback, calls, and voice assistant (Hey Siri).
                      </li> 
                    </ul>
                    <h4>Sound Features</h4>
                    <ul>
                      <li>
                        <span className="bw_list_dot"></span><span className="bw_list_highlight_text">Active Noise Cancellation (ANC):</span> Available on AirPods Pro models (like AirPods Pro 3) to reduce external noise.
                      </li>
                      <li>
                        <span className="bw_list_dot"></span><span className="bw_list_highlight_text">Transparency Mode:</span> Lets ambient sound in so you hear surroundings while listening.
                      </li>
                      <li>
                        <span className="bw_list_dot"></span><span className="bw_list_highlight_text">Spatial Audio:</span> Personalized 3D audio tracking (supported on newer AirPods).
                      </li>
                    </ul>
                    <h4>Battery & Charging</h4> 
                    <ul>
                      <li>
                        <span className="bw_list_dot"></span><span className="bw_list_highlight_text">Listening Time:</span> Up to ~5-8 hours per charge (varies by model and ANC on/off).
                      </li>
                      <li>
                        <span className="bw_list_dot"></span><span className="bw_list_highlight_text">With Charging Case:</span> Up to ~24-30 hours total battery life.
                      </li>
                      <li>
                        <span className="bw_list_dot"></span><span className="bw_list_highlight_text">Fast Charging:</span> Quick top-ups (e.g., ~1 hour from a short charge).
                      </li>
                      <li>
                        <span className="bw_list_dot"></span><span className="bw_list_highlight_text">Case Charging:</span> USB-C and wireless charging (MagSafe/Qi) supported depending on model.
                      </li> 
                    </ul>
                    <h4>Compatibility & Features</h4> 
                    <ul>
                      <li>
                        <span className="bw_list_dot"></span><span className="bw_list_highlight_text">Ecosystem Integration:</span> Automatic pairing with Apple devices (iPhone, iPad, Mac, etc.) and support for Apple features like Find My and hands-free Siri.
                      </li>
                      <li>
                        <span className="bw_list_dot"></span><span className="bw_list_highlight_text">Water Resistance:</span> Sweat and water resistance on many newer models.
                      </li>
                    </ul>
                  </div>
                </Tab.Pane>
                <Tab.Pane eventKey="reviews">
                  <div className="bw_product_detail_cont">
                    <h4>Positive Feedback</h4>
                    <ul>
                      <li>
                        <span className="bw_list_dot"></span>Many users and experts praise AirPods models for seamless integration with Apple devices, easy Bluetooth pairing, and intuitive controls — which makes using them effortless for iPhone/iPad/Mac owners.
                      </li>
                      <li>
                        <span className="bw_list_dot"></span><span className="bw_list_highlight_text">Sound quality and active noise cancellation (ANC)</span> are frequently highlighted as strong points — especially on Pro models, which deliver clear highs, balanced audio, and effective noise blocking.
                      </li>
                      <li>
                        <span className="bw_list_dot"></span>Comfort and fit are commonly appreciated, with the Pro models silicone tips helping provide a secure, snug feel during long listening sessions.
                      </li>
                      <li>
                        <span className="bw_list_dot"></span>Users report good battery life overall, with most models providing several hours of continuous listening and a charging case that extends total usage significantly.
                      </li>
                    </ul>
                    <h4>Criticisms and Issues</h4>
                    <ul>
                      <li>
                        <span className="bw_list_dot"></span>Some users mention that battery life can vary or seem inconsistent — for example, cases losing charge faster than expected.
                      </li>
                      <li>
                        <span className="bw_list_dot"></span>Non-Apple users (e.g., Android) often find limited features or customization, such as lack of advanced audio controls or multi-device pairing.
                      </li> 
                    </ul>
                    <h4>What Real Users Often Say</h4>
                    <ul>
                      <li>
                        <span className="bw_list_dot"></span>“The noise cancellation on AirPods Pro is incredible — you can seriously block out ambient chaos.”
                      </li>
                      <li>
                        <span className="bw_list_dot"></span>“Great sound and connectivity with iPhones, but battery life and features on Android are disappointing.”
                      </li>
                      <li>
                        <span className="bw_list_dot"></span>“AirPods Pro 3 sound great, but some users are experiencing static sounds and fit issues that shouldn’t be there.”
                      </li>
                    </ul>
                  </div>
                </Tab.Pane>
              </Tab.Content>
            </Tab.Container>
          </div>
        </div>
      </section>
      <section className="bw_related_product_sec">
        <div className="bw_container">
          <div className="bw_related_product_head">
            <h3>Related Products</h3>
          </div>
          <div className="bw_related_product_cont">
              <Row className="bw_cus_row">
                <Col lg={3} md={6} className="bw_cus_col">
                  <div className="bw_related_product_item">
                    <div className="bw_related_product_imgwrap">
                      <Image src={relatedProducts[0]} alt="related product" width={200} height={200}/> 
                    </div>
                    <div className="bw_related_product_itemcont">
                      <h5>$120 <span>$350</span></h5>
                      <h4>Men Shoe</h4>
                      <div className="bw_related_product_itemrating">
                        <button className="bw_related_product_itemrating_btn">
                          <Image src={StarIcon} alt="star icon" width={16} height={16} />
                        </button>
                        <button className="bw_related_product_itemrating_btn">
                          <Image src={StarIcon} alt="star icon" width={16} height={16} />
                        </button>
                        <button className="bw_related_product_itemrating_btn">
                          <Image src={StarIcon} alt="star icon" width={16} height={16} />
                        </button>
                        <button className="bw_related_product_itemrating_btn">
                          <Image src={StarIcon} alt="star icon" width={16} height={16} />
                        </button>
                        <button className="bw_related_product_itemrating_btn">
                          <Image src={StarIcon} alt="star icon" width={16} height={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                </Col>
                <Col lg={3} md={6} className="bw_cus_col">
                  <div className="bw_related_product_item">
                    <div className="bw_related_product_imgwrap">
                      <Image src={relatedProducts[1]} alt="related product" width={200} height={200}/> 
                    </div>
                    <div className="bw_related_product_itemcont">
                      <h5>$170 <span>$190</span></h5>
                      <h4>Apple Airpod 2</h4>
                      <div className="bw_related_product_itemrating">
                        <button className="bw_related_product_itemrating_btn">
                          <Image src={StarIcon} alt="star icon" width={16} height={16} />
                        </button>
                        <button className="bw_related_product_itemrating_btn">
                          <Image src={StarIcon} alt="star icon" width={16} height={16} />
                        </button>
                        <button className="bw_related_product_itemrating_btn">
                          <Image src={StarIcon} alt="star icon" width={16} height={16} />
                        </button>
                        <button className="bw_related_product_itemrating_btn">
                          <Image src={StarIcon} alt="star icon" width={16} height={16} />
                        </button>
                        <button className="bw_related_product_itemrating_btn">
                          <Image src={StarIcon} alt="star icon" width={16} height={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                </Col>
                <Col lg={3} md={6} className="bw_cus_col">
                  <div className="bw_related_product_item">
                    <div className="bw_related_product_imgwrap">
                      <Image src={relatedProducts[2]} alt="related product" width={200} height={200}/> 
                    </div>
                    <div className="bw_related_product_itemcont">
                      <h5>$640 <span>$890</span></h5>
                      <h4>Wooden Speaker</h4>
                      <div className="bw_related_product_itemrating">
                        <button className="bw_related_product_itemrating_btn">
                          <Image src={StarIcon} alt="star icon" width={16} height={16} />
                        </button>
                        <button className="bw_related_product_itemrating_btn">
                          <Image src={StarIcon} alt="star icon" width={16} height={16} />
                        </button>
                        <button className="bw_related_product_itemrating_btn">
                          <Image src={StarIcon} alt="star icon" width={16} height={16} />
                        </button>
                        <button className="bw_related_product_itemrating_btn">
                          <Image src={StarIcon} alt="star icon" width={16} height={16} />
                        </button>
                        <button className="bw_related_product_itemrating_btn">
                          <Image src={StarIcon} alt="star icon" width={16} height={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                </Col>
                <Col lg={3} md={6} className="bw_cus_col">
                  <div className="bw_related_product_item">
                    <div className="bw_related_product_imgwrap">
                      <Image src={relatedProducts[3]} alt="related product" width={200} height={200}/> 
                    </div>
                    <div className="bw_related_product_itemcont">
                      <h5>$640 <span>$890</span></h5>
                      <h4>Apple Airpod</h4>
                      <div className="bw_related_product_itemrating">
                        <button className="bw_related_product_itemrating_btn">
                          <Image src={StarIcon} alt="star icon" width={16} height={16} />
                        </button>
                        <button className="bw_related_product_itemrating_btn">
                          <Image src={StarIcon} alt="star icon" width={16} height={16} />
                        </button>
                        <button className="bw_related_product_itemrating_btn">
                          <Image src={StarIcon} alt="star icon" width={16} height={16} />
                        </button>
                        <button className="bw_related_product_itemrating_btn">
                          <Image src={StarIcon} alt="star icon" width={16} height={16} />
                        </button>
                        <button className="bw_related_product_itemrating_btn">
                          <Image src={StarIcon} alt="star icon" width={16} height={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                </Col>
              </Row>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductDetail;