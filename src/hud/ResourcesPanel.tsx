import type { Resources } from "../types/game";
import Chart from "react-apexcharts";

interface ResourcesPanelProps {
  resources: Resources;
  powerStorageCap: number;
}

export function ResourcesPanel({
  resources,
  powerStorageCap,
}: ResourcesPanelProps) {
  const formatResource = (value: number) => {
    return Math.floor(value).toLocaleString();
  };

  const getResourcePercentage = (current: number, max: number) => {
    return Math.min((current / max) * 100, 100);
  };

  const chartOptions = {
    chart: {
      yaxis: {
        show: false
      },
      xaxis: {
        show: false
      },
      toolbar: {
        show: false
      },
      zoom: {
        enabled: false
      },
      foreColor: "#fff",
      dataLabels: {
        enabled: false,
      },
      grid: {
        show: false
      },
      stroke: {
        curve: "smooth"
      }
    }
  }

  return (
    <div className="resources-panel">
      <div className="resources-panel-header">
        <h3>Resources</h3>
      </div>

      <div className="resources-panel-content">
        <div className="resource-item">
          <div className="resource-header">
            <span className="resource-name">Power</span>
            <span className="resource-value">
              {formatResource(resources.power)} /{" "}
              {formatResource(powerStorageCap)}
            </span>
          </div>
          <div className="resource-bar">
            <div
              className="resource-fill power-fill"
              style={{
                width: `${getResourcePercentage(
                  resources.power,
                  powerStorageCap
                )}%`,
              }}
            />
          </div>
          <div className="resource-charts">
            {/* <Chart
              options={chartOptions}
              series={[{
                name: "Power",
                data: [10, 41, 35, 51, 49, 62, 69, 91, 148]
              }]}
              type="line"
            /> */}
          </div>
        </div>

        {resources.minerals !== undefined && (
          <div className="resource-item">
            <div className="resource-header">
              <span className="resource-name">Minerals</span>
              <span className="resource-value">
                {formatResource(resources.minerals)}
              </span>
            </div>
          </div>
        )}

        {resources.processedMaterials !== undefined && (
          <div className="resource-item">
            <div className="resource-header">
              <span className="resource-name">Processed Materials</span>
              <span className="resource-value">
                {formatResource(resources.processedMaterials)}
              </span>
            </div>
          </div>
        )}

        {resources.advancedComponents !== undefined && (
          <div className="resource-item">
            <div className="resource-header">
              <span className="resource-name">Advanced Components</span>
              <span className="resource-value">
                {formatResource(resources.advancedComponents)}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
