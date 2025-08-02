# Asset Version Dashboard

A React-based dashboard for displaying asset version information for beds and monitors, now integrated with Databricks for real-time data.

## Features

- **Real-time Data**: Fetches data directly from Databricks gold tables
- **Asset Management**: View and search through beds and monitors
- **Interactive Charts**: Visualize firmware versions and configurations
- **Search Functionality**: Filter assets by serial number
- **Responsive Design**: Works on desktop and mobile devices

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Access to Databricks workspace with SQL warehouse
- Databricks access token

## Setup Instructions

### 1. Clone and Install Dependencies

```bash
git clone <repository-url>
cd AIChartPOC
npm install
```

### 2. Configure Databricks Access

Create a `.env` file in the root directory:

```bash
# Copy the example environment file
cp env.example .env
```

Edit the `.env` file and add your Databricks access token:

```env
REACT_APP_DATABRICKS_TOKEN=your_actual_databricks_access_token_here
```

### 3. Get Your Databricks Access Token

1. Log into your Databricks workspace
2. Go to User Settings (click your profile picture → User Settings)
3. Navigate to the "Access Tokens" tab
4. Click "Generate New Token"
5. Give it a name and set an expiration date
6. Copy the generated token and paste it in your `.env` file

### 4. Verify Databricks Configuration

The app is configured to work with:
- **Databricks URL**: `https://adb-2905774078433149.9.azuredatabricks.net/api/2.0/sql/statements`
- **Warehouse ID**: `820ef82632a2804b`
- **Database**: `dev_ramai.dev1_ramai_gold`

If you need to change these values, edit `src/services/databricksService.js`.

### 5. Start the Application

```bash
npm start
```

The app will open at `http://localhost:3000`

## Data Sources

The application fetches data from the following Databricks tables:

### Beds Data
- **Table**: `dev_ramai.dev1_ramai_gold.device_pm`
- **Filter**: Assets with `asset_type` containing 'bed' or 'Centrella'
- **Fields**: asset_type, patient_presence, serial_number, custom_label, firmware_version, campus, building, floor, ap_location

### Monitors Data
- **Table**: `dev_ramai.dev1_ramai_gold.device_pm`
- **Filter**: Assets with `asset_type` containing 'monitor' or 'Connex'
- **Fields**: asset_type, serial_number, asset_tag, firmware_version, configuration, battery_charge_level, battery_max_capacity, campus, building, floor, ap_location

### Battery History (Optional)
- **Table**: `dev_ramai.dev1_ramai_gold.battery_history`
- **Fields**: device_id, battery_level, battery_capacity, timestamp, device_type

## Troubleshooting

### Common Issues

1. **CORS Errors**: The app is configured to ignore CORS restrictions. If you still encounter issues, ensure your Databricks workspace allows cross-origin requests.

2. **Authentication Errors**: 
   - Verify your access token is correct
   - Check if the token has expired
   - Ensure the token has the necessary permissions

3. **Data Not Loading**:
   - Check the browser console for error messages
   - Verify the SQL queries in `databricksService.js` match your table structure
   - Ensure the warehouse is running and accessible

4. **Empty Results**:
   - Verify the table names and column names match your Databricks schema
   - Check if the WHERE clauses are filtering out all data
   - Ensure the database and schema names are correct

### Debug Mode

To enable debug logging, add this to your `.env` file:

```env
REACT_APP_DEBUG=true
```

## API Endpoints

The application uses the following Databricks SQL API endpoints:

- **POST** `/api/2.0/sql/statements` - Execute SQL queries
- **Headers**:
  - `Authorization: Bearer <token>`
  - `Content-Type: application/json`
  - `X-Databricks-SQL-Http-Path: /sql/1.0/warehouses/<warehouse_id>`

## Customization

### Adding New Data Sources

1. Add a new method in `src/services/databricksService.js`
2. Create the corresponding SQL query
3. Add data processing logic
4. Update the App component to use the new data

### Modifying Charts

Edit the chart configuration in the `Chart.jsx` component or modify the data processing in `databricksService.js`.

### Styling

Modify `src/index.css` to customize the appearance of the dashboard.

## Security Notes

- Never commit your `.env` file to version control
- Use environment variables for sensitive configuration
- Regularly rotate your Databricks access tokens
- Consider implementing proper authentication for production use

## Support

For issues related to:
- **Databricks**: Check your Databricks workspace logs and documentation
- **React App**: Check the browser console and React DevTools
- **Data**: Verify your SQL queries and table structure in Databricks 