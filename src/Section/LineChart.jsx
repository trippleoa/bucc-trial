import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const LineChart = () => {
  const data = {
    labels:["Oct,2023","Nov,2023","Dec,2023","Jan,2024","Feb,2024","Mar,2024"],
    datasets: [
      {
      label:"Diastolic ",
      data:[110,65,105,90,70,80],
      borderColor:"#7E6CAB",
      tension: 0.3,
    },
    {
      label:"Systolic ",
      data:[120,110,160,110,150,160],
      borderColor:"#C26EB4",
      tension: 0.3,
    },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: "bottom" },
      title: { display: true, text: "Blood Pressure" },
    },
  };

  return <Line data={data} options={options} style={{ width: "350px", height: "500px", margin: "auto" }} />;
};

export default LineChart;
