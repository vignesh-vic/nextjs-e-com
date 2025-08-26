import React from 'react'

const Product_Specifications = () => {
  return (
    <div>
      <div>
      </div>
      <div className="space-y-5  text-[px] ">
        <div className="text-gray-500 text-[20px] font-semibold border-b">
          <ul className="flex pl-[8%] gap-x-10 ">
            <li> Description</li>
            <li>Highlights</li>
            <li className="border-b-2 border-black text-black">
              Specifications
            </li>
            <li> Reviews (150)</li>
          </ul>
        </div>
        <div className="flex px-[13%] py-5 text-black gap-[90px] ">

          <div className="space-y-3">
            <ul>
              <li> Sim Type : </li>
              <li> Dual Sim :</li>
              <li> Sim Size : </li>
              <li> Device Type : </li>
            </ul>
          </div>
          <div className="">
            <ul>
              <li> Single Sim, GSM</li>
              <li> No</li>
              <li> Nano SIM </li>
              <li> Smartphone </li>
            </ul>
          </div>
        </div>
        <div className="text-black font-bold  px-[10%] space-y-3">
          <h1>DESIGN:</h1>
          <div className="flex gap-[100px] px-[3%]">
            <div>
              <ul className="font-medium">
                <li>Dimensions : </li>
                <li>Weight : </li>
              </ul>
            </div>
            <div>
              <ul className="font-medium">
                <li> 138.3 x 67.1 x 7.1 mm (5.44 x 2.64 x 0.28 in)</li>
                <li> 143 g (5.04 oz) </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="text-black font-bold  px-[10%] space-y-3">
          <h1>DISPLAY:</h1>
          <div className="flex gap-[120px] px-[3%]">
            <div>
              <ul className="font-medium">
                <li> Type : </li>
                <li> Size : </li>
                <li>Resolution : </li>
                <li> Features : </li>
              </ul>
            </div>
            <div>
              <ul className="font-medium">
                <li> IPS LCD capacitive touchscreen, 16M colours</li>
                <li>4.7 inches, 60.9 cm2 </li>
                <li>750 x 1334 pixels, 16:9 ratio (~326 ppi density)</li>
                <li> Ion-strengthened glass, oleophobic coating, 3D Touch</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="text-black font-bold  px-[10%] space-y-3">
          <h1>MEMORY:</h1>
          <div className="flex gap-[150px] px-[3%]">
            <div>
              <ul className="font-medium">
                <li> RAM :</li>
                <li> Storage:</li>
                <li>Cart Solt:</li>
              </ul>
            </div>
            <div>
              <ul className="font-medium">
                <li> 2 GB</li>
                <li> 16/32/64/128 GB</li>
                <li> No</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="text-black font-bold px-[10%] space-y-3">
          <h1> CONNECTIVITY:</h1>
          <div className="flex gap-[100px] px-[3%]">
            <div>
              <ul className="font-medium">
                <li> Connectivity : </li>
                <li> 3G : </li>
                <li> 4G : </li>
                <li>Wi-Fi : </li>
                <li>Bluetooth : </li>
                <li>USB : </li>
              </ul>
            </div>
            <div>
              <ul className="font-medium">
                <li> GSM / CDMA / HSPA / EVDO / LTE</li>
                <li> Yes 1 Mbps Download</li>
                <li> Yes</li>
                <li> Yes, with Wi-Fi hotspot</li>
                <li>Yes, v4.2 A2DP, LE</li>
                <li> Yes, Proprietary v2.0.</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="text-black font-bold  px-[10%] space-y-3">
          <h1> CAMERA:</h1>
          <div className="flex gap-[50px] px-[3%]">
            <div>
              <ul className="font-medium">
                <li> Rear Camera : </li>
                <li> Features : </li>
                <li> Video Recording : </li>
                <li>Front Camera : </li>
              </ul>
            </div>
            <div>
              <ul className="font-medium">
                <li> 12 MP, f/2.2, 29mm (standard), 1/3", 1.22µm, PDAF</li>
                <li> Dual-LED dual-tone flash, HDR</li>
                <li> 2160p@30fps, 1080p@60fps,1080p@120fps, 720p@240fps</li>
                <li> 5 MP f/2.2, 31mm (standard)</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="text-black font-bold px-[10%] space-y-3">
          <h1> TECHNICAL:</h1>
          <div className="flex gap-[150px] px-[3%]">
            <div>
              <ul className="font-medium">
                <li> OS : </li>
                <li> Chipset : </li>
                <li> CPU : </li>
                <li>GPU : </li>
              </ul>
            </div>
            <div>
              <ul className="font-medium">
                <li> iOS 9, upgradable to iOS 12.3</li>
                <li> Apple A9 (14 nm)</li>
                <li> Dual-core 1.84 GHz Twister</li>
                <li> PowerVR GT7600 (six-core graphics)</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="text-black font-bold px-[10%] space-y-3">
          <h1> BATTERY:</h1>
          <div className="flex gap-[80px] px-[3%]">
            <div>
              <ul className="font-medium">
                <li> Type : </li>
                <li> Size : </li>
                <li> Stand-by Time : </li>
                <li>Talk Time : </li>
                <li>Music Play : </li>
              </ul>
            </div>
            <div>
              <ul className="font-medium">
                <li> Non-removable Li-Ion 1715 mAh battery (6.91 Wh)</li>
                <li> 1715 mAh battery (6.91 Wh)</li>
                <li> Up to 240 h (3G)</li>
                <li> Up to 14 h (3G)</li>
                <li>Up to 50 h</li>
              </ul>
            </div>
          </div>
        </div>
        <div></div>
      </div>

    </div>
  )
}

export default Product_Specifications
