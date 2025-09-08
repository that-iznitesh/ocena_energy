import React from "react";
import "./Dashboard.css";
const Dashboard = () => {
  return (
    <div className="dashboard">
      


      <img style={{marginBottom: '30px'}} src="src/components/oceanimage.jpg" className="ocimg" alt="ocean" />

<div className="written">
      <h1 style={{fontSize:'55px'}} >AI-Driven Unified Ocean Data <br /></h1>
      <h1 style={{marginLeft:'250px',marginTop: '-40px',fontSize:'55px'}}>Platform</h1>
      
     <p style={{fontSize: '25px',marginTop: '-25px'}} >Empowring marine science and sustainable fisheries with AI iinsights and 
        <p style={{marginLeft: '150px',marginTop:'-3px'}}>predictive analysis for a healthier planet.</p>
     </p>
     <button className="get_started">Get Started</button>
     <button className="explore_data">Explore Data</button>
</div>
      <h2 className="title">Key Platform Features</h2>
      <div className="features">
        <div className="card">
          <div className="icon">🌊</div>
          <h3>Real-time Oceanographic Data</h3>
          <p>
            Access live feeds of sea surface temperature, currents, salinity, and
            wave height from a global network of sensors.
          </p>
        </div>
        <div className="card">
          <div className="icon">🐟</div>
          <h3>Fisheries & Biodiversity Insights</h3>
          <p>
            Leverage AI to monitor fish stocks, track marine biodiversity, and
            identify critical habitats for conservation efforts.
          </p>
        </div>
        <div className="card">
          <div className="icon">☁️</div>
          <h3>AI-driven Predictions</h3>
          <p>
            Forecast ocean conditions, predict species migration patterns, and
            model climate impacts with advanced machine learning.
          </p>
        </div>
      </div>

    
      <h2 className="title">Sample Data Visualizations</h2>
      <div className="visualizations">
        <div className="chart-card">
          <h3>Global Temperature Heatmap</h3>
          <img src="src/components/selection1.png" alt="Heatmap" />
        </div>
        <div className="chart-card">
          <h3>Sea Surface Temp Trend</h3>
          <img src="src/components/selection2.png" alt="Trend" />
        </div>
        <div className="chart-card full">
          <h3>Species Distribution</h3>
          <img src="src/components/selection3.png" alt="Distribution" />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
