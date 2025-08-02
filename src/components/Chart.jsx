import React from 'react';
import ReactECharts from 'echarts-for-react';

const Chart = ({ data, title, type = 'firmware', loading = false }) => {
  // Ensure data is always an array
  const safeData = Array.isArray(data) ? data : [];
  
  // Sort data by percentage in descending order (highest first) and reverse for horizontal bar chart
  const sortedData = [...safeData].sort((a, b) => b.percentage - a.percentage).reverse();
  
  const getChartOption = () => {
    const isFirmware = type === 'firmware';
    const yAxisData = isFirmware 
      ? sortedData.map(item => item.version)
      : sortedData.map(item => item.config);
    const seriesData = sortedData.map(item => ({
      value: item.percentage,
      itemStyle: { color: '#064487' }
    }));

    return {
      // Removed title to match the image
      tooltip: {
        trigger: 'axis',
        formatter: function(params) {
          const dataIndex = params[0].dataIndex;
          const item = sortedData[dataIndex];
          return `${isFirmware ? 'Firmware Version' : 'Configuration'}: ${isFirmware ? item.version : item.config}<br/>
                  Percentage: ${item.percentage}%<br/>
                  Count: ${item.count} assets`;
        }
      },

      grid: {
        left: '15%',
        right: '15%',
        bottom: '10%',
        containLabel: true,
        top: '10%',
        height: '80%'
      },
              xAxis: {
          type: 'value',
          name: '',
          axisLabel: {
            formatter: '{value}%',
            fontSize: 11,
            color: '#666'
          },
          axisLine: {
            show: true,
            lineStyle: {
              color: '#ccc'
            }
          },
          axisTick: {
            show: true,
            lineStyle: {
              color: '#ccc'
            }
          },
          max: sortedData.length > 0 ? Math.max(...sortedData.map(item => item.percentage)) + 10 : 100,
          min: 0,
          interval: 10
        },
              yAxis: {
          type: 'category',
          data: yAxisData,
          name: '',
          axisLabel: {
            fontSize: 11,
            color: '#333',
            width: 120,
            overflow: 'truncate'
          },
          axisLine: {
            show: true,
            lineStyle: {
              color: '#ccc'
            }
          },
          axisTick: {
            show: false
          }
        },
      series: [
        {
          name: isFirmware ? 'Firmware Version' : 'Configuration',
          type: 'bar',
          data: seriesData,
          label: {
            show: true,
            position: 'right',
            distance: 20,
            fontSize: 11,
            color: '#333',
            fontWeight: 'bold',
            formatter: function(params) {
              const dataIndex = params.dataIndex;
              const item = sortedData[dataIndex];
              return `${item.percentage}% (${item.count})`;
            }
          }
        }
      ]
    };
  };

  return (
    <div className="chart-section">
      <div className="chart-header">
        <div className="chart-title">
          {title || (type === 'firmware' ? 'Assets Per Firmware Version' : 'Assets Per Configuration')}
          {type === 'firmware' && (
            <span style={{ 
              display: 'inline-block', 
              width: '8px', 
              height: '8px', 
              backgroundColor: '#064487', 
              borderRadius: '50%', 
              marginLeft: '8px' 
            }}></span>
          )}
        </div>
        <div className="info-icon">i</div>
      </div>
      <div className="chart-layout">
        <div className="y-axis-label-container">
          <div className="y-axis-label">
            {type === 'firmware' ? 'Firmware version' : 'Configuration'}
          </div>
        </div>
        <div className="chart-main-container">
          <div className="chart-data-scrollable">
            {loading ? (
              <div style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                height: '220px',
                color: '#666',
                fontSize: '14px'
              }}>
                Loading data...
              </div>
            ) : sortedData.length > 0 ? (
              <ReactECharts 
                option={getChartOption()} 
                style={{ 
                  height: `${Math.max(220, sortedData.length * 45)}px`,
                  minHeight: '220px'
                }} 
              />
            ) : (
              <div style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                height: '220px',
                color: '#666',
                fontSize: '14px'
              }}>
                No data available
              </div>
            )}
          </div>
          <div className="x-axis-label-container">
            <div className="x-axis-label">
              Percentage/Number of assets
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chart; 