import Acservicebannerimg from "../assets/services/Acservicebannerimg.jpg"
import OurservicesAC from "../assets/OurservicesAC.jpg";
import Acjetpumpimg from "../assets/services/Acjetpumpimg.jpg"
import Acdeepclean from "../assets/services/Acdeepclean.jpg"
import Acwaterleakage from "../assets/services/Acwaterleakage.jpg"
import Acgasrefill from "../assets/services/Acgasrefill.jpg"
import Acgastoppop from "../assets/services/Acgastoppop.jpg"
import Acinstallation from "../assets/services/Acinstallation.jpg"
import ACpcbboard from "../assets/services/ACpcbboard.jpg"
import CasetteAc from "../assets/services/CasetteAc.jpg"
import DuctableAcimg from "../assets/services/DuctableAcimg.jpg"
import WMbanner from "../assets/services/W.Mbanner.jpg"
import WMdeepclean from "../assets/services/W.Mdeepclean.jpg"
import WMjetpump from "../assets/services/W.Mjetpump.jpg"
import WMinlet from "../assets/services/W.Minlet.jpg"
import WMdraincomplaint from "../assets/services/W.Mdraincomplaint.jpg"
import WMvibration from "../assets/services/W.M.Vibrationcomplaintservice.jpg"
import WMboard from "../assets/services/W.MBoard.jpg"
import fridgebanner from "../assets/services/Fridgeservicebanner.jpg"
import cooling from "../assets/services/Fridgecoolingservice.jpg"
import waterleakage from "../assets/services/Fridgewaterleakage.jpg"  
import shortcircuit from "../assets/services/Fridgeshortcircuit.jpg"
import duct from "../assets/services/Fridgeductcleaning.jpg"
import board from "../assets/services/Fridgeboardservice.jpg"
import gasleaking from "../assets/services/Fridgegasleaking.jpg"
import RObanner from "../assets/services/ROpurifierservicebanner.jpg"
import OurservicesRO from "../assets/OurservicesRO.jpg";
import installation from "../assets/services/Roinstallation.jpg"
import membrane from "../assets/services/Romembrane.jpg"
import outsidefilter from "../assets/services/RoOutsidefilter.jpg"
import motor from "../assets/services/Romotor.jpg"
import OurservicesCCTVCamera from "../assets/OurservicesCCTVCamera.jpg";

export const servicesData = [
  {
    slug: "ac",
    title: "Air Conditioning Services",
    banner: Acservicebannerimg,
    subServices: [
      { 
        name: "AC Installation & Uninstallation", 
        desc: "We provide expert mounting and copper pipe insulation for new split and window AC units. Our team ensures the outdoor unit is placed correctly for heat dissipation and the indoor unit is perfectly leveled to avoid water dripping or vibration noise, providing a clean and professional look to your space.", 
        image: Acinstallation, 
      },
      { 
        name: "AC General Service", 
        desc: "Our standard AC maintenance involves a thorough cleaning of the cooling coils and filters to ensure maximum airflow. We check the motor performance and drain lines to prevent any future breakdowns, keeping your home cool and energy-efficient during the hottest months while reducing your electricity bills.", 
        image: OurservicesAC, 
      },
      { 
        name: "AC Deep Clean Service", 
        desc: "Our AC deep cleaning goes beyond basic dusting by using high-pressure jet pumps to remove stubborn dirt, mold, and allergens from the cooling coils and drainage tray. We meticulously clean the blower fan and air filters to improve airflow and air quality, ensuring your unit runs like brand new while significantly reducing your monthly electricity consumption.",
        image: Acdeepclean, 
      },
      { 
        name: "AC Jet Pump Service", 
        desc: "Using high-pressure jet pumps, we remove stubborn dust, mold, and debris trapped deep inside the indoor and outdoor units. This deep-cleaning method significantly improves air quality and cooling speed while reducing the strain on your compressor for a longer machine life and better health for your family.", 
        image: Acjetpumpimg, 
      },
      { 
        name: "AC Water Leakage Service", 
        desc: "We specialize in identifying and resolving indoor unit water dripping issues caused by clogged drain lines, tilted mounting, or cracked drain pans. Our technicians perform a thorough flush of the drainage system and check for ice formation on coils, ensuring smooth water flow and protecting your walls from moisture damage and unsightly stains.",
        image: Acwaterleakage, 
      },
      { 
        name: "AC Gas Toppop Service", 
        desc: "Our gas top-up service ensures your AC maintains the perfect refrigerant levels for maximum cooling efficiency. We don't just fill gas; we first conduct a pressure test to check for potential leaks and ensure the compressor is performing at its peak. This service restores the chilling power of your unit and prevents the compressor from overheating due to low pressure.",
        image: Acgastoppop, 
      },
      { 
        name: "AC Gas Leakage & Refilling", 
        desc: "If your AC is running but not cooling, it likely has a refrigerant leak. Our certified technicians perform a nitrogen pressure test to find the exact leak point, weld the damaged copper pipes professionally, and then refill the gas to the manufacturer-specified levels for peak cooling performance.", 
        image: Acgasrefill,
      },
      { 
        name: "Ac indoor and outdoor PCB Board service", 
        desc: "We provide advanced diagnostic and repair services for the complex Printed Circuit Boards (PCB) that control your AC's inverter technology. Whether it's a communication error between the indoor and outdoor units or a total power failure, our experts repair or replace faulty components with precision, saving you the high cost of a complete unit replacement.",
        image: ACpcbboard, 
      },
      { 
        name: "Cassette AC Service (Full Range)", 
        desc: "Specialized maintenance for ceiling-mounted Cassette units. We handle everything from high-pressure jet pump cleaning of the 4-way swing louvers to fixing the internal condensate lift pump. Whether it's gas top-ups or complex PCB repair, we ensure your commercial or large residential space stays uniformly cool.", 
        image: CasetteAc, 
      },
      { 
        name: "Ductable AC Service (Full Range)", 
        desc: "Comprehensive solutions for centralized Ductable units. Our service includes cleaning the heavy-duty filters, checking the belt tension of the blower motor, and inspecting the ductwork for air leaks. We also handle complex PCB repairs and high-capacity gas charging for industrial and large office units.", 
        image: DuctableAcimg, 
      }
    ]
  },
  {
    slug: "washing-machine",
    title: "Washing Machine Services",
    banner: WMbanner,
    subServices: [
      { 
        name: "Washing Machine Deep Clean service", 
        desc: "Over time, dirt and detergent residue build up behind the drum, causing odors and stains on clothes. We disassemble the inner tub and use high-pressure cleaning to remove every trace of scale and bacteria, making your machine as hygienic as a brand-new one and increasing its lifespan.",
        image: WMdeepclean, 
      },
      { 
        name: "Washing Machine Jet Pump service", 
        desc: "Our specialized jet pump service utilizes high-velocity water streams to flush out stubborn debris and lint from hard-to-reach internal components. This deep-pressure treatment clears out the outer tank and connecting hoses, ensuring that no stagnant water or grime remains to contaminate your fresh laundry loads.", 
        image: WMjetpump, 
      },
       { 
        name: "Washing Machine Inlet-Water complaint service", 
        desc: "If your machine is filling slowly or not at all, we perform a complete check of the inlet valves, solenoid filters, and water pressure sensors. We clear sediment blockages and replace faulty intake components to restore the correct water flow, ensuring your wash cycles start promptly and operate with the precise water levels required.", 
        image: WMinlet,
      },
       { 
        name: "Washing Machine Drain complaint service", 
        desc: "Drainage issues can lead to soggy clothes and standing water inside the drum. Our technicians inspect the drain pump, bellows, and outlet hoses for obstructions like coins, lint, or mechanical failure. We ensure the waste-water system is completely clear and the pump is functioning at full capacity for a dry and successful spin cycle.", 
        image: WMdraincomplaint, 
      },
       { 
        name: "Washing Machine Vibration complaint service", 
        desc: "Excessive noise or 'walking' during the spin cycle is often caused by worn shock absorbers, unbalanced tubs, or faulty suspension springs. We recalibrate the machine's leveling and inspect the dampening system to absorb vibrations effectively, protecting your machine’s internal frame and providing a silent, stable laundry experience.", 
        image: WMvibration, 
      },
       { 
        name: "Washing Machine Board complaint service", 
        desc: "The Control PCB is the brain of your washing machine, managing every timer and sensor. When your machine displays error codes or fails to respond, our electronics experts diagnose the circuit board to repair micro-component failures or sensor-link issues, providing a cost-effective alternative to expensive total board replacements.", 
        image: WMboard, 
      }
    ]
  },
  {
    slug: "fridge",
    title: "Refrigerator Services",
    banner: fridgebanner,
    subServices: [
      { 
        name: "Fridge Cooling & Gas Service", 
        desc: "If your refrigerator's freezer is working but the main compartment is warm, we check the air circulation fans and the gas pressure. We provide professional gas recharging and fix compressor starting issues to ensure your food stays fresh and safe for longer periods while maintaining low power consumption.", 
        image: cooling, 
      },
      { 
        name: "Fridge Water Leakage Service", 
        desc: "Water pooling at the bottom of your fridge or leaking from the front is usually caused by a clogged defrost drain or a cracked drain pan. Our technicians thoroughly clear the drainage line and inspect the door gaskets for a perfect seal, preventing moisture buildup and ensuring your kitchen floor stays dry and safe.", 
        image: waterleakage,  
      },  
      { 
        name: "Fridge Short Circuit Service", 
        desc: "A short circuit can cause your fridge to trip the main MCB or stop working entirely due to faulty wiring or compressor grounding. We conduct a comprehensive electrical safety audit, checking the compressor terminals, thermostat wiring, and power cords for insulation failure, ensuring your appliance operates safely without any risk of electric shock.", 
        image: shortcircuit, 
      },
      { 
        name: "Fridge Duct Cleaning Service", 
        desc: "Over time, ice buildup and debris can block the internal air ducts, preventing cold air from reaching the lower compartments. We perform a professional duct cleaning and defrosting service to restore unobstructed airflow between the freezer and the fridge, ensuring uniform cooling and preventing the growth of odor-causing bacteria in the air passages.",
        image: duct, 
      },
      { 
        name: "Fridge Board Service", 
        desc: "Modern inverter and frost-free refrigerators rely on a complex Main Power Board (PCB) to manage cooling cycles and defrosting timers. If your fridge has erratic cooling or doesn't start, our experts diagnose the board to repair sensor errors or circuit failures, providing a high-precision fix that avoids the high cost of a total unit replacement.",
        image: board,
      },
      { 
        name: "Fridge Gas Leakage Service", 
        desc: "Low cooling is often a sign of a refrigerant leak within the sealed system. We use advanced pressure testing to locate microscopic leaks in the condenser or evaporator coils, perform professional brazing to seal the puncture, and then provide a vacuum-tested gas recharge to restore the factory-standard chilling performance of your refrigerator.",
        image: gasleaking, 
      }
    ]
  },
  {
    slug: "ro-purifier",
    title: "RO Water Purifier Services",
    banner: RObanner,
    subServices: [
      { 
        name: "Complete RO Service", 
        desc: "We perform a total health check of your water purifier, including membrane testing and filter replacement. Our technicians clean the storage tank thoroughly and ensure the TDS levels are perfectly adjusted to provide you with healthy, pure, and safe drinking water for your entire family.", 
        image: OurservicesRO, 
      },
      { 
        name: "RO Purifier Installation", 
        desc: "We provide expert wall-mounting and plumbing integration for all types of RO, UV, and UF purifiers. Our team ensures the inlet water connection is leak-proof and the reject-water line is placed optimally for drainage. We perform an initial TDS calibration after setup to ensure your new system delivers the highest quality drinking water from the very first glass.",
        image: installation, 
      },
      { 
        name: "RO Purifier Membrane Service", 
        desc: "RO membrane is the heart of your purifier, responsible for removing dissolved salts and heavy metals. When TDS levels rise or water flow slows down, we perform a professional membrane replacement using high-rejection elements. This service restores the purity of your water and ensures that even the smallest contaminants are effectively filtered out.",
        image: membrane, 
      },
      { 
        name: "RO Purifier Outside Filter (Pre-Filter) Service", 
        desc: "The outside pre-filter protects your main system by capturing sand, mud, and large particles before they enter the machine. We replace the spun filter candle and clean the housing to prevent blockages, which significantly extends the life of your internal expensive filters and ensures a consistent flow of water even in areas with high sediment.",
        image: outsidefilter, 
      },
      { 
        name: "RO Purifier Motor (Booster Pump) Service", 
        desc: "If your purifier is making a loud vibrating noise or not producing water, the booster pump may be failing. We diagnose motor pressure issues and repair or replace the pump to ensure the water reaches the membrane with sufficient force for the osmosis process. This service ensures your machine runs quietly and fills the storage tank at maximum efficiency.",
        image: motor, 
      }
    ]
  },
  {
    slug: "cctv",
    title: "CCTV Camera Services",
    banner: OurservicesCCTVCamera,
    subServices: [
      { 
        name: "Professional Installation", 
        desc: "Enhance your security with our expert CCTV setup. we mount cameras at strategic angles to eliminate blind spots, configure the DVR/NVR for recording, and set up remote mobile viewing so you can monitor your home or business from anywhere in the world with total peace of mind.", 
        image: OurservicesCCTVCamera, 
      }
    ]
  }
];