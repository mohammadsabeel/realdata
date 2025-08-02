// Mock data for beds
export const bedsData = {
  firmwareChart: {
    title: "Assets Per Firmware Version",
    data: [
      { version: "1.35.613", count: 15, percentage: 25.00 },
      { version: "1.44.506", count: 12, percentage: 20.00 },
      { version: "1.42.789", count: 10, percentage: 16.67 },
      { version: "1.38.245", count: 8, percentage: 13.33 },
      { version: "1.41.123", count: 6, percentage: 10.00 },
      { version: "1.39.456", count: 4, percentage: 6.67 },
      { version: "1.37.890", count: 3, percentage: 5.00 },
      { version: "1.40.234", count: 2, percentage: 3.33 },
      { version: "1.36.567", count: 2, percentage: 3.33 },
      { version: "1.43.123", count: 1, percentage: 1.67 },
      { version: "1.45.789", count: 1, percentage: 1.67 },
      { version: "1.46.012", count: 1, percentage: 1.67 }
    ]
  },
  assets: [
    {
      assetType: "Centrella",
      patientPresence: "Absent",
      serialNumber: "U211PF2748",
      customLabel: "Batesville bed",
      firmwareVersion: "1.35.613",
      campus: "Main Campus",
      building: "Building A",
      floor: "Floor 1",
      apLocation: "AP-001"
    },
    {
      assetType: "Centrella",
      patientPresence: "Present",
      serialNumber: "X031PF1865",
      customLabel: "ICU Bed 1",
      firmwareVersion: "1.44.506",
      campus: "Main Campus",
      building: "Building B",
      floor: "Floor 2",
      apLocation: "AP-002"
    },
    {
      assetType: "Centrella",
      patientPresence: "Absent",
      serialNumber: "Y145PF3921",
      customLabel: "Emergency Bed",
      firmwareVersion: "1.42.789",
      campus: "Emergency Wing",
      building: "Building C",
      floor: "Floor 1",
      apLocation: "AP-003"
    },
    {
      assetType: "Centrella",
      patientPresence: "Present",
      serialNumber: "Z267PF4853",
      customLabel: "Recovery Bed",
      firmwareVersion: "1.38.245",
      campus: "Main Campus",
      building: "Building A",
      floor: "Floor 3",
      apLocation: "AP-004"
    },
    {
      assetType: "Centrella",
      patientPresence: "Absent",
      serialNumber: "A389PF5765",
      customLabel: "Surgery Bed",
      firmwareVersion: "1.41.123",
      campus: "Surgery Center",
      building: "Building D",
      floor: "Floor 2",
      apLocation: "AP-005"
    },
    {
      assetType: "Centrella",
      patientPresence: "Present",
      serialNumber: "B501PF6677",
      customLabel: "Pediatric Bed",
      firmwareVersion: "1.39.456",
      campus: "Children's Wing",
      building: "Building E",
      floor: "Floor 1",
      apLocation: "AP-006"
    },
    {
      assetType: "Centrella",
      patientPresence: "Absent",
      serialNumber: "C623PF7589",
      customLabel: "Maternity Bed",
      firmwareVersion: "1.37.890",
      campus: "Maternity Ward",
      building: "Building F",
      floor: "Floor 2",
      apLocation: "AP-007"
    },
    {
      assetType: "Centrella",
      patientPresence: "Present",
      serialNumber: "D745PF8491",
      customLabel: "Isolation Bed",
      firmwareVersion: "1.40.234",
      campus: "Isolation Unit",
      building: "Building G",
      floor: "Floor 1",
      apLocation: "AP-008"
    }
  ]
};

// Mock data for monitors
export const monitorsData = {
  firmwareChart: {
    title: "Assets Per Firmware Version",
    data: [
      { version: "1.01.00.3", count: 25, percentage: 20.83 },
      { version: "1.01.00-A12", count: 20, percentage: 16.67 },
      { version: "1.01.00-A10", count: 18, percentage: 15.00 },
      { version: "1.01.00.1", count: 15, percentage: 12.50 },
      { version: "1.01.00-A11", count: 12, percentage: 10.00 },
      { version: "1.01.00-B15", count: 10, percentage: 8.33 },
      { version: "1.01.00-C20", count: 8, percentage: 6.67 },
      { version: "1.01.00-D25", count: 6, percentage: 5.00 },
      { version: "1.01.00-E30", count: 4, percentage: 3.33 },
      { version: "1.01.00-F35", count: 2, percentage: 1.67 },
      { version: "1.01.00-G40", count: 2, percentage: 1.67 },
      { version: "1.01.00-H45", count: 1, percentage: 0.83 },
      { version: "1.01.00-I50", count: 1, percentage: 0.83 }
    ]
  },
  configurationChart: {
    title: "Assets Per Configuration",
    data: [
      { config: "Cloud1CallHome", count: 30, percentage: 25.00 },
      { config: "CallHome5OnPr", count: 25, percentage: 20.83 },
      { config: "SkiporApplyUnatt.", count: 20, percentage: 16.67 },
      { config: "CaRootOnly-c36.", count: 15, percentage: 12.50 },
      { config: "SCRM_NCE_SS.", count: 12, percentage: 10.00 },
      { config: "DirectEMR-PQRY", count: 8, percentage: 6.67 },
      { config: "DBVPN-c360", count: 6, percentage: 5.00 },
      { config: "SecureNet-v2", count: 4, percentage: 3.33 },
      { config: "BackupConfig-v3", count: 3, percentage: 2.50 },
      { config: "EmergencyMode-v1", count: 2, percentage: 1.67 },
      { config: "TestConfig-v5", count: 1, percentage: 0.83 },
      { config: "DebugConfig-v2", count: 1, percentage: 0.83 }
    ]
  },
  assets: [
    {
      assetType: "Connex360",
      serialNumber: "121180004948",
      assetTag: "MON-001",
      firmwareVersion: "1.01.00.3",
      configuration: "Cloud1CallHome5-c360.config",
      batteryChargeLevel: 99.00,
      batteryM: 100.00
    },
    {
      assetType: "Connex360",
      serialNumber: "121180004953",
      assetTag: "MON-002",
      firmwareVersion: "1.01.00.3",
      configuration: "SCRM_DirectEMR_PQRY-c360.config",
      batteryChargeLevel: 98.00,
      batteryM: 100.00
    },
    {
      assetType: "Connex360",
      serialNumber: "121180004963",
      assetTag: "MON-003",
      firmwareVersion: "1.01.00.1",
      configuration: "DBVPN-c360.config",
      batteryChargeLevel: 3.00,
      batteryM: 99.00
    },
    {
      assetType: "Connex360",
      serialNumber: "121180004975",
      assetTag: "MON-004",
      firmwareVersion: "1.01.00-A12",
      configuration: "CallHome5OnPr-c360.config",
      batteryChargeLevel: 85.00,
      batteryM: 100.00
    },
    {
      assetType: "Connex360",
      serialNumber: "121180004987",
      assetTag: "MON-005",
      firmwareVersion: "1.01.00-A10",
      configuration: "SkiporApplyUnatt-c360.config",
      batteryChargeLevel: 67.00,
      batteryM: 98.00
    },
    {
      assetType: "Connex360",
      serialNumber: "121180004999",
      assetTag: "MON-006",
      firmwareVersion: "1.01.00-A11",
      configuration: "CaRootOnly-c36-c360.config",
      batteryChargeLevel: 45.00,
      batteryM: 97.00
    },
    {
      assetType: "Connex360",
      serialNumber: "121180005001",
      assetTag: "MON-007",
      firmwareVersion: "1.01.00-B15",
      configuration: "SCRM_NCE_SS-c360.config",
      batteryChargeLevel: 92.00,
      batteryM: 100.00
    },
    {
      assetType: "Connex360",
      serialNumber: "121180005013",
      assetTag: "MON-008",
      firmwareVersion: "1.01.00-C20",
      configuration: "DirectEMR-PQRY-c360.config",
      batteryChargeLevel: 78.00,
      batteryM: 99.00
    },
    {
      assetType: "Connex360",
      serialNumber: "121180005025",
      assetTag: "MON-009",
      firmwareVersion: "1.01.00-D25",
      configuration: "DBVPN-c360.config",
      batteryChargeLevel: 15.00,
      batteryM: 96.00
    },
    {
      assetType: "Connex360",
      serialNumber: "121180005037",
      assetTag: "MON-010",
      firmwareVersion: "1.01.00-E30",
      configuration: "SecureNet-v2-c360.config",
      batteryChargeLevel: 88.00,
      batteryM: 100.00
    },
    {
      assetType: "Connex360",
      serialNumber: "121180005049",
      assetTag: "MON-011",
      firmwareVersion: "1.01.00-F35",
      configuration: "Cloud1CallHome5-c360.config",
      batteryChargeLevel: 55.00,
      batteryM: 98.00
    },
    {
      assetType: "Connex360",
      serialNumber: "121180005061",
      assetTag: "MON-012",
      firmwareVersion: "1.01.00.3",
      configuration: "CallHome5OnPr-c360.config",
      batteryChargeLevel: 73.00,
      batteryM: 99.00
    }
  ]
}; 