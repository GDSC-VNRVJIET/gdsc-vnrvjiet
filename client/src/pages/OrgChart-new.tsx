import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import leadimg from "./images/dushyanth.png";
import colead from "./images/rishab.png";
import weblead from "./images/rishabh.png";
import managelead from "./images/shivesh.png";
import designlead from "./images/vinay.png";
import cplead from "./images/jayachandra.png";
import mllead from "./images/akhil.png";
import jayasreeimg from "./Domain Info/images/WEB DEV/Jayasree Gondipalle.png";
import jahnaviimg from "./Domain Info/images/WEB DEV/sai jahnavi.png";
import hasnikaimg from "./Domain Info/images/WEB DEV/hasnika.png";
import anitejimg from "./Domain Info/images/WEB DEV/Anitej.png";
import varunimg from "./Domain Info/images/WEB DEV/Varun.jpg";
import dedeepyaimg from "./Domain Info/images/WEB DEV/Vellanki Chenchu Dedeepya .jpg";
import bhanuprakash from "./Domain Info/images/CP/bhanuparakash.png";
import pavankumar from "./Domain Info/images/CP/pavankumar.png";
import harshaimg from "./Domain Info/images/CP/harsha.png";
import divyaimg from "./Domain Info/images/CP/Divya Sri.jpg";
import vighneshimg from "./Domain Info/images/CP/VighneshVangari.jpg";
import amruthaimg from "./Domain Info/images/CP/Amrutha_Tamada.jpg";
import sahithiimg from "./Domain Info/images/MANAGEMENT/sahithi.png";
import vinayimg from "./Domain Info/images/TandC/vinayg.png";
import jahnavireddyimg from "./Domain Info/images/AppDev/jahnavi.png";
import rakshitaimg from "./Domain Info/images/MANAGEMENT/sairakshita.png";
import sadhikimg from "./Domain Info/images/MANAGEMENT/Sadhik.jpg";
import harikaG from "./Domain Info/images/MANAGEMENT/harika-g.png";
import sathwikaimg from "./Domain Info/images/MANAGEMENT/sathwika.png";
import spoorthyimg from "./Domain Info/images/MANAGEMENT/spoorthy.png";
import nikhitaimg from "./Domain Info/images/WomenInTech/nikhita.png";
import suryaimg from "./Domain Info/images/ML/suryateja.png";
import sharanimg from "./Domain Info/images/ML/SRI SHARAN TEJ.jpg";
import keerthikaimg from "./Domain Info/images/ML/keerthika.png";
import nikhithaR from "./Domain Info/images/ML/nikhitha-r.png";
import yasaswiniimg from "./Domain Info/images/WomenInTech/yasaswini devi.png";
import bharathimg from "./Domain Info/images/ML/bharathchandra.png";
import vishwaimg from "./Domain Info/images/ML/Viswa Prateek Tummala .jpg";
import poojaimg from "./Domain Info/images/design/pooja.png";
import rishithaY from "./Domain Info/images/design/rishitha-y.png";
import anirudhY from "./Domain Info/images/design/anirudh-y.png";
import aryaY from "./Domain Info/images/design/arya-y.png";
import tanmayeeY from "./Domain Info/images/design/tanmayee-y.png";
import siddeshwariimg from "./Domain Info/images/design/siddeshwari.png";
import praneethaimg from "./Domain Info/images/design/praneetha.png";
import praneethaY from "./Domain Info/images/design/praneetha-y.png";
import chanirudhimg from "./Domain Info/images/design/anirudh.png";
import abdulraheemimg from "./Domain Info/images/design/Abdul Raheem.png";
import abhishekimg from "./Domain Info/images/design/abhishek.png";
import hindusriimg from "./Domain Info/profile_images/Design_SM/hindu sri.png";
import zakiimg from "./Domain Info/images/design/mdZaki.png";
import pavitraimg from "./Domain Info/images/design/pavitra.png";
import bharathsirimg from "./images/facultyCord copy.jpg";
import ashraya from "./Domain Info/images/TandC/ashraya.png";
import vardhan from "./Domain Info/images/TandC/M INDRANEELI VARDHAN.png";
import mahesh from "./Domain Info/images/TandC/Mahesh Patnala.png";
import akhilimg from "./Domain Info/images/AppDev/Akhil.png";
import shivaimg from "./Domain Info/images/AppDev/appdev2.png";
import venkatagauravimg from "./Domain Info/images/Hardware/emani venkata gaurav.png";
import harshithaimg from "./Domain Info/images/Hardware/sri harshitha yalla.png";
import hardwarelead from "./Domain Info/images/Hardware/avaneesh.png";
import tanmayeeimg from "./Domain Info/images/design/tanmayee_lead.png";
import aryaimg from "./Domain Info/images/design/aryajoshi.png";
import rishithaimg from "./Domain Info/images/design/rishitha.png";
import srikruthiimg from "./Domain Info/images/MANAGEMENT/srikruthi.png";
import abhijeetimg from "./Domain Info/images/MANAGEMENT/Abhijeet.png";
import lakshitaimg from "./Domain Info/images/WEB DEV/lakshita.png";
import manikantaimg from "./Domain Info/images/WEB DEV/manikanta.png";
import karthikimg from "./Domain Info/images/WEB DEV/karthik.png";
import sailokesh from "./Domain Info/images/CP/lokesh.png";
import udhayB from "./Domain Info/images/CP/udhay-b.png";
import vishnuvardhan from "./Domain Info/images/CP/vishnuvardhan.png";
import udayyadav from "./Domain Info/images/CP/cp_lead.png";
import harikaimg from "./Domain Info/images/MANAGEMENT/Management_lead.png";
import jahnaviG from "./Domain Info/images/MANAGEMENT/jahnavi-g.png";
import sahithiG from "./Domain Info/images/MANAGEMENT/sahithi-g.png";
import UdaySagar from "./Domain Info/images/AppDev/uday_appLead.png";
import VinayKumar from "./Domain Info/images/AppDev/vinaykumar.png";
import Harshitha from "./Domain Info/images/TandC/harshitha_lead.png";
import Shahid from "./Domain Info/images/TandC/shahidHameed-lead.png";
import harshithaG from "./Domain Info/images/TandC/harshitha-g.png";
import shahidG from "./Domain Info/images/TandC/shahid-g.png";
import Dhruva from "./Domain Info/images/Hardware/dhruva.png";
import nishmaimg from "./Domain Info/images/Hardware/nishma.png";
import durgamadhavimg from "./Domain Info/images/Hardware/durga.png";
import roshiniimg from "./Domain Info/images/WomenInTech/roshini_lead.png";
import siddharth from "./Domain Info/images/ML/siddharth.png";
import udaysagar from "./Domain Info/profile_images/AppDev/uday_appLead.png";
import udayB from "./Domain Info/images/AppDev/uday-b.png";
import roshini from "./Domain Info/images/WomenInTech/roshini_lead.png";
import roshiniY from "./Domain Info/images/WomenInTech/roshini-y.png";
import lakshitha from "./Domain Info/images/WEB DEV/lakshita.png";
import jayasreeG from "./Domain Info/images/WEB DEV/jayasree-g.png";
import durgamadhav from "./Domain Info/images/Hardware/hardware_lead.png";
import vishnuvardhanimg from "./Domain Info/images/design/vishnuvardhan.png";
import sarvani from "./Domain Info/images/MANAGEMENT/sarvani.png";
import RiteshImg from "./Domain Info/profile_images/WebDev/ritesh.png";
import ManikantaImg from "./Domain Info/images/WEB DEV/manikanta.png";
import KruthiImg from "./Domain Info/profile_images/Sri Kruthi.png";
import TanmayeeImg from "./Domain Info/profile_images/Design_SM/tanmayee_lead.png";
import UdayImg from "./Domain Info/images/CP/cp_lead.png";
import ShahidImg from "./Domain Info/profile_images/CS/shahidHameed-lead.png";
import NikhilImg from "./Domain Info/profile_images/Management/nikhil.png";
import AbhijeetImg from "./Domain Info/profile_images/Outreach/Abhijeet Jetti.png";
import akashImg from "./Domain Info/profile_images/AIML/akash.png";
import manikantaG from "./Domain Info/images/WEB DEV/manikanta-g.png";
import lakshitaG from "./Domain Info/images/WEB DEV/lakshita-g.png";
import autiSahasraImg from "./Domain Info/images/WomenInTech/auti_sahasra.jpg";
import kampalliPallaviImg from "./Domain Info/images/WomenInTech/kampalli_pallavi.jpg";
import yasaswiniLeadImg from "./Domain Info/images/WomenInTech/yasaswini_lead.jpg";
import sriHansikaLeadImg from "./Domain Info/images/WEB DEV/sri_hansika_lead.png";
import amruthImg from "./Domain Info/images/WEB DEV/amruth.png";
import santoshImg from "./Domain Info/images/WEB DEV/santosh.png";
import sruthiSamiImg from "./Domain Info/images/WEB DEV/sruthi_sami.png";
import pavanKumarLeadImg from "./Domain Info/images/CP/pavan_kumar_lead.jpg";
import khyathamPratikshaImg from "./Domain Info/images/CP/khyatham_pratiksha_reddy.jpg";
import pSaiCharanImg from "./Domain Info/images/CP/p_sai_charan.jpg";
import sNaveenImg from "./Domain Info/images/CP/s_naveen.jpg";
import saiRitheshLeadImg from "./Domain Info/images/AppDev/sai_rithesh_lead.jpg";
import dPranaviImg from "./Domain Info/images/AppDev/d_pranavi.jpg";
import satyaPrakashImg from "./Domain Info/images/AppDev/satya_prakash.jpg";
import pavitraLeadImg from "./Domain Info/images/design/pavitra_lead.jpg";
import ashwithaImg from "./Domain Info/images/design/ashwitha.jpg";
import geethikaImg from "./Domain Info/images/design/geethika.jpg";
import krishnaTejaImg from "./Domain Info/images/design/krishna_teja.jpg";
import sriCharanImg from "./Domain Info/images/design/sri_charan.jpg";
import vaishnaviImg from "./Domain Info/images/design/vaishnavi.jpg";
import abdulRaheemLeadImg from "./Domain Info/images/design/abdul_raheem_lead.jpg";
import sriHarshithaLeadImg from "./Domain Info/images/Hardware/sri_harshitha_lead.jpg";
import nithyaHasiniImg from "./Domain Info/images/Hardware/nithya_hasini.jpg";
import nSiddharthaImg from "./Domain Info/images/Hardware/n_siddhartha.jpg";
import akashLead2027Img from "./Domain Info/images/ML/akash_lead_2027.jpg";
import kaushikPLeadImg from "./Domain Info/images/ML/kaushik_p_lead.jpg";
import vikramadityaImg from "./Domain Info/images/ML/vikramaditya_sai_p.jpg";
import jignaImg from "./Domain Info/images/ML/jigna.jpg";
import bShashankImg from "./Domain Info/images/TandC/b_shashank.jpg";
import shaunAngelImg from "./Domain Info/images/TandC/shaun_angel.jpg";
import ashrayaLeadImg from "./Domain Info/images/TandC/ashraya_lead.jpg";
import vardhanLeadImg from "./Domain Info/images/TandC/vardhan_lead.jpg";
import bhanuPrakashCoLeadImg from "./images/bhanu_prakash_colead.jpg";
import dlSarvaniLeadImg from "./images/dl_sarvani_lead.jpg";
import rSathwikaLeadImg from "./Domain Info/images/MANAGEMENT/r_sathwika_reddy_lead.jpg";
import vindyaDImg from "./Domain Info/images/MANAGEMENT/vindya_d.jpg";
import anishImg from "./Domain Info/images/MANAGEMENT/anish.jpg";
import nischalImg from "./Domain Info/images/MANAGEMENT/nischal.jpg";
import rakshithaImg from "./Domain Info/images/MANAGEMENT/rakshitha.jpg";
import Popover from "./Popover";
import GlassCard from "./GlassCard";
import star from "../orgchart/star.png"
import { BsInstagram, BsLinkedin } from "react-icons/bs";
import "../styles/org.css";
import slants from "../orgchart/slants.png";
import brackets from "../orgchart/brackets.png"
import doodles from "../orgchart/doodles.png"
import arrow from "../orgchart/arrow.png"
import arc from "../orgchart/arc.png"

interface Person {
  role: string
  name: string
  img: string
  description?: string
  linkedin?: string
}
interface Coordinator { name: string; img: string }
interface Volunteer { name: string; img: string }
interface DomainLead extends Person { coordinators: Coordinator[]; volunteers: Volunteer[]; type?: string; headerColor?: string }
interface OrgChartData { facultyAdvisor: Person; lead: Person; domainLeads: DomainLead[] }

const data2026: OrgChartData = {
  facultyAdvisor: {
    role: "Faculty Advisor",
    name: "Bharath Sir",
    img: bharathsirimg,
    description: "Dr. Bharath Kumar Chowdary is the faculty advisor of the Google Developer Groups chapter at VNRVJIET. He mentors students in building technical communities and encourages innovation through collaborative projects.",
    linkedin: "https://www.linkedin.com/in/bharath-kumar-chowdary"
  },
  lead: { role: "", name: "Sri Kruthi", img: KruthiImg },

  domainLeads: [
    {
      role: "Co ",
      name: "Sri Manikanta",
      img: ManikantaImg,
      coordinators: [],
      volunteers: [],
    },
    {
      role: "Outreach",
      name: "Abhijeet Jetti",
      img: AbhijeetImg,
      coordinators: [],
      volunteers: [],
    },
    {
      role: "WebDev",
      name: "Lakshita Goyal",
      img: lakshitha,
      coordinators: [
        { name: "Sri Hasnika Venigalla", img: hasnikaimg },
        { name: "Anitej Annabattuni", img: anitejimg },
        { name: "Sai Ritesh Domakuntla", img: RiteshImg }
      ],
      volunteers: [

      ],
      type: "technical",
    },
    {
      role: "CP",
      name: "G Udhay Yadav",
      img: UdayImg,
      coordinators: [
        { name: "Kanakamedala Bhanu Prakash", img: bhanuprakash },
        { name: "K Pavan Kumar", img: pavankumar }
      ],
      volunteers: [
      ],
      type: "technical",
    },
    {
      role: "Management",
      name: "Harika",
      img: harikaimg,
      coordinators: [
        { name: "Revoori Sathwika Reddy", img: sathwikaimg },
        { name: "Sarvani", img: sarvani },
        { name: "Spoorthy Boga", img: spoorthyimg },
        { name: "Nikhil Chanda", img: NikhilImg }
      ],
      volunteers: [
      ],
      type: "nonTechnical",
    },
    {
      role: "AIML",
      name: "Siddharth",
      img: siddharth,
      coordinators: [
        //{ name: "Keerthika", img: keerthikaimg },
        // { name: "Roshini", img: roshiniimg },
        //{ name: "Bharath Chandra", img: bharathimg },
        { name: "Akash", img: akashImg },
      ],
      volunteers: [
      ],
      type: "technical",
    },
    {
      role: "Design and Social Media",
      name: "Vishnu Vardhan",
      img: vishnuvardhanimg,
      coordinators: [
        { name: "Abdul Raheem", img: abdulraheemimg },
        { name: "Abhishek Pothanagari", img: abhishekimg },
        { name: "Hindu Sri Jupelli", img: hindusriimg },
        { name: "Md Zaki", img: zakiimg },
        { name: "Pavitra Jasti", img: pavitraimg }
      ],
      volunteers: [
      ],
      type: "nonTechnical",
    },


    {
      role: "AppDev",
      name: "Uday Sagar",
      img: udaysagar,
      coordinators: [
        { name: "Akhil", img: akhilimg },
        { name: "Shiva", img: shivaimg }
      ],
      volunteers: [],
      type: "technical",
    },
    {
      role: "Design and Social Media",
      name: "Tanmayee Kyram",
      img: TanmayeeImg,
      coordinators: [
        { name: "Abdul Raheem", img: abdulraheemimg },
        { name: "Abhishek Pothanagari", img: abhishekimg },
        { name: "Hindu Sri Jupelli", img: hindusriimg },
        { name: "Md Zaki", img: zakiimg },
        { name: "Pavitra Jasti", img: pavitraimg }
      ],
      volunteers: [
      ],
      type: "nonTechnical",
    },
    {
      role: "Testing and Cybersecurity",
      name: "Shahid Ameed",
      img: ShahidImg,
      coordinators: [
        { name: "Ashraya Yelisetty", img: ashraya },
        { name: "M INDRANEELI VARDHAN ", img: vardhan },
        { name: "Mahesh Patnala", img: mahesh }
      ],
      volunteers: [],
      type: "technical",
    },


    {
      role: "Hardware",
      name: "Durga Madhav",
      img: durgamadhav,
      coordinators: [
        { name: "Emani Venkata Gaurav", img: venkatagauravimg },
        { name: "Sri Harshitha Yalla", img: harshithaimg }
      ],
      volunteers: [],
      type: "non technical"
    },
    {
      role: "Testing and Cybersecurity",
      name: "Harshitha Mandadi",
      img: Harshitha,
      coordinators: [
        { name: "Ashraya Yelisetty", img: ashraya },
        { name: "M INDRANEELI VARDHAN ", img: vardhan },
        { name: "Mahesh Patnala", img: mahesh }
      ],
      volunteers: [],
      type: "technical",
    },
    {
      role: "Women In Tech",
      name: "Roshini Kotagiri",
      img: roshini,
      coordinators: [
        { name: "Yasaswini Devi", img: yasaswiniimg }
      ],
      volunteers: [],
      type: "technical",
    },

  ],
};

const data2027: OrgChartData = {
  ...data2026,
  lead: { role: "", name: "D L Sarvani", img: dlSarvaniLeadImg },
  domainLeads: data2026.domainLeads.flatMap((domain) => {
    if (domain.role === "Outreach") {
      return [];
    }
    if (domain.role.trim() === "Co") {
      return {
        ...domain,
        name: "Bhanu Prakash",
        img: bhanuPrakashCoLeadImg,
        headerColor: "#4285F4",
      };
    }
    if (domain.role === "WebDev") {
      return {
        ...domain,
        name: "Sri Hansika Venigalla",
        img: sriHansikaLeadImg,
        headerColor: "#4285F4",
        coordinators: [
          { name: "Amruth", img: amruthImg },
          { name: "Santosh", img: santoshImg },
          { name: "Sruthi", img: sruthiSamiImg },
        ],
      };
    }
    if (domain.role === "CP") {
      return {
        ...domain,
        name: "Pavan Kumar",
        img: pavanKumarLeadImg,
        headerColor: "#34A853",
        coordinators: [
          { name: "Khyatham Pratiksha Reddy", img: khyathamPratikshaImg },
          { name: "P Sai Charan", img: pSaiCharanImg },
          { name: "S Naveen", img: sNaveenImg },
        ],
      };
    }
    if (domain.role === "Management") {
      return {
        ...domain,
        name: "R. Sathwika Reddy",
        img: rSathwikaLeadImg,
        headerColor: "#FF73B0",
        coordinators: [
          { name: "Vindya D", img: vindyaDImg },
          { name: "Anish", img: anishImg },
          { name: "Nischal", img: nischalImg },
          { name: "Rakshitha", img: rakshithaImg },
        ],
      };
    }
    if (domain.role === "AIML") {
      const aimlCoordinators = [
        { name: "Vikramaditya Sai P", img: vikramadityaImg },
        { name: "Jigna", img: jignaImg },
      ];
      return [
        {
          ...domain,
          name: "Akash",
          img: akashLead2027Img,
          headerColor: "#4285F4",
          coordinators: aimlCoordinators,
        },
        {
          ...domain,
          name: "Kaushik P",
          img: kaushikPLeadImg,
          headerColor: "#4285F4",
          coordinators: aimlCoordinators,
        },
      ];
    }
    if (domain.role === "AppDev") {
      return {
        ...domain,
        name: "Sai Rithesh Domakuntla",
        img: saiRitheshLeadImg,
        headerColor: "#F9AB00",
        coordinators: [
          { name: "D Pranavi", img: dPranaviImg },
          { name: "Satya Prakash", img: satyaPrakashImg },
        ],
      };
    }
    if (domain.role === "Design and Social Media" && domain.name === "Vishnu Vardhan") {
      return {
        ...domain,
        name: "Pavitra",
        img: pavitraLeadImg,
        headerColor: "#4285F4",
        coordinators: [
          { name: "Ashwitha", img: ashwithaImg },
          { name: "Geethika", img: geethikaImg },
          { name: "Krishna Teja", img: krishnaTejaImg },
          { name: "Sri Charan", img: sriCharanImg },
          { name: "Vaishnavi", img: vaishnaviImg },
        ],
      };
    }
    if (domain.role === "Design and Social Media" && domain.name === "Tanmayee Kyram") {
      return {
        ...domain,
        name: "Abdul Raheem",
        img: abdulRaheemLeadImg,
        headerColor: "#4285F4",
        coordinators: [
          { name: "Ashwitha", img: ashwithaImg },
          { name: "Geethika", img: geethikaImg },
          { name: "Krishna Teja", img: krishnaTejaImg },
          { name: "Sri Charan", img: sriCharanImg },
          { name: "Vaishnavi", img: vaishnaviImg },
        ],
      };
    }
    if (domain.role === "Hardware") {
      return {
        ...domain,
        name: "Sri Harshitha Yalla",
        img: sriHarshithaLeadImg,
        headerColor: "#FF73B0",
        coordinators: [
          { name: "Nithya Hasini", img: nithyaHasiniImg },
          { name: "N Siddhartha", img: nSiddharthaImg },
        ],
      };
    }
    if (domain.role === "Testing and Cybersecurity" && domain.name === "Shahid Ameed") {
      return {
        ...domain,
        name: "Ashraya",
        img: ashrayaLeadImg,
        headerColor: "#34A853",
        coordinators: [
          { name: "B Shashank", img: bShashankImg },
          { name: "Shaun Angel", img: shaunAngelImg },
        ],
      };
    }
    if (domain.role === "Testing and Cybersecurity" && domain.name === "Harshitha Mandadi") {
      return {
        ...domain,
        name: "Vardhan",
        img: vardhanLeadImg,
        headerColor: "#34A853",
        coordinators: [
          { name: "B Shashank", img: bShashankImg },
          { name: "Shaun Angel", img: shaunAngelImg },
        ],
      };
    }
    if (domain.role === "Women In Tech") {
      return {
        ...domain,
        name: "Yasaswini",
        img: yasaswiniLeadImg,
        headerColor: "#F9AB00",
        coordinators: [
          { name: "Pallavi Kampalli", img: kampalliPallaviImg },
          { name: "Auti Sahasra", img: autiSahasraImg },
        ],
      };
    }
    return domain;
  }).sort((a, b) => a.role.trim().localeCompare(b.role.trim())),
};
const data2025: OrgChartData = {
  facultyAdvisor: {
    role: "Faculty Advisor",
    name: "Bharath Sir",
    img: bharathsirimg,
    description: "Dr. Bharath Kumar Chowdary is the faculty advisor of the Google Developer Groups chapter at VNRVJIET. He mentors students in building technical communities and encourages innovation through collaborative projects.",
    linkedin: "https://www.linkedin.com/in/bharath-kumar-chowdary"
  },
  lead: { role: "", name: "Jayasree Gondipalle", img: jayasreeimg },

  domainLeads: [
    {
      role: "Co",
      name: "Sahithi Kolla",
      img: sahithiimg,
      coordinators: [],
      volunteers: [],
    },
    {
      role: "WebDev",
      name: "Sai Jahnavi",
      img: jahnaviimg,
      coordinators: [
        { name: "Sri Manikanta", img: manikantaG },
        { name: "Karthik", img: karthikimg },
        { name: "Lakshita", img: lakshitaG },
      ],
      volunteers: [

      ],
      type: "technical",
    },
    {
      role: "CP",
      name: "Harsha Vardhan",
      img: harshaimg,
      coordinators: [
        { name: "Sai Lokesh", img: sailokesh },
        { name: "N Vishnu Vardhan", img: vishnuvardhan },
        { name: "G Udhay Yadav", img: udhayB }
      ],
      volunteers: [
      ],
      type: "technical",
    },
    {
      role: "Management",
      name: "Sai Rakshita Narsingh",
      img: rakshitaimg,
      coordinators: [
        { name: "Sri Kruthi", img: srikruthiimg },
        { name: "Abhijeet", img: abhijeetimg },
        { name: "Harika", img: harikaG },
      ],
      volunteers: [
      ],
      type: "nonTechnical",
    },
    {
      role: "AIML",
      name: "Surya Teja Chittiprolu",
      img: suryaimg,
      coordinators: [
        { name: "Keerthika", img: keerthikaimg },
        // { name: "Roshini", img: roshiniimg },
        { name: "Bharath Chandra", img: bharathimg },
      ],
      volunteers: [
      ],
      type: "technical",
    },
    {
      role: "Design",
      name: "Siddeshwari A",
      img: siddeshwariimg,
      coordinators: [
        { name: "Ch. Anirudh", img: anirudhY },
        { name: "Arya Joshi", img: aryaY },
        { name: "Rishitha", img: rishithaY },
        { name: "Tanmayee Kyram", img: tanmayeeY }
      ],
      volunteers: [
      ],
      type: "nonTechnical",
    },
    {
      role: "Social Media",
      name: "Pavanpraneetha Kunuku",
      img: praneethaimg,
      coordinators: [
        { name: "Ch.Anirudh", img: chanirudhimg },
        { name: "Tanmayee Kyram", img: tanmayeeimg },
        { name: "Arya Joshi", img: aryaimg },
        { name: "Rishitha", img: rishithaimg }
      ],
      volunteers: [],
      type: "nonTechnical",
    },
    {
      role: "Testing and Cybersecurity",
      name: "Vinay Gajula",
      img: vinayimg,
      coordinators: [
        { name: "Harshitha Mandadi", img: harshithaG },
        { name: "Shahid", img: shahidG },
      ],
      volunteers: [],
      type: "technical",
    },
    {
      role: "AppDev",
      name: "Jahnavi Reddy",
      img: jahnavireddyimg,
      coordinators: [
        { name: "Uday Sagar", img: udayB },
        { name: "Vinay Kumar", img: VinayKumar }
      ],
      volunteers: [],
      type: "technical",
    },
    {
      role: "Hardware",
      name: "Avaneesh",
      img: hardwarelead,
      coordinators: [
        { name: "Nishma Reddy", img: nishmaimg },
        { name: "Durga Madhav", img: durgamadhavimg },
        { name: "Dhruva", img: Dhruva }
      ],
      volunteers: [],
      type: "non technical"
    },
    {
      role: "Women In Tech",
      name: "Nikhita Kashyap D",
      img: nikhitaimg,
      coordinators: [
        { name: "Roshini Kotagiri", img: roshiniY }
      ],
      volunteers: [],
      type: "technical",
    },

  ],
};
const data2024: OrgChartData = {
  facultyAdvisor: {
    role: "Faculty Advisor",
    name: "Bharath Sir",
    img: bharathsirimg,
    description: "Dr. Bharath Kumar Chowdary is the faculty advisor of the Google Developer Groups chapter at VNRVJIET. He mentors students in building technical communities and encourages innovation through collaborative projects.",
    linkedin: "https://www.linkedin.com/in/bharath-kumar-chowdary"
  },
  lead: { role: "", name: "Dushyanth", img: leadimg },
  domainLeads: [
    {
      role: "Co",
      name: "Rishab",
      img: colead,
      coordinators: [],
      volunteers: [],
    },
    {
      role: "WebDev",
      name: "Manideep",
      img: weblead,
      coordinators: [
        { name: "Jayasree", img: jayasreeG },
        { name: "Sai Jahnavi", img: jahnaviimg },
      ],
      volunteers: [
        { name: "Varun", img: varunimg },
        { name: "Dedeepya", img: dedeepyaimg },
      ],
    },
    {
      role: "CP",
      name: "Jayachandra",
      img: cplead,
      coordinators: [
        { name: "Harsha Vardhan", img: harshaimg },
      ],
      volunteers: [
        { name: "Vighnesh", img: vighneshimg },
        { name: "Divya Sri", img: divyaimg },
        { name: "Amrutha", img: amruthaimg },
      ],
    },
    {
      role: "Management",
      name: "Shivesh",
      img: managelead,
      coordinators: [
        { name: "Sahithi", img: sahithiG },
        { name: "Vinay Kalyan", img: vinayimg },
        { name: "Jahnavi Reddy", img: jahnaviG },
        { name: "Sai Rakshitha", img: rakshitaimg },
      ],
      volunteers: [
        { name: "Sadhik", img: sadhikimg },
        { name: "Sri Kruthi", img: srikruthiimg },
        { name: "Abhijeet", img: abhijeetimg },
      ],
    },
    {
      role: "ML",
      name: "Akhil",
      img: mllead,
      coordinators: [
        { name: "Nikhita Kashyap", img: nikhithaR },
        { name: "Surya Teja", img: suryaimg },
      ],
      volunteers: [
        { name: "Sri Sharan Tej", img: sharanimg },
        { name: "Keerthika", img: keerthikaimg },
        { name: "Bharath Chandra", img: bharathimg },
        { name: "Vishwa Prateek", img: vishwaimg },
      ],
    },
    {
      role: "Design",
      name: "Vinay",
      img: designlead,
      coordinators: [
        { name: "Pooja Siri", img: poojaimg },
        { name: "Siddeshwari", img: siddeshwariimg },
        { name: "Pavan Praneetha", img: praneethaY },
      ],
      volunteers: [
        { name: "Ch. Anirudh", img: chanirudhimg },
        { name: "Arya Joshi", img: aryaimg },
        { name: "Rishitha", img: rishithaimg },
      ],
    },

  ],
};

const headerColors = ["#F9AB00", "#34A853", "#4285F4", "#34A853", "#FF73B0", "#F9AB00", "#4285F4", "#34A853", "#4285F4", "#4285F4", "#F9AB00", "#4285F4", "#FF73B0"];

const doodleFade = "linear-gradient(to bottom, transparent, #000 120px, #000 calc(100% - 200px), transparent calc(100% - 40px))";

const isCoLead = (person: DomainLead) => person.role.trim() === "Co";

interface DomainGroup extends DomainLead { leads: DomainLead[] }

const groupByDomain = (people: DomainLead[]): DomainGroup[] => {
  const groups: DomainGroup[] = [];
  people.forEach((person, i) => {
    const existing = groups.find((group) => group.role === person.role);
    if (existing) {
      existing.leads.push(person);
      return;
    }
    groups.push({
      ...person,
      headerColor: person.headerColor || headerColors[i % headerColors.length],
      coordinators: [...person.coordinators].sort((a, b) => a.name.trim().localeCompare(b.name.trim())),
      leads: [person],
    });
  });
  return groups;
};

const arrangeRows = (groups: DomainGroup[]): DomainGroup[][] => {
  const singles = groups.filter((group) => group.leads.length === 1);
  const pairs = groups.filter((group) => group.leads.length > 1);
  const rows: DomainGroup[][] = [];
  const openingRows = Math.max(0, Math.floor((singles.length - pairs.length) / 3));
  for (let i = 0; i < openingRows; i++) {
    rows.push(singles.splice(0, 3));
  }
  pairs.forEach((pair, i) => {
    const single = singles.splice(0, 1);
    rows.push(i % 2 === 0 ? [pair, ...single] : [...single, pair]);
  });
  while (singles.length > 0) {
    rows.push(singles.splice(0, 3));
  }
  return rows;
};

const arrangeRowsInOrder = (groups: DomainGroup[]): DomainGroup[][] => {
  const cards = groups.flatMap((group) => group.leads.map((lead) => ({ group, lead })));
  const rows: DomainGroup[][] = [];
  cards.forEach(({ group, lead }, i) => {
    if (i % 3 === 0) rows.push([]);
    const row = rows[rows.length - 1];
    const previous = row[row.length - 1];
    if (previous?.role === group.role) {
      previous.leads.push(lead);
      return;
    }
    row.push({ ...group, leads: [lead] });
  });
  return rows;
};

const OrgChart = () => {
  useEffect(() => { window.scrollTo(0, 0) }, [])
  const [year, setYear] = useState<number>(2027)
  const [selectedPerson, setSelectedPerson] = useState<DomainLead | null>(null)
  const [currentCoordinator, setCurrentCoordinator] = useState(0);
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const dataToDisplay = year === 2027 ? data2027 : year === 2026 ? data2026 : year === 2025 ? data2025 : data2024

  const hideTimer = useRef<number | null>(null)
  const clearHideTimer = () => {
    if (hideTimer.current) {
      window.clearTimeout(hideTimer.current)
      hideTimer.current = null
    }
  }

  useEffect(() => () => clearHideTimer(), [])

  const showSelected = (person: DomainLead) => {
    if (person.role === "Co Lead" || person.role === "Outreach Lead") return
    setSelectedPerson(person)
  }

  const hideSelected = () => setSelectedPerson(null)

  const hideSelectedDelayed = (delay = 2) => {
    clearHideTimer()
    hideTimer.current = window.setTimeout(() => hideSelected(), delay)
  }

  const AP = AnimatePresence as React.FC<any>;
  const handleLeadClickEvent = (expectation: string, person: DomainLead) => {
    if (expectation === "open") showSelected(person)
    else {
      setSelectedPerson(null)
      hideSelectedDelayed()
      hideSelected()
    }
  }

  const organizers = year === 2027
    ? [
      { name: "D L Sarvani", role: "", img: dlSarvaniLeadImg },
      { name: "Bhanu Prakash", role: "Co", img: bhanuPrakashCoLeadImg },
      { name: "Pavitra", role: "Design", img: pavitraLeadImg },
    ]
    : []
  const chapterTeam = organizers.length > 0
    ? organizers
    : [dataToDisplay.lead]
  const domainLeads = year === 2027
    ? dataToDisplay.domainLeads.filter((person) => !isCoLead(person))
    : dataToDisplay.domainLeads

  const panelRef = useRef<HTMLDivElement | null>(null);

  const domainGroups = groupByDomain(domainLeads)
  const rows = year === 2027 ? arrangeRowsInOrder(domainGroups) : arrangeRows(domainGroups)
  const orderedGroups = rows.flat()

  useEffect(() => {
    if (openIndex !== null && panelRef.current) {
      setTimeout(() => {
        panelRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }, 200);
    }
  }, [openIndex]);

  return (
    <div className="orgchart">
      <div className="min-h-screen z-40 py-14 sm:py-16 flex flex-col items-center relative overflow-x-hidden" style={{ background: "#FFFFFF" }}>
        <h1 className="text-[32px] sm:text-4xl md:text-5xl font-normal text-center tracking-wide flex items-center justify-center gap-4">

          <span className="hidden [@media(min-width:480px)]:inline animate-spin [animation-duration:6s]">
            <img src={star} alt="star" className="w-9 h-9" />
          </span>

          Organizational Chart

          <span className="hidden [@media(min-width:480px)]:inline animate-[spin_6s_linear_infinite_reverse]">
            <img src={star} alt="star" className="w-9 h-9" />
          </span>

        </h1>


        <div className="flex gap-1 sm:gap-2 mt-10 mb-14 sm:mb-16 p-1 rounded-full w-fit" style={{ background: "#E8F0FE" }}>
          {[2027, 2026, 2025, 2024].map((y) => (
            <button
              key={y}
              onClick={() => {
                setYear(y);
                setOpenIndex(null);
                setSelectedPerson(null);
              }}
              className={`px-5 sm:px-6 py-2 rounded-full text-sm font-medium transition-all duration-200
                      ${year === y
                  ? " shadow-md"
                  : "hover:bg-white"
                }`}
              style={year === y ? { backgroundColor: "#8AB4F8" } : {}}
            >
              {y}
            </button>
          ))}
        </div>
        <div className="w-full px-5 sm:px-8 py-14 sm:py-16" style={{ background: "#E8F0FE" }}>
          <div className="max-w-[1000px] mx-auto w-full flex flex-col md:flex-row items-center gap-8 lg:gap-14">


            <div className="flex-shrink-0 w-40 h-40 sm:w-48 sm:h-48 lg:w-56 lg:h-56 rounded-full overflow-hidden">
              <img
                src={dataToDisplay.facultyAdvisor.img}
                alt={dataToDisplay.facultyAdvisor.name}
                className="w-full h-full object-cover"
              />
            </div>


            <div className="flex-1 min-w-0 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-10">

              <div className="text-center md:text-left max-w-xl">
                <p className="text-sm text-gray-500 tracking-wide mb-2 desc">
                  Faculty Advisor
                </p>

                <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-4">
                  {dataToDisplay.facultyAdvisor.name}
                </h2>

                <p className="text-sm sm:text-base lg:text-[18px] leading-6 sm:leading-7 lg:leading-[32px]">
                  {dataToDisplay.facultyAdvisor.description}
                </p>

                <a
                  href={dataToDisplay.facultyAdvisor.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-medium hover:underline mt-4"
                >
                  <BsLinkedin className="w-5 h-5 sm:w-4 sm:h-4 hover:scale-110 transition" />
                  LinkedIn
                </a>
              </div>
              <img
                src={slants}
                className="hidden [@media(min-width:1036px)]:block flex-shrink-0 w-36 h-auto object-contain"
              />

            </div>
          </div>
        </div>


        <div className="relative w-full px-5 sm:px-8 py-14 sm:py-16" style={{ backgroundColor: "#FFE7A5" }}>
          <img
            src={arrow}
            alt=""
            className={`hidden [@media(min-width:1300px)]:block absolute w-auto ${organizers.length > 0
              ? "left-[calc(50%-403px)] top-[72px] h-14"
              : "left-[25%] top-[64px] h-20"
              }`}
          />
          <img
            src={arc}
            alt=""
            className={`hidden [@media(min-width:1300px)]:block absolute w-auto ${organizers.length > 0
              ? "left-[calc(50%+240px)] top-[38px] h-28"
              : "right-[25%] bottom-[38px] h-40"
              }`}
          />
          <div className="w-full max-w-[1000px] mx-auto">

            <div className="flex items-center justify-center mb-10">
              <div className="flex items-center gap-3">
                <img src={brackets} alt="" className="h-12 md:h-14 w-auto" />
                <h2
                  className="text-xl sm:text-2xl md:text-3xl font-normal tracking-tight border-2 border-[#1A1A1A] px-5 sm:px-7 py-2.5 rounded-2xl text-center"
                  style={{ backgroundColor: "#FFD427" }}
                >
                  {organizers.length > 0 ? "Chapter's Organizers" : "Chapter's Organizer"}
                </h2>
                <img src={brackets} alt="" className="h-12 md:h-14 w-auto scale-x-[-1]" />
              </div>
            </div>

            <div className={`grid grid-cols-1 gap-10 ${organizers.length > 0 ? "md:grid-cols-3 md:gap-8 lg:gap-14" : "max-w-[340px] md:max-w-[296px] mx-auto"}`}>
              {chapterTeam.map((person) => (
                <GlassCard
                  key={person.name}
                  profileImage={person.img}
                  personRole={person.role}
                  personName={person.name}
                  bgColor="transparent"
                  outlined
                />
              ))}
            </div>
          </div>
        </div>

        <div className="text-center px-5 mt-14 sm:mt-16 mb-10">
          <p className="text-gray-500 text-md desc">
            meet our specialized units
          </p>

          <h2 className="text-3xl md:text-3xl font-normal mt-2 ">
            Domain Leads
          </h2>

        </div>
        <div className="relative w-full px-5 sm:px-8">
          <div
            aria-hidden="true"
            className="absolute inset-0 animate-floatbg pointer-events-none"
            style={{
              backgroundImage:
                typeof window !== "undefined" && window.innerWidth >= 1300
                  ? `url(${doodles})`
                  : "none",
              backgroundRepeat: "repeat",
              backgroundSize: "750px",
              maskImage: doodleFade,
              WebkitMaskImage: doodleFade,
            }}
          />
          <div className="relative flow-root max-w-[1000px] mx-auto bg-white shadow-[0_0_24px_24px_#FFFFFF]">

            <div className="w-full">
              {rows.map((row, rowIndex) => {

                const startIndex = rows.slice(0, rowIndex).flat().length
                const endIndex = startIndex + row.length - 1

                const isOpenInRow =
                  openIndex !== null &&
                  openIndex >= startIndex &&
                  openIndex <= endIndex

                const person =
                  isOpenInRow ? orderedGroups[openIndex!] : null

                const useLargeLayout =
                  year === 2027 && person !== null && person.coordinators.length >= 4

                const largeItemWidth =
                  person?.coordinators.length === 4
                    ? "w-[calc((100%-1.5rem)/2)] sm:w-[calc((100%-2rem)/2)]"
                    : "w-[calc((100%-1.5rem)/2)] sm:w-[calc((100%-4rem)/3)]"

                return (
                  <React.Fragment key={rowIndex}>
                    <div className="mb-10 md:mb-8 lg:mb-14 last:mb-0">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 lg:gap-14">

                        {row.flatMap((person, i) => {

                          const index = startIndex + i

                          return person.leads.map((lead) => (
                            <motion.div
                              key={lead.name}
                              onClick={() => {
                                if (person.coordinators.length === 0) return;

                                if (openIndex === index) {
                                  setOpenIndex(null);
                                } else {
                                  setOpenIndex(index);
                                  setSelectedPerson(person);
                                }
                              }}
                              className="cursor-pointer"
                              initial={{ opacity: 0, y: 40 }}
                              whileInView={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.5, delay: i * 0.1 }}
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                              viewport={{ once: true }}
                            >
                              <GlassCard
                                profileImage={lead.img}
                                personRole={lead.role}
                                personName={lead.name}
                                outlined
                              />
                            </motion.div>
                          ))
                        })}

                      </div>

                      <AP mode="wait">
                        {isOpenInRow && person ? (
                          <motion.div
                            key={person.name}
                            ref={panelRef}
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.35, ease: "easeInOut" }}
                            className="border border-black mt-10 md:mt-8 lg:mt-14 overflow-hidden shadow-sm"
                          >
                            <div
                              className="relative flex items-center px-6 py-4 border-b border-black"
                              style={{ backgroundColor: person.headerColor }}
                            >
                              <h2 className="text-base sm:text-lg font-semibold text-center w-full">
                                {person.role} Coordinators
                              </h2>

                              <motion.button
                                onClick={() => setOpenIndex(null)}
                                className="absolute ml-2 right-4 sm:right-6 text-lg"
                                whileHover={{ scale: 1.2, rotate: 90 }}
                                whileTap={{ scale: 0.9 }}
                              >
                                ✕
                              </motion.button>
                            </div>

                            <div
                              className={`${useLargeLayout
                                ? "flex flex-wrap justify-center"
                                : person.coordinators.length === 2
                                ? "grid grid-cols-1 sm:grid-cols-2"
                                : person.coordinators.length === 3
                                  ? "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3"
                                  : person.coordinators.length >= 4
                                    ? "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4"
                                    : "grid grid-cols-1"
                                } gap-6 sm:gap-8 px-4 sm:px-6 md:px-8 py-6 justify-items-center`}
                            >
                              {person.coordinators.map((coord, i) => (
                                <motion.div
                                  key={coord.name}
                                  className={`flex flex-col items-center text-center ${useLargeLayout ? largeItemWidth : ""}`}
                                  initial={{ opacity: 0, scale: 0.85 }}
                                  animate={{ opacity: 1, scale: 1 }}
                                  transition={{ delay: i * 0.08 }}
                                  whileHover={{ scale: 1.05 }}
                                >
                                  <img
                                    src={coord.img}
                                    alt={coord.name}
                                    className={`${person.coordinators.length <= 2
                                      ? "w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44"
                                      : person.coordinators.length === 3 || useLargeLayout
                                        ? "w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40"
                                        : "w-20 h-20 sm:w-28 sm:h-28 md:w-32 md:h-32"
                                      } object-cover mb-3`}
                                  />

                                  <h3 className="font-semibold text-sm">{coord.name}</h3>
                                </motion.div>
                              ))}
                            </div>
                          </motion.div>
                        ) : null}
                      </AP>
                    </div>
                  </React.Fragment>
                )
              })}
            </div>

          </div>

        </div>
      </div>
    </div>
  )
}

export default OrgChart