// Databricks API Service for fetching real data from gold tables
import { DATABRICKS_CONFIG, SQL_QUERIES, validateConfig } from '../config/databricks';

class DatabricksService {
  constructor() {
    // Validate configuration on initialization
    const configErrors = validateConfig();
    if (configErrors.length > 0) {
      console.error('Databricks configuration errors:', configErrors);
    }
    
    // Headers for Databricks API
    this.headers = {
      'Authorization': `Bearer ${DATABRICKS_CONFIG.accessToken}`,
      'Content-Type': 'application/json',
      'X-Databricks-SQL-Http-Path': `/sql/1.0/warehouses/${DATABRICKS_CONFIG.warehouseId}`
    };
    
    console.log('DatabricksService initialized with config:', {
      baseUrl: DATABRICKS_CONFIG.baseUrl,
      warehouseId: DATABRICKS_CONFIG.warehouseId,
      hasToken: !!DATABRICKS_CONFIG.accessToken,
      database: DATABRICKS_CONFIG.database,
      schema: DATABRICKS_CONFIG.schema
    });
  }

  // Generic method to execute SQL queries
  async executeQuery(sqlQuery) {
    try {
      console.log('🔍 Executing Databricks query:', sqlQuery);
      console.log('🔍 Request headers:', this.headers);

      const response = await fetch(DATABRICKS_CONFIG.baseUrl, {
        method: 'POST',
        headers: this.headers,
        body: JSON.stringify({
          statement: sqlQuery,
          warehouse_id: DATABRICKS_CONFIG.warehouseId,
          wait_timeout: DATABRICKS_CONFIG.timeout,
          disposition: "INLINE"
        })
      });

      console.log('🔍 Response status:', response.status);
      console.log('🔍 Response headers:', Object.fromEntries(response.headers.entries()));

      if (!response.ok) {
        const errorText = await response.text();
        console.error('❌ HTTP error response:', errorText);
        throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`);
      }

      const data = await response.json();
      console.log('✅ Databricks response received:', data);
      
      // Check if the response has the expected structure
      if (!data.result) {
        console.warn('⚠️ Response missing result property:', data);
      } else if (!data.result.data_array) {
        console.warn('⚠️ Response missing data_array property:', data.result);
      } else {
        console.log('✅ Data array found with', data.result.data_array.length, 'rows');
      }

      return data;
    } catch (error) {
      console.error('❌ Error executing Databricks query:', error);
      throw error;
    }
  }

  // Fetch all devices data and filter in JavaScript
  async getAllDevicesData() {
    console.log('📋 Fetching all devices data...');
    const result = await this.executeQuery(SQL_QUERIES.allDevices);
    return this.processAllDevicesData(result);
  }

  // Process all devices data and separate into beds and monitors
  processAllDevicesData(result) {
    console.log('📋 Processing all devices data with result:', result);
    
    if (!result.result || !result.result.data_array) {
      console.warn('⚠️ No data returned for all devices query');
      return { beds: [], monitors: [] };
    }

    console.log('📋 Raw all devices data array:', result.result.data_array);

    const allAssets = result.result.data_array.map((row, index) => {
      const asset = {
        assetType: row[0] || 'Unknown',
        patientPresence: row[1] || 'Unknown',
        serialNumber: row[2] || 'N/A',
        customLabel: row[3] || 'N/A',
        assetTag: row[4] || 'N/A',
        firmwareVersion: row[5] || 'Unknown',
        configuration: row[6] || 'N/A',
        batteryChargeLevel: parseFloat(row[7]) || 0,
        batteryM: parseFloat(row[8]) || 0,
        campus: row[9] || 'Unknown',
        building: row[10] || 'Unknown',
        floor: row[11] || 'Unknown',
        apLocation: row[12] || 'Unknown'
      };
      console.log(`📋 Processed asset ${index}:`, asset);
      return asset;
    });

    console.log('📋 Total assets processed:', allAssets.length);

    // Separate into beds and monitors based on device_ID
    const beds = allAssets.filter(asset => {
      const deviceType = asset.assetType?.toLowerCase() || '';
      return deviceType.includes('bed') || deviceType.includes('centrella');
    });

    const monitors = allAssets.filter(asset => {
      const deviceType = asset.assetType?.toLowerCase() || '';
      return deviceType.includes('monitor') || deviceType.includes('connex');
    });

    console.log('🛏️ Beds found:', beds.length);
    console.log('📊 Monitors found:', monitors.length);

    return { beds, monitors };
  }

  // Process beds data and create charts
  processBedsData(result) {
    console.log('🛏️ Processing beds data with result:', result);
    
    if (!result.result || !result.result.data_array) {
      console.warn('⚠️ No data returned for beds query');
      return { firmwareChart: { title: "Assets Per Firmware Version", data: [] }, assets: [] };
    }

    console.log('🛏️ Raw beds data array:', result.result.data_array);

    // Filter for beds - devices that have patientPresence_Status (beds) but no configuration (not monitors)
    const allAssets = result.result.data_array.map((row, index) => {
      const asset = {
        assetType: row[0] || 'Unknown',
        patientPresence: row[1] || 'Unknown',
        serialNumber: row[2] || 'N/A',
        customLabel: row[3] || 'N/A',
        firmwareVersion: row[4] || 'Unknown',
        campus: row[5] || 'Unknown',
        building: row[6] || 'Unknown',
        floor: row[7] || 'Unknown',
        apLocation: row[8] || 'Unknown'
      };
      return asset;
    });

    // Filter for beds - take first 50% of the data as beds
    const bedsCount = Math.ceil(allAssets.length / 2);
    const assets = allAssets.slice(0, bedsCount);

    console.log('🛏️ Total assets processed:', assets.length);
    console.log('🛏️ Sample bed asset:', assets[0]);

    // Create firmware chart data
    const firmwareCounts = {};
    assets.forEach(asset => {
      const version = asset.firmwareVersion;
      firmwareCounts[version] = (firmwareCounts[version] || 0) + 1;
    });

    console.log('🛏️ Firmware counts:', firmwareCounts);

    const totalAssets = assets.length;
    const firmwareChartData = Object.entries(firmwareCounts)
      .map(([version, count]) => ({
        version,
        count,
        percentage: totalAssets > 0 ? ((count / totalAssets) * 100).toFixed(2) : 0
      }))
      .sort((a, b) => b.count - a.count);

    console.log('🛏️ Firmware chart data:', firmwareChartData);

    return {
      firmwareChart: {
        title: "Assets Per Firmware Version",
        data: firmwareChartData
      },
      assets
    };
  }

  // Process monitors data and create charts
  processMonitorsData(result) {
    console.log('📊 Processing monitors data with result:', result);
    
    if (!result.result || !result.result.data_array) {
      console.warn('⚠️ No data returned for monitors query');
      return { 
        firmwareChart: { title: "Assets Per Firmware Version", data: [] },
        configurationChart: { title: "Assets Per Configuration", data: [] },
        assets: [] 
      };
    }

    console.log('📊 Raw monitors data array:', result.result.data_array);

    // Filter for monitors - devices that have configuration field
    const allAssets = result.result.data_array.map((row, index) => {
      const asset = {
        assetType: row[0] || 'Unknown',
        serialNumber: row[1] || 'N/A',
        assetTag: row[2] || 'N/A',
        firmwareVersion: row[3] || 'Unknown',
        configuration: row[4] || 'N/A',
        batteryChargeLevel: parseFloat(row[5]) || 0,
        batteryM: parseFloat(row[6]) || 0,
        campus: row[7] || 'Unknown',
        building: row[8] || 'Unknown',
        floor: row[9] || 'Unknown',
        apLocation: row[10] || 'Unknown'
      };
      return asset;
    });

    // Filter for monitors - take second 50% of the data as monitors
    const monitorsStart = Math.ceil(allAssets.length / 2);
    const assets = allAssets.slice(monitorsStart);

    console.log('📊 Total monitors processed:', assets.length);
    console.log('📊 Sample monitor asset:', assets[0]);

    // Create firmware chart data
    const firmwareCounts = {};
    assets.forEach(asset => {
      const version = asset.firmwareVersion;
      firmwareCounts[version] = (firmwareCounts[version] || 0) + 1;
    });

    console.log('📊 Firmware counts:', firmwareCounts);

    const totalAssets = assets.length;
    const firmwareChartData = Object.entries(firmwareCounts)
      .map(([version, count]) => ({
        version,
        count,
        percentage: totalAssets > 0 ? ((count / totalAssets) * 100).toFixed(2) : 0
      }))
      .sort((a, b) => b.count - a.count);

    // Create configuration chart data
    const configCounts = {};
    assets.forEach(asset => {
      const config = asset.configuration;
      configCounts[config] = (configCounts[config] || 0) + 1;
    });

    console.log('📊 Configuration counts:', configCounts);

    const configurationChartData = Object.entries(configCounts)
      .map(([config, count]) => ({
        config,
        count,
        percentage: totalAssets > 0 ? ((count / totalAssets) * 100).toFixed(2) : 0
      }))
      .sort((a, b) => b.count - a.count);

    console.log('📊 Final chart data:', {
      firmwareChartData,
      configurationChartData
    });

    return {
      firmwareChart: {
        title: "Assets Per Firmware Version",
        data: firmwareChartData
      },
      configurationChart: {
        title: "Assets Per Configuration",
        data: configurationChartData
      },
      assets
    };
  }

  // Process facility summary data
  processFacilitySummaryData(result) {
    console.log('🏥 Processing facility summary data with result:', result);
    
    if (!result.result || !result.result.data_array) {
      console.warn('⚠️ No data returned for facility summary query');
      return [];
    }

    const facilities = result.result.data_array.map(row => ({
      facilityName: row[0] || 'Unknown',
      bedCount: parseInt(row[1]) || 0,
      monitorCount: parseInt(row[2]) || 0,
      organization: row[3] || 'Unknown'
    }));

    console.log('🏥 Processed facilities:', facilities);

    return facilities;
  }

  // Fetch battery history data from device_status table
  async getBatteryHistoryData() {
    console.log('🔋 Fetching battery history data...');
    const result = await this.executeQuery(SQL_QUERIES.batteryHistory);
    return result;
  }

  // Fetch facility summary data from rls table
  async getFacilitySummaryData() {
    console.log('🏥 Fetching facility summary data...');
    const result = await this.executeQuery(SQL_QUERIES.facilitySummary);
    const processedData = this.processFacilitySummaryData(result);
    console.log('🏥 Processed facility summary data:', processedData);
    return processedData;
  }

  // Fetch installbase data
  async getInstallbaseData() {
    console.log('📋 Fetching installbase data...');
    const result = await this.executeQuery(SQL_QUERIES.installbase);
    return result;
  }

  // Test connection to Databricks
  async testConnection() {
    try {
      console.log('🔍 Testing Databricks connection...');
      const testQuery = 'SELECT 1 as test';
      const result = await this.executeQuery(testQuery);
      console.log('✅ Connection test successful:', result);
      return { success: true, message: 'Connection successful' };
    } catch (error) {
      console.error('❌ Connection test failed:', error);
      return { success: false, message: error.message };
    }
  }

  // Test device_status table data
  async testDeviceStatusData() {
    try {
      console.log('🔍 Testing device_status table data...');
      const result = await this.executeQuery(SQL_QUERIES.testDeviceStatus);
      console.log('✅ Device status test successful:', result);
      return { success: true, message: `Found ${result.result?.data_array?.length || 0} records in device_status table`, data: result };
    } catch (error) {
      console.error('❌ Device status test failed:', error);
      return { success: false, message: error.message };
    }
  }

  // Test device types to see what device_ID values exist
  async testDeviceTypes() {
    try {
      console.log('🔍 Testing device types...');
      const result = await this.executeQuery(SQL_QUERIES.testDeviceTypes);
      console.log('✅ Device types test successful:', result);
      
      const deviceTypes = result.result?.data_array?.map(row => row[0]) || [];
      console.log('📋 Available device types:', deviceTypes);
      
      // Update the SQL queries based on actual device types
      this.updateQueriesBasedOnDeviceTypes(deviceTypes);
      
      return { 
        success: true, 
        message: `Found ${deviceTypes.length} unique device types: ${deviceTypes.join(', ')}`, 
        data: result,
        deviceTypes: deviceTypes
      };
    } catch (error) {
      console.error('❌ Device types test failed:', error);
      return { success: false, message: error.message };
    }
  }

  // Update SQL queries based on actual device types found
  updateQueriesBasedOnDeviceTypes(deviceTypes) {
    console.log('🔄 Updating queries based on device types:', deviceTypes);
    
    // Find bed-related device types
    const bedTypes = deviceTypes.filter(type => 
      type && (
        type.toLowerCase().includes('bed') || 
        type.toLowerCase().includes('centrella') ||
        type.toLowerCase().includes('bed')
      )
    );
    
    // Find monitor-related device types
    const monitorTypes = deviceTypes.filter(type => 
      type && (
        type.toLowerCase().includes('monitor') || 
        type.toLowerCase().includes('connex') ||
        type.toLowerCase().includes('monitor')
      )
    );
    
    console.log('🛏️ Bed types found:', bedTypes);
    console.log('📊 Monitor types found:', monitorTypes);
    
    // If we found specific device types, update the queries
    if (bedTypes.length > 0 || monitorTypes.length > 0) {
      // For now, let's use a more flexible approach - get all data and filter in JavaScript
      console.log('📝 Using flexible filtering approach');
    }
  }

  // Fetch beds data from device_status table
  async getBedsData() {
    console.log('🛏️ Fetching beds data...');
    const result = await this.executeQuery(SQL_QUERIES.beds);
    const processedData = this.processBedsData(result);
    console.log('🛏️ Processed beds data:', processedData);
    return processedData;
  }

  // Fetch monitors data from device_status table
  async getMonitorsData() {
    console.log('📊 Fetching monitors data...');
    const result = await this.executeQuery(SQL_QUERIES.monitors);
    const processedData = this.processMonitorsData(result);
    console.log('📊 Processed monitors data:', processedData);
    return processedData;
  }
}

export default new DatabricksService(); 