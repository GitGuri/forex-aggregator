const axios = require('axios');

const BASE_URL = 'http://localhost:3000/api';
let authToken = '';

const testUser = {
  username: 'testuser',
  password: 'password123'
};

async function testAPI() {
  console.log('🧪 Testing Forex Aggregator API\n');

  try {
        console.log('1. Testing Health Check...');
    const healthResponse = await axios.get('http://localhost:3000/health');
    console.log('✅ Health Check:', healthResponse.data);
    console.log('');

    console.log('2. Testing User Signup...');
    const signupResponse = await axios.post(`${BASE_URL}/auth/signup`, testUser);
    authToken = signupResponse.data.token;
    console.log('✅ Signup successful, token received');
    console.log('');

    console.log('3. Testing User Login...');
    const loginResponse = await axios.post(`${BASE_URL}/auth/login`, testUser);
    authToken = loginResponse.data.token;
    console.log('✅ Login successful, token received');
    console.log('');

    console.log('4. Testing Get All Rates...');
    const ratesResponse = await axios.get(`${BASE_URL}/rates`, {
      headers: { Authorization: `Bearer ${authToken}` }
    });
    console.log('✅ Get All Rates:', ratesResponse.data);
    console.log('');

    console.log('5. Testing Get Specific Currency Pair Rate...');
    try {
      const specificRateResponse = await axios.get(`${BASE_URL}/rates/USD-GBP`, {
        headers: { Authorization: `Bearer ${authToken}` }
      });
      console.log('✅ Get Specific Rate:', specificRateResponse.data);
    } catch (error) {
      if (error.response && error.response.status === 404) {
        console.log('ℹ️  No rates found for USD-GBP (this is expected if no rates have been fetched yet)');
      } else {
        throw error;
      }
    }
    console.log('');

    console.log('6. Testing Get Historical Rates...');
    const historicalResponse = await axios.get(`${BASE_URL}/historical/rates`, {
      headers: { Authorization: `Bearer ${authToken}` }
    });
    console.log('✅ Get Historical Rates:', historicalResponse.data);
    console.log('');

    console.log('🎉 All API tests completed successfully!');
    console.log('\n📝 Next Steps:');
    console.log('1. Run "npm run scheduler" to start fetching forex rates');
    console.log('2. Wait for rates to be fetched and stored');
    console.log('3. Test the rate endpoints again to see actual forex data');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
    if (error.response) {
      console.error('Response status:', error.response.status);
      console.error('Response data:', error.response.data);
    }
    process.exit(1);
  }
}

testAPI(); 