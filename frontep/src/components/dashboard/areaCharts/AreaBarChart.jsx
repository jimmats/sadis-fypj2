import PropTypes from 'prop-types';
import { useContext, useState, useEffect } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import axios from "axios";
import { UserContext } from "../../../UserContext";
import "./AreaCharts.scss";

// Define PropTypes for Tooltip content
const TooltipContent = ({ payload }) => {
  if (!payload || !payload.length) return null;
  const { bmi, height, weight } = payload[0].payload;
  return (
    <div>
      <p>BMI: {bmi}</p>
      <p>Height: {height} cm</p>
      <p>Weight: {weight} kg</p>
    </div>
  );
};

TooltipContent.propTypes = {
  payload: PropTypes.arrayOf(
    PropTypes.shape({
      payload: PropTypes.shape({
        bmi: PropTypes.number,
        height: PropTypes.number,
        weight: PropTypes.number
      })
    })
  )
};

const AreaLineChart = () => {
  const { user } = useContext(UserContext);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTriageData = async () => {
      try {
        const response = await axios.get(`/triage/visualise_triages/${user.patientID}`);
        const triageData = response.data;
        console.log(triageData);

        // Process the triage data to extract bmi, height, and weight
        const processedData = triageData.map((triage) => ({
          date: new Date(triage.triageDate).toLocaleDateString(), // Format date for display
          bmi: triage.bmi,
          height: triage.height,
          weight: triage.weight,
        }));

        setData(processedData);
      } catch (error) {
        console.error("Error fetching triage data:", error);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchTriageData();
    }
  }, [user]);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="line-chart">
      <div className="line-chart-info">
        <h5 className="line-chart-title">BMI Progress</h5>
        <div className="chart-info-data">
          <div className="info-data-value">Data Visualization</div>
          <div className="info-data-text">
            <p>Based on triage data.</p>
          </div>
        </div>
      </div>
      <div className="line-chart-wrapper">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart
            data={data}
            margin={{
              top: 5,
              right: 5,
              left: 0,
              bottom: 5,
            }}
          >
            <XAxis
              dataKey="date"
              tick={false} // Hide XAxis ticks
              axisLine={false} // Hide XAxis line
            />
            <YAxis
              tickFormatter={(value) => `${value}`} // Format YAxis values
              axisLine={false} // Hide YAxis line
            />
            <Tooltip
              content={<TooltipContent />}
              labelFormatter={(label) => `Date: ${label}`} // Show date on hover
            />
            <Line
              type="monotone"
              dataKey="bmi"
              stroke="#475be8"
              dot={false} // Hide data points
              activeDot={{ r: 8 }}
              isAnimationActive={false}
              strokeWidth={2}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default AreaLineChart;
