// Databricks Configuration
export const DATABRICKS_CONFIG = {
  // Base URL for Databricks SQL API
  baseUrl: process.env.REACT_APP_DATABRICKS_URL || 'https://adb-2905774078433149.9.azuredatabricks.net/api/2.0/sql/statements',
  
  // SQL Warehouse ID
  warehouseId: process.env.REACT_APP_DATABRICKS_WAREHOUSE_ID || '820ef82632a2804b',
  
  // Access token (set via environment variable)
  accessToken: process.env.REACT_APP_DATABRICKS_TOKEN || '',
  
  // Database and schema
  database: 'dev_ramai',
  schema: 'dev1_ramai_gold',
  
  // Request timeout
  timeout: '30s',
  
  // Debug mode - enabled for troubleshooting
  debug: true
};

// SQL Queries for different data types
export const SQL_QUERIES = {
  // Simple test query to see what's in device_status table
  testDeviceStatus: `
    SELECT 
      device_ID,
      serialNumber,
      firmware,
      configuration,
      battery_EOL
    FROM ${DATABRICKS_CONFIG.database}.${DATABRICKS_CONFIG.schema}.device_status 
    LIMIT 10
  `,
  
  // Query to see all unique device_ID values
  testDeviceTypes: `
    SELECT DISTINCT device_ID
    FROM ${DATABRICKS_CONFIG.database}.${DATABRICKS_CONFIG.schema}.device_status 
    ORDER BY device_ID
  `,
  
  // Query for beds data - using device_status table (fetch all, filter in JS)
  beds: `
    SELECT 
      ds.device_ID as assetType,
      ds.patientPresence_Status as patientPresence,
      ds.serialNumber,
      ds.custom_Label as customLabel,
      ds.firmware as firmwareVersion,
      r.hr_Facility as campus,
      r.hr_Facility as building,
      'Floor 1' as floor,
      ds.ap_Mac as apLocation
    FROM ${DATABRICKS_CONFIG.database}.${DATABRICKS_CONFIG.schema}.device_status ds
    LEFT JOIN ${DATABRICKS_CONFIG.database}.${DATABRICKS_CONFIG.schema}.rls r 
      ON ds.tenantid = r.tenantid
    ORDER BY ds.serialNumber
    LIMIT 100
  `,
  
  // Query for monitors data - using device_status table (fetch all, filter in JS)
  monitors: `
    SELECT 
      ds.device_ID as assetType,
      ds.serialNumber,
      ds.asset_Tag as assetTag,
      ds.firmware as firmwareVersion,
      ds.configuration,
      ds.battery_EOL as batteryChargeLevel,
      100 as batteryM,
      r.hr_Facility as campus,
      r.hr_Facility as building,
      'Floor 1' as floor,
      ds.ap_Mac as apLocation
    FROM ${DATABRICKS_CONFIG.database}.${DATABRICKS_CONFIG.schema}.device_status ds
    LEFT JOIN ${DATABRICKS_CONFIG.database}.${DATABRICKS_CONFIG.schema}.rls r 
      ON ds.tenantid = r.tenantid
    ORDER BY ds.serialNumber
    LIMIT 100
  `,
  
  // Query for battery history data - using device_status table
  batteryHistory: `
    SELECT 
      device_ID,
      battery_EOL as battery_level,
      100 as battery_capacity,
      lastUpdated as timestamp,
      device_ID as device_type
    FROM ${DATABRICKS_CONFIG.database}.${DATABRICKS_CONFIG.schema}.device_status 
    WHERE battery_EOL IS NOT NULL
    ORDER BY lastUpdated DESC
    LIMIT 100
  `,
  
  // Query for facility summary data - using rls table
  facilitySummary: `
    SELECT 
      hr_Facility as facility_name,
      bed_count,
      monitor_count,
      hr_OrganizationName as organization
    FROM ${DATABRICKS_CONFIG.database}.${DATABRICKS_CONFIG.schema}.rls 
    ORDER BY hr_Facility
  `,
  
  // Query for installbase data (if needed)
  installbase: `
    SELECT 
      *
    FROM ${DATABRICKS_CONFIG.database}.${DATABRICKS_CONFIG.schema}.installbase 
    LIMIT 100
  `,
  
  // Query to get all device data for JavaScript filtering
  allDevices: `
    SELECT 
      ds.device_ID as assetType,
      ds.patientPresence_Status as patientPresence,
      ds.serialNumber,
      ds.custom_Label as customLabel,
      ds.asset_Tag as assetTag,
      ds.firmware as firmwareVersion,
      ds.configuration,
      ds.battery_EOL as batteryChargeLevel,
      100 as batteryM,
      r.hr_Facility as campus,
      r.hr_Facility as building,
      'Floor 1' as floor,
      ds.ap_Mac as apLocation
    FROM ${DATABRICKS_CONFIG.database}.${DATABRICKS_CONFIG.schema}.device_status ds
    LEFT JOIN ${DATABRICKS_CONFIG.database}.${DATABRICKS_CONFIG.schema}.rls r 
      ON ds.tenantid = r.tenantid
    ORDER BY ds.serialNumber
    LIMIT 200
  `
};

// Helper function to get full table name
export const getTableName = (tableName) => {
  return `${DATABRICKS_CONFIG.database}.${DATABRICKS_CONFIG.schema}.${tableName}`;
};

// Helper function to validate configuration
export const validateConfig = () => {
  const errors = [];
  
  if (!DATABRICKS_CONFIG.accessToken) {
    errors.push('Databricks access token is required. Set REACT_APP_DATABRICKS_TOKEN in your .env file.');
  }
  
  if (!DATABRICKS_CONFIG.baseUrl) {
    errors.push('Databricks base URL is required.');
  }
  
  if (!DATABRICKS_CONFIG.warehouseId) {
    errors.push('Databricks warehouse ID is required.');
  }
  
  return errors;
}; 