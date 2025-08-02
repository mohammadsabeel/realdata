import React, { useState, useEffect } from 'react';
import databricksService from './services/databricksService';
import Chart from './components/Chart';
import AssetTable from './components/AssetTable';
import './index.css';

function App() {
  const [activeTab, setActiveTab] = useState('beds');
  const [currentData, setCurrentData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Initialize default data structure
  const getDefaultData = (tabType) => ({
    firmwareChart: { title: "Assets Per Firmware Version", data: [] },
    configurationChart: tabType === 'monitors' ? { title: "Assets Per Configuration", data: [] } : null,
    assets: []
  });

  // Fetch data based on current tab
  const fetchData = async () => {
    console.log('🔄 Fetching data for tab:', activeTab);
    setLoading(true);
    setError(null);
    
    // Immediately clear old data to prevent showing stale charts
    setCurrentData({
      firmwareChart: { title: "Assets Per Firmware Version", data: [] },
      configurationChart: { title: "Assets Per Configuration", data: [] },
      assets: []
    });

    try {
      let data;
      
      if (activeTab === 'beds') {
        console.log('🛏️ Fetching beds data...');
        data = await databricksService.getBedsData();
        console.log('🛏️ Beds data received:', data);
      } else if (activeTab === 'monitors') {
        console.log('📊 Fetching monitors data...');
        data = await databricksService.getMonitorsData();
        console.log('📊 Monitors data received:', data);
      }

      // Ensure we have the complete data structure
      if (!data) {
        data = getDefaultData();
      }

      // Ensure all required properties exist
      if (!data.firmwareChart) {
        data.firmwareChart = { title: "Assets Per Firmware Version", data: [] };
      }
      if (!data.configurationChart) {
        data.configurationChart = { title: "Assets Per Configuration", data: [] };
      }
      if (!data.assets) {
        data.assets = [];
      }

      console.log('✅ Final processed data:', data);
      setCurrentData(data);
      setLastUpdated(new Date().toLocaleString());
    } catch (error) {
      console.error('❌ Error fetching data:', error);
      setError(`Failed to fetch data: ${error.message}`);
      setCurrentData(getDefaultData());
    } finally {
      setLoading(false);
    }
  };

  // Initial data fetch
  useEffect(() => {
    console.log('🚀 App: Initial data fetch for tab:', activeTab);
    fetchData(activeTab);
  }, []);

  // Fetch data when tab changes
  useEffect(() => {
    console.log('🔄 App: Tab changed to:', activeTab);
    fetchData(activeTab);
  }, [activeTab]);

  // Handle tab changes
  const handleTabChange = (tab) => {
    console.log('🔄 Switching to tab:', tab);
    setActiveTab(tab);
    
    // Immediately clear data to prevent showing stale charts
    setCurrentData({
      firmwareChart: { title: "Assets Per Firmware Version", data: [] },
      configurationChart: { title: "Assets Per Configuration", data: [] },
      assets: []
    });
    setLoading(true);
    setError(null);
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const clearSearch = () => {
    setSearchTerm('');
  };

  const handleRefresh = () => {
    console.log('🔄 App: Manual refresh requested');
    fetchData(activeTab);
  };

  // Show loading state
  if (loading && !currentData) {
    return (
      <div className="container">
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          height: '50vh',
          flexDirection: 'column',
          gap: '20px'
        }}>
          <div style={{ fontSize: '18px', color: '#666' }}>Loading data from Databricks...</div>
          <div style={{ width: '40px', height: '40px', border: '4px solid #f3f3f3', borderTop: '4px solid #064487', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
        </div>
        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  // Show error state
  if (error && !currentData) {
    return (
      <div className="container">
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          height: '50vh',
          flexDirection: 'column',
          gap: '20px'
        }}>
          <div style={{ fontSize: '18px', color: '#dc3545' }}>Error: {error}</div>
          <button 
            onClick={handleRefresh}
            style={{
              padding: '10px 20px',
              backgroundColor: '#064487',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  // Ensure currentData is always defined
  const safeData = currentData || getDefaultData(activeTab);
  console.log('🎯 App: Current safeData:', safeData);

  return (
    <div className="container">
      {/* Header */}
      <div className="header">
        <div className="header-left">
          <div>
            <label>Organization & Facility</label>
            <select className="organization-dropdown">
              <option>All</option>
            </select>
          </div>
        </div>
        <div className="header-right">
          <div className="search-container">
            <input
              type="text"
              className="search-input"
              placeholder="Search by serial number"
              value={searchTerm}
              onChange={handleSearchChange}
            />
            {searchTerm && (
              <span className="clear-icon" onClick={clearSearch}>
                ✕
              </span>
            )}
            <span className="search-icon">🔍</span>
          </div>
          <div className="last-updated">
            Last Updated: {lastUpdated || 'Never'}
            {loading && <span style={{ marginLeft: '10px', color: '#064487' }}>↻</span>}
          </div>
        </div>
      </div>

      {/* Error Banner */}
      {error && (
        <div style={{
          backgroundColor: '#f8d7da',
          color: '#721c24',
          padding: '10px 15px',
          borderRadius: '4px',
          marginBottom: '20px',
          border: '1px solid #f5c6cb',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <span>⚠️ {error}</span>
          <button 
            onClick={handleRefresh}
            style={{
              backgroundColor: '#dc3545',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              padding: '5px 10px',
              cursor: 'pointer',
              fontSize: '12px'
            }}
          >
            Retry
          </button>
        </div>
      )}

      {/* Main Title */}
      <h1 style={{ marginBottom: '20px', color: '#333' }}>
        Asset Version - {activeTab === 'beds' ? 'Beds' : 'Monitors'}
        {loading && <span style={{ marginLeft: '10px', fontSize: '16px', color: '#666' }}>(Refreshing...)</span>}
      </h1>

      {/* Tab Navigation */}
      <div className="tab-container">
        <button
          className={`tab-button ${activeTab === 'beds' ? 'active' : ''}`}
          onClick={() => handleTabChange('beds')}
          disabled={loading}
        >
          BEDS
        </button>
        <button
          className={`tab-button ${activeTab === 'monitors' ? 'active' : ''}`}
          onClick={() => handleTabChange('monitors')}
          disabled={loading}
        >
          MONITORS
        </button>
      </div>

      {/* Charts Container */}
      <div className="charts-container">
        {activeTab === 'beds' ? (
          // Single chart for beds - full width
          <div style={{ width: '100%' }}>
            <Chart
              data={loading ? [] : (currentData?.firmwareChart?.data || [])}
              title={currentData?.firmwareChart?.title || "Assets Per Firmware Version"}
              type="firmware"
              loading={loading}
            />
          </div>
        ) : (
          // Dual charts for monitors - side by side
          <>
            <div style={{ width: '50%', paddingRight: '10px' }}>
              <Chart
                data={loading ? [] : (currentData?.firmwareChart?.data || [])}
                title={currentData?.firmwareChart?.title || "Assets Per Firmware Version"}
                type="firmware"
                loading={loading}
              />
            </div>
            <div style={{ width: '50%', paddingLeft: '10px' }}>
              <Chart
                data={loading ? [] : (currentData?.configurationChart?.data || [])}
                title={currentData?.configurationChart?.title || "Assets Per Configuration"}
                type="configuration"
                loading={loading}
              />
            </div>
          </>
        )}
      </div>

      {/* Asset Table */}
      <AssetTable 
        assets={safeData.assets || []} 
        type={activeTab}
        searchTerm={searchTerm}
      />

      {/* View Details Button */}
      <button className="view-details-button">
        VIEW ASSET DETAILS
      </button>
    </div>
  );
}

export default App; 