import React from 'react';

const AssetTable = ({ assets, type, searchTerm = '' }) => {
  const isBeds = type === 'beds';

  // Filter assets based on search term
  const filteredAssets = assets.filter(asset => 
    asset.serialNumber && 
    asset.serialNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getBatteryIconClass = (level) => {
    if (level >= 80) return 'battery-green';
    if (level >= 20) return 'battery-orange';
    return 'battery-red';
  };

  const renderBedsTable = () => (
    <div className="table-container">
      <table className="asset-table beds-table">
        <thead>
          <tr>
            <th>Asset Type</th>
            <th>Patient Presence</th>
            <th>Serial Number</th>
            <th>Custom Label</th>
            <th>Firmware Version</th>
            <th>Campus</th>
            <th>Building</th>
            <th className="hidden-column">Floor</th>
            <th className="hidden-column">AP Location</th>
          </tr>
        </thead>
        <tbody>
          {filteredAssets.length > 0 ? (
            filteredAssets.map((asset, index) => (
              <tr key={index}>
                <td>
                  <span className="asset-icon">🛏️</span>
                  {asset.assetType}
                </td>
                <td>
                  <div className="patient-status">
                    <span>👤</span>
                    {asset.patientPresence}
                  </div>
                </td>
                <td>{asset.serialNumber}</td>
                <td>{asset.customLabel}</td>
                <td>{asset.firmwareVersion}</td>
                <td>{asset.campus}</td>
                <td>{asset.building}</td>
                <td className="hidden-column">{asset.floor || 'Floor 1'}</td>
                <td className="hidden-column">{asset.apLocation || 'AP-001'}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="9" style={{ textAlign: 'center', padding: '20px', color: '#666' }}>
                {searchTerm ? `No assets found matching "${searchTerm}"` : 'No assets available'}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );

  const renderMonitorsTable = () => (
    <div className="table-container">
      <table className="asset-table monitors-table">
        <thead>
          <tr>
            <th>Asset Type</th>
            <th>Serial Number</th>
            <th>Asset Tag</th>
            <th>Firmware Version</th>
            <th>Configuration</th>
            <th>Battery Charge Level</th>
            <th>Battery Max Capacity</th>
            <th>Campus</th>
            <th>Building</th>
            <th>Floor</th>
            <th>AP Location</th>
          </tr>
        </thead>
        <tbody>
          {filteredAssets.length > 0 ? (
            filteredAssets.map((asset, index) => {
              // Safely handle battery values
              const batteryChargeLevel = parseFloat(asset.batteryChargeLevel) || 0;
              const batteryM = parseFloat(asset.batteryM) || 0;
              
              return (
                <tr key={index}>
                  <td>
                    <span className="asset-icon">📊</span>
                    {asset.assetType}
                  </td>
                  <td>{asset.serialNumber}</td>
                  <td>{asset.assetTag}</td>
                  <td>{asset.firmwareVersion}</td>
                  <td>{asset.configuration}</td>
                  <td>
                    <div className="battery-level">
                      <div className={`battery-icon ${getBatteryIconClass(batteryChargeLevel)}`}></div>
                      {batteryChargeLevel.toFixed(2)}%
                    </div>
                  </td>
                  <td>
                    <div className="battery-level">
                      <div className={`battery-icon ${getBatteryIconClass(batteryM)}`}></div>
                      {batteryM.toFixed(2)}%
                    </div>
                  </td>
                  <td>{asset.campus || 'not mapped'}</td>
                  <td>{asset.building || 'not mapped'}</td>
                  <td>{asset.floor || 'not mapped'}</td>
                  <td>{asset.apLocation || 'not mapped'}</td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan="11" style={{ textAlign: 'center', padding: '20px', color: '#666' }}>
                {searchTerm ? `No assets found matching "${searchTerm}"` : 'No assets available'}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="table-section">
      <div className="table-header">
        <div className="table-title">
          All Asset List 
          {searchTerm && (
            <span style={{ fontSize: '14px', color: '#666', marginLeft: '10px' }}>
              (Filtered: {filteredAssets.length} of {assets.length})
            </span>
          )}
        </div>
        <div className="info-icon">i</div>
      </div>
      {isBeds ? renderBedsTable() : renderMonitorsTable()}
    </div>
  );
};

export default AssetTable; 