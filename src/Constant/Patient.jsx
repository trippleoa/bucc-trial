import icon from '../assets/images/icon.png'
import HeartBPM from    "../assets/HeartBPM.png"
import respitation from "../assets/respiration.png"
import temperature from "../assets/temperature.png"

export const patients = [
  { 
    id: 1, 
    name: "Emily Williams",
    gender: "Female",
    age: 18,
    image: icon
  },

  { 
    id: 2,
    name: "Ryan Johnson",
    gender: "Male",
    age: 45,
    image: icon
  },
  { 
    id: 3,
    name: "Brandon Mitchell",
    gender: "Male",
    age: 32,
    image: icon
  },
  { 
    id: 4,
    name: "Jessica Taylor",
    gender: "Female",
    age: 28,
    image: icon,
     selected: true
  },
  { 
    id: 5,
    name: "Samantha Johnson",
    gender: "Female",
    age: 26,
    image: icon 
  },
  { 
    id: 6,
    name: "Ashley Martinez",
    gender: "Male",
    age: 32,
    image: icon
  },
  { 
    id: 7,
    name: "Olivia Brown",
    gender: "Male",
    age: 32,
    image: icon
  },
  { 
    id: 8,
    name: "Tyler Davis",
    gender: "Male",
    age: 32,
    image: icon
  },
  { 
    id: 9,
    name: "Kevin Anderson",
    gender: "Male",
    age: 32,
    image: icon
  },
  { 
    id: 10,
    name: "Dylan Thompson",
    gender: "Male",
    age: 32,
    image: icon
  },
  { 
    id: 11,
    name: "Nathan Evans",
    gender: "Male",
    age: 32,
    image: icon
  },
  
];

export const healthData = [
  {
    id: 1,
    title: "Respiratory Rate",
    value: "20 bpm",
    status: "Normal",
    bgColor: "#E6F4F9", 
    icon: respitation
  },
  {
    id: 2,
    title: "Temperature",
    value: "98.6 °F",
    status: "Normal",
    bgColor: "#FCE7E7", 
    icon: temperature
  },
  {
    id: 3,
    title: "Heart Rate",
    value: "78 bpm",
    status: "Lower than Average",
    bgColor: "#FCE7E7", 
    icon: HeartBPM
  }
];

export const LineChartData={
  
  label:["Oct,2023","Nov,2023","Dec,2023","Jan,2024","Feb,2024","Mar,2024"],
  
  datasets:[
    {
      label:"Blood Pressure",
      data:[110,65,105,90,70,80],
      borderColor:"#7E6CAB",
    },
    {
      label:"Blood Pressure",
      data:[120,110,160,110,150,160],
      borderColor:"#C26EB4",
    },
  ],
};

export const options = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
      title: { display: true, text: "Monthly Sales" },
    },
  };