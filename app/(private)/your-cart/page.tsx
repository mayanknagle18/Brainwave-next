"use client"; 
import Image from 'next/image';
import productItem1 from '../../../src/images/thumbnails/product-item-img1.png';
import productItem2 from '../../../src/images/thumbnails/product-item-img2.png';
import CrossGraySmallIcon from '../../../src/images/icons/cross-gray-small-icon.svg';

const productItems = [
    productItem1,
    productItem2,
];

const YourCart = () => {
  return (
    <div className="bw_main_component">
        <div className="bw_your_cart_sec">
            <div className="bw_container">
                <div className="bw_your_cart_head">
                    <h1>Your Cart</h1>
                    <h5>2 Items on your cart</h5>
                </div>
                <div className="bw_your_cart_cont">
                    <div className="bw_your_cart_table_wrap">
                        <table className="bw_your_cart_table">
                            <thead>
                                <tr>
                                    <th className="bw_your_cart_th_product">Product</th>
                                    <th>Price</th>
                                    <th>Quantity</th>
                                    <th>Total</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody> 
                                <tr>
                                    <td>
                                        <div className="bw_your_cart_product_item">
                                            <div className="bw_your_cart_product_img">
                                                <Image src={productItems[0]} alt="product image" width={80} height={80}/>
                                            </div>
                                            <h5>Amazon Echo Super Extra Bass Home System</h5>
                                        </div>
                                    </td>
                                    <td>$100</td>
                                    <td>
                                        <div className="bw_product_quantity_wrap">
                                            <button className="bw_product_quantity_btn">-</button>
                                            <input type="number" className="bw_product_quantity_input" defaultValue="1"/>
                                            <button className="bw_product_quantity_btn">+</button>
                                        </div>
                                    </td>
                                    <td>$140</td>
                                    <td>
                                        <button className="bw_your_cart_remove_btn">
                                            <Image src={CrossGraySmallIcon} alt="remove icon" width={20} height={20}/>
                                        </button>
                                    </td>
                                </tr> 
                                <tr>
                                    <td>
                                        <div className="bw_your_cart_product_item">
                                            <div className="bw_your_cart_product_img">
                                                <Image src={productItems[1]} alt="product image" width={80} height={80}/>
                                            </div>
                                            <h5>Apple AirPods with Wired Charging Case</h5>
                                        </div>
                                    </td>
                                    <td>$150</td>
                                    <td>
                                        <div className="bw_product_quantity_wrap">
                                            <button className="bw_product_quantity_btn">-</button>
                                            <input type="number" className="bw_product_quantity_input" defaultValue="2"/>
                                            <button className="bw_product_quantity_btn">+</button>
                                        </div>
                                    </td>
                                    <td>$300</td>
                                    <td>
                                        <button className="bw_your_cart_remove_btn">
                                            <Image src={CrossGraySmallIcon} alt="remove icon" width={20} height={20}/>
                                        </button>
                                    </td>
                                </tr> 
                            </tbody>
                        </table>
                    </div>
                    <div className="bw_your_cart_btn_wrap">
                        <button className="bw_btn bw_white_btn">Continue Shopping</button>
                    </div>
                    <div className="bw_your_cart_order_card">
                        <h6>Order Details</h6>
                        <div className="bw_your_cart_order_card_list">
                            <h5>02 items</h5>
                            <h5 className="bw_your_cart_bold">$290</h5>
                        </div>
                        <div className="bw_your_cart_order_card_list">
                            <h5>Delivery Fee</h5>
                            <h5 className="bw_your_cart_success">free</h5>
                        </div>
                        <div className="bw_your_cart_order_card_total">
                            <h4>Total Price</h4>
                            <h4>$290</h4>
                        </div>
                        <div className="bw_your_cart_order_card_btn">
                            <button className="bw_btn bw_primary_btn">Proceed to checkout</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default YourCart;