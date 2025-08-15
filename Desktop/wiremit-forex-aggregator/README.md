# Forex Rate Aggregator

A backend service that aggregates forex rates from multiple public APIs, calculates averages, and applies markup for customer-facing rates.

## Features

- **Authentication & Authorization**: User signup and login with JWT tokens
- **Forex Rate Aggregation**: Fetches rates from multiple public APIs
- **Rate Calculation**: Calculates average rates and applies 0.10 markup
- **Persistent Storage**: Stores rates with timestamps in MongoDB
- **Scheduled Updates**: Refreshes rates every hour automatically
- **RESTful API**: Complete API endpoints for all operations

## API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login

### Forex Rates (Protected - Requires Authentication)
- `GET /api/rates` - Get all current rates
- `GET /api/rates/:currencyPair` - Get rate for specific currency pair
- `GET /api/historical/rates` - Get historical rates (with optional currency pair filter)

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd forex-aggregator
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**
   Create a `.env` file in the root directory:
   ```env
   # MongoDB Connection String
   MONGODB_URI=mongodb://localhost:27017/forex-aggregator
   
   # JWT Secret for Authentication
   JWT_SECRET=your-super-secret-jwt-key-here
   
   # Server Port
   PORT=3000
   ```

4. **Start the application**
   ```bash
   # Start the main server
   npm start
   
   # Or for development with auto-reload
   npm run dev
   ```

5. **Start the rate scheduler** (in a separate terminal)
   ```bash
   npm run scheduler
   ```

## Usage Examples

### 1. User Registration
```bash
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"username": "testuser", "password": "password123"}'
```

### 2. User Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username": "testuser", "password": "password123"}'
```

### 3. Get All Rates (with authentication)
```bash
curl -X GET http://localhost:3000/api/rates \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### 4. Get Specific Currency Pair Rate
```bash
curl -X GET http://localhost:3000/api/rates/USD-GBP \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### 5. Get Historical Rates
```bash
curl -X GET "http://localhost:3000/api/historical/rates?currencyPair=USD-GBP" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## Architecture

### Directory Structure
```
src/
├── api/
│   ├── auth/
│   │   ├── auth.controller.js    # Authentication logic
│   │   ├── auth.middleware.js    # JWT verification middleware
│   │   └── auth.route.js         # Authentication routes
│   └── forex/
│       ├── forex.controller.js   # Forex rate endpoints
│       ├── forex.service.js      # Rate aggregation logic
│       └── forex.routes.js       # Forex routes
├── config/
│   └── secrets.js                # Environment variables
├── database/
│   └── models/
│       ├── rate.model.js         # Rate data model
│       └── user.model.js         # User data model
└── jobs/
    ├── rate-fetcher.js           # One-time rate fetching
    └── scheduler.js              # Hourly rate scheduler
```

### Key Components

1. **Authentication System**
   - Uses JWT tokens for stateless authentication
   - Password hashing with bcrypt
   - Protected routes middleware

2. **Forex Rate Aggregation**
   - Fetches from multiple public APIs
   - Calculates average rates
   - Applies 0.10 markup
   - Stores in MongoDB with timestamps

3. **Scheduled Jobs**
   - Runs every hour automatically
   - Fetches fresh rates from APIs
   - Updates database with new rates

4. **Security Features**
   - Helmet for security headers
   - CORS configuration
   - Rate limiting
   - Input validation

## Currency Pairs Supported

- USD-GBP (US Dollar to British Pound)
- USD-ZAR (US Dollar to South African Rand)
- ZAR-GBP (South African Rand to British Pound)

## Public APIs Used

The service aggregates rates from multiple public forex APIs:
- ExchangeRate-API
- Fixer.io (Free Tier)
- CurrencyAPI

## Error Handling

The service includes comprehensive error handling:
- Database connection errors
- API fetch failures
- Authentication errors
- Input validation errors
- Rate limiting

## Monitoring

- Health check endpoint: `GET /health`
- Console logging for all operations
- Error tracking and reporting

## Production Considerations

1. **Environment Variables**: Use strong JWT secrets and secure MongoDB connections
2. **Rate Limiting**: Adjust rate limits based on expected traffic
3. **Monitoring**: Add application monitoring and logging
4. **Backup**: Implement database backup strategies
5. **SSL**: Use HTTPS in production
6. **API Keys**: Consider using paid APIs for better reliability

## License

MIT License