import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import haha from './assets/icon.png'
import sel from './assets/selsect.png'
import call from "./assets/call.png"
import search from "./assets/search.png"
import play from "./assets/play.png"
import ovqat from "./assets/image.png"
import burger from "./assets/burger.png"
import uchar from './assets/uchar.png'
import hello from "./assets/hello.png"
import heart from "./assets/heart.png"
// Chef rasmini qo'shing
import chefImg from "./assets/chef.png" // Bu faylni assets papkasiga qo'shing

function App() {
  const [count, setCount] = useState(0)
  const [show, setShow] = useState(false)

  return (
    <>
      <div style={{maxWidth:"1350px", margin:"0 auto", padding:"20px 0px"}}>
        <header>
          <div><img src={haha} alt="" /></div>
          <div className='menuuu'>
            <a href="#">Home</a>
            <a href="#">Menu <img src={sel} alt="" /></a>
            <a href="#">Services <img src={sel} alt="" /></a>
            <a href="#">Offers</a>
          </div>
          <div className='birlash'>
            <input 
              className='qidir' 
              style={{
                padding:"5px 10px", 
                borderRadius:"20px", 
                border:"1px solid", 
                outline:"none",  
                display: show ? "block" : "none"
              }} 
              placeholder='search for food' 
              type="text" 
            />
            <img onClick={() => setShow(!show)} src={search} alt="" />
            <button>
              <img src={call} alt="" /> Contact
            </button>
          </div>
        </header>

        <div className='uka'>
          <div className="kotta">
            <h1>Dive into Delights Of Delectable <span>Food</span></h1>
            <p className='foo'>Where Each Plate Weaves a Story of Culinary <br /> Mastery and Passionate Craftsmanship</p>
            <div className='nma'>
              <button>Order Now</button>  
              <a style={{textDecoration:"none", color:"black"}} href='https://youtube.com/shorts/2L679Vwvzrw?si=T_NP4cPNjq68yQeC'>Watch Video</a>
              <div className='bak'>
                <img src={play} alt="" />
              </div>
            </div> 
          </div>
          <div className="kichkina">
            <img src={ovqat} alt="" />
            <img style={{position:"absolute", right:'0', marginRight:"400px"}} src={uchar} alt="" />
          </div>
        </div>
      </div>

      <main>
        <div className='text'>
          <p>Customer Favorites</p> 
          <h1>Popular Categories</h1>
        </div>

        <div style={{display:"flex", justifyContent:"center", alignItems:"center", gap:"120px"}} className="clash">
          <div style={{ padding:"10px 40px", borderRadius:"20px", boxShadow:"#0000001A", border:"1px solid whitesmoke"}} className="cahot">
            <div><img src={burger} alt="" /></div> 
            <h3>Main Dish</h3> 
            <p>(86 dishes)</p>
          </div>
          <div style={{ padding:"10px 40px", borderRadius:"20px", boxShadow:"#0000001A", border:"1px solid whitesmoke"}} className="cahot">
            <div><img src={burger} alt="" /></div> 
            <h3>Main Dish</h3> 
            <p>(86 dishes)</p>
          </div>
          <div style={{ padding:"10px 40px", borderRadius:"20px", boxShadow:"#0000001A", border:"1px solid whitesmoke"}} className="cahot">
            <div><img src={burger} alt="" /></div> 
            <h3>Main Dish</h3> 
            <p>(86 dishes)</p>
          </div>
          <div style={{ padding:"10px 40px", borderRadius:"20px", boxShadow:"#0000001A", border:"1px solid whitesmoke"}} className="cahot">
            <div><img src={burger} alt="" /></div> 
            <h3>Main Dish</h3> 
            <p>(86 dishes)</p>
          </div>
        </div>

        <div className="dish-section">
          <p className="dish-subtitle">SPECIAL DISHES</p>
          <h2 className="dish-title">Standout Dishes<br/>From Our Menu</h2>

          <div className="dish-cards">
            <div className="dish-card active">
              <div className="dish-fav"><img style={{width:"20px", height:"20px"}} src={heart} alt="" /></div>
              <img src={hello} alt="Fattoush salad" className="dish-img"/>
              <h3 className="dish-name">Fattoush salad</h3>
              <p className="dish-desc">Description of the item</p>
              <div className="dish-footer">
                <span className="dish-price">$24.00</span>
                <span className="dish-rating"><i className="fa-solid fa-star"></i> 4.9</span>
              </div>
            </div>

            <div className="dish-card">
              <div className="dish-fav"><img style={{width:"20px", height:"20px"}} src={heart} alt="" /></div>
              <img src={hello} alt="Vegetable salad" className="dish-img"/>
              <h3 className="dish-name">Vegetable salad</h3>
              <p className="dish-desc">Description of the item</p>
              <div className="dish-footer">
                <span className="dish-price">$26.00</span>
                <span className="dish-rating"><i className="fa-solid fa-star"></i> 4.6</span>
              </div>
            </div>

            <div className="dish-card">
              <div className="dish-fav"><img style={{width:"20px", height:"20px"}} src={heart} alt="" /></div>
              <img src={hello} alt="Egg vegi salad" className="dish-img"/>
              <h3 className="dish-name">Egg vegi salad</h3>
              <p className="dish-desc">Description of the item</p>
              <div className="dish-footer">
                <span className="dish-price">$23.00</span>
                <span className="dish-rating"><i className="fa-solid fa-star"></i> 4.5</span>
              </div>
            </div>
          </div>
        </div>

        {/* Chef Section */}
        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "80px",
          marginTop: "100px",
          padding: "0 50px",
          borderRadius: "20px",
          paddingTop: "60px",
          paddingBottom: "60px"
        }}>
          <div style={{position: "relative"}}>
            <div style={{
              backgroundColor: "#39DB4A",
              borderRadius: "50%",
              width: "300px",
              height: "300px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}>
              <img src={chefImg} alt="Chef" style={{
                width: "280px",
                height: "280px",
                borderRadius: "50%",
                objectFit: "cover"
              }} />
            </div>
            <button style={{
              position: "absolute",
              bottom: "-10px",
              left: "50%",
              transform: "translateX(-50%)",
              background: "white",
              border: "2px solid #39DB4A",
              borderRadius: "25px",
              padding: "8px 20px",
              fontSize: "14px",
              fontWeight: "bold",
              cursor: "pointer",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
            }}>Our Best Chef 👨‍🍳</button>
          </div>
          
          <div style={{maxWidth: "500px"}}>
            <p style={{
              color: "#ff5b7d",
              fontWeight: "bold",
              fontSize: "14px",
              marginBottom: "10px",
              letterSpacing: "2px"
            }}>TESTIMONIALS</p>
            <h2 style={{
              fontSize: "36px",
              fontWeight: "bold",
              marginBottom: "25px",
              lineHeight: "1.3",
              color: "#2d2d2d"
            }}>What Our Customers Say About Us</h2>
            <p style={{
              fontSize: "16px",
              color: "#666",
              marginBottom: "30px",
              lineHeight: "1.6"
            }}>
              "I had the pleasure of dining at Foodi last night, and I'm still
              raving about the experience! The attention to detail in presentation
              and service was impeccable"
            </p>
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "15px"
            }}>
              <div style={{
                display: "flex",
                marginRight: "10px"
              }}>
                <img style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  border: "2px solid white",
                  marginLeft: "-10px"
                }} src={hello} alt="customer" />
                <img style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  border: "2px solid white",
                  marginLeft: "-10px"
                }} src={hello} alt="customer" />
                <img style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  border: "2px solid white",
                  marginLeft: "-10px"
                }} src={hello} alt="customer" />
              </div>
              <div>
                <p style={{margin: "0", fontWeight: "bold", color: "#333"}}>Customer Feedback</p>
                <span style={{
                  color: "#ffb400",
                  fontSize: "16px",
                  fontWeight: "bold"
                }}>⭐ 4.9 <span style={{color: "#777", fontWeight: "normal", fontSize: "14px"}}>(18.6k Reviews)</span></span>
              </div>
            </div>
          </div>
        </div>

        {/* Services section */}
        <div style={{
          display: "flex",
          gap: "60px",
          alignItems: "flex-start",
          marginTop: "100px",
          padding: "0 50px"
        }}>
          <div style={{flex: 1}}>
            <p style={{
              color: "#ff5b7d",
              fontWeight: "bold",
              fontSize: "14px",
              marginBottom: "15px",
              letterSpacing: "2px"
            }}>OUR STORY & SERVICES</p>
            <h2 style={{
              fontSize: "32px",
              fontWeight: "bold",
              margin: "0 0 25px 0",
              borderLeft: "5px solid #ffb703",
              paddingLeft: "15px",
              lineHeight: "1.4",
              color: "#2d2d2d"
            }}>
              Our Culinary Journey <br /> And Services
            </h2>
            <p style={{
              fontSize: "16px",
              color: "#666",
              marginBottom: "30px",
              lineHeight: "1.6"
            }}>
              Rooted in passion, we curate unforgettable dining experiences and
              offer exceptional services, blending culinary artistry with warm
              hospitality.
            </p>
            <button style={{
              background: "#39DB4A",
              color: "white",
              border: "none",
              padding: "12px 25px",
              fontSize: "16px",
              fontWeight: "bold",
              borderRadius: "25px",
              cursor: "pointer",
              transition: "0.3s"
            }}>Explore</button>
          </div>
          
          <div style={{
            flex: 1,
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "25px"
          }}>
            <div style={{
              background: "#f8fff9",
              border: "2px solid #e5f5ea",
              borderRadius: "15px",
              padding: "25px",
              textAlign: "center",
              transition: "0.3s ease",
              cursor: "pointer"
            }}>
              <div style={{
                fontSize: "40px",
                marginBottom: "15px"
              }}>🍽️</div>
              <h4 style={{
                margin: "0 0 10px 0",
                fontSize: "16px",
                fontWeight: "bold",
                color: "#39DB4A"
              }}>CATERING</h4>
              <p style={{
                margin: "0",
                fontSize: "14px",
                color: "#666",
                lineHeight: "1.5"
              }}>Delight your guests with our flavors and presentation.</p>
            </div>
            
            <div style={{
              background: "#f8fff9",
              border: "2px solid #e5f5ea",
              borderRadius: "15px",
              padding: "25px",
              textAlign: "center",
              transition: "0.3s ease",
              cursor: "pointer"
            }}>
              <div style={{
                fontSize: "40px",
                marginBottom: "15px"
              }}>🚚</div>
              <h4 style={{
                margin: "0 0 10px 0",
                fontSize: "16px",
                fontWeight: "bold",
                color: "#39DB4A"
              }}>FAST DELIVERY</h4>
              <p style={{
                margin: "0",
                fontSize: "14px",
                color: "#666",
                lineHeight: "1.5"
              }}>We deliver your order promptly to your door.</p>
            </div>
            
            <div style={{
              background: "#f8fff9",
              border: "2px solid #e5f5ea",
              borderRadius: "15px",
              padding: "25px",
              textAlign: "center",
              transition: "0.3s ease",
              cursor: "pointer"
            }}>
              <div style={{
                fontSize: "40px",
                marginBottom: "15px"
              }}>📱</div>
              <h4 style={{
                margin: "0 0 10px 0",
                fontSize: "16px",
                fontWeight: "bold",
                color: "#39DB4A"
              }}>ONLINE ORDERING</h4>
              <p style={{
                margin: "0",
                fontSize: "14px",
                color: "#666",
                lineHeight: "1.5"
              }}>Explore menu & order with ease using our Online Ordering.</p>
            </div>
            
            <div style={{
              background: "#f8fff9",
              border: "2px solid #e5f5ea",
              borderRadius: "15px",
              padding: "25px",
              textAlign: "center",
              transition: "0.3s ease",
              cursor: "pointer"
            }}>
              <div style={{
                fontSize: "40px",
                marginBottom: "15px"
              }}>🎁</div>
              <h4 style={{
                margin: "0 0 10px 0",
                fontSize: "16px",
                fontWeight: "bold",
                color: "#39DB4A"
              }}>GIFT CARDS</h4>
              <p style={{
                margin: "0",
                fontSize: "14px",
                color: "#666",
                lineHeight: "1.5"
              }}>Give the gift of exceptional dining with Foodi Gift Cards.</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer style={{
          marginTop: "100px",
          backgroundColor: "#2d2d2d",
          color: "white",
          padding: "60px 50px 30px",
          borderRadius: "20px 20px 0 0"
        }}>
          <div style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr 1fr",
            gap: "50px",
            marginBottom: "50px"
          }}>
            <div>
              <div style={{marginBottom: "20px"}}>
                <img src={haha} alt="Foodi" style={{width: "120px"}} />
              </div>
              <p style={{
                fontSize: "16px",
                color: "#bbb",
                lineHeight: "1.6",
                marginBottom: "20px"
              }}>
                Savor the artistry where every dish is a culinary masterpiece
              </p>
              <div style={{display: "flex", gap: "15px"}}>
                <div style={{
                  width: "40px",
                  height: "40px",
                  backgroundColor: "#39DB4A",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer"
                }}>📘</div>
                <div style={{
                  width: "40px",
                  height: "40px",
                  backgroundColor: "#39DB4A",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer"
                }}>📷</div>
                <div style={{
                  width: "40px",
                  height: "40px",
                  backgroundColor: "#39DB4A",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer"
                }}>🐦</div>
                <div style={{
                  width: "40px",
                  height: "40px",
                  backgroundColor: "#39DB4A",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer"
                }}>📺</div>
              </div>
            </div>
            
            <div>
              <h4 style={{
                fontSize: "18px",
                fontWeight: "bold",
                marginBottom: "20px",
                color: "white"
              }}>Useful links</h4>
              <ul style={{listStyle: "none", padding: "0", margin: "0"}}>
                <li style={{marginBottom: "12px"}}>
                  <a href="#" style={{color: "#bbb", textDecoration: "none", fontSize: "14px"}}>About us</a>
                </li>
                <li style={{marginBottom: "12px"}}>
                  <a href="#" style={{color: "#bbb", textDecoration: "none", fontSize: "14px"}}>Events</a>
                </li>
                <li style={{marginBottom: "12px"}}>
                  <a href="#" style={{color: "#bbb", textDecoration: "none", fontSize: "14px"}}>Blogs</a>
                </li>
                <li style={{marginBottom: "12px"}}>
                  <a href="#" style={{color: "#bbb", textDecoration: "none", fontSize: "14px"}}>FAQ</a>
                </li>
              </ul>
            </div>
            
            <div>
              <h4 style={{
                fontSize: "18px",
                fontWeight: "bold",
                marginBottom: "20px",
                color: "white",
                backgroundColor: "#39DB4A",
                padding: "8px 12px",
                borderRadius: "8px",
                display: "inline-block"
              }}>Main Menu</h4>
              <ul style={{listStyle: "none", padding: "0", margin: "0"}}>
                <li style={{marginBottom: "12px"}}>
                  <a href="#" style={{color: "#bbb", textDecoration: "none", fontSize: "14px"}}>Home</a>
                </li>
                <li style={{marginBottom: "12px"}}>
                  <a href="#" style={{color: "#bbb", textDecoration: "none", fontSize: "14px"}}>Offers</a>
                </li>
                <li style={{marginBottom: "12px"}}>
                  <a href="#" style={{color: "#bbb", textDecoration: "none", fontSize: "14px"}}>Menus</a>
                </li>
                <li style={{marginBottom: "12px"}}>
                  <a href="#" style={{color: "#bbb", textDecoration: "none", fontSize: "14px"}}>Reservation</a>
                </li>
              </ul>
            </div>
            
            <div>
              <h4 style={{
                fontSize: "18px",
                fontWeight: "bold",
                marginBottom: "20px",
                color: "white"
              }}>Contact Us</h4>
              <div style={{marginBottom: "15px"}}>
                <p style={{color: "#bbb", fontSize: "14px", margin: "0"}}>example@email.com</p>
              </div>
              <div style={{marginBottom: "15px"}}>
                <p style={{color: "#bbb", fontSize: "14px", margin: "0"}}>+64 958 248 966</p>
              </div>
              <div>
                <p style={{color: "#bbb", fontSize: "14px", margin: "0"}}>Social media</p>
              </div>
            </div>
          </div>
          
          <div style={{
            borderTop: "1px solid #444",
            paddingTop: "20px",
            textAlign: "center"
          }}>
            <p style={{
              margin: "0",
              fontSize: "14px",
              color: "#888"
            }}>
              Copyright © 2023 Dscode | All rights reserved
            </p>
          </div>
        </footer>
      </main>
    </>
  )
}

export default App