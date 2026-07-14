const http = require('http');

// Helper to make requests
function makeRequest(url, method = 'GET', headers = {}, body = null) {
  return new Promise((resolve, reject) => {
    const options = {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...headers
      }
    };
    
    const req = http.request(url, options, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        try {
          resolve({
            status: res.statusCode,
            headers: res.headers,
            body: data ? JSON.parse(data) : {}
          });
        } catch (e) {
          resolve({
            status: res.statusCode,
            headers: res.headers,
            body: { text: data }
          });
        }
      });
    });
    
    req.on('error', (err) => { reject(err); });
    
    if (body) {
      req.write(typeof body === 'string' ? body : JSON.stringify(body));
    }
    req.end();
  });
}

async function runTests() {
  console.log('==================================================');
  console.log('STARTING API INTEGRATION & VALIDATION TESTS');
  console.log('==================================================\n');

  const BASE_URL = 'http://localhost:3000';
  let adminCookie = '';
  let freelancerCookie = '';

  try {
    // Hydrate database to reset state before running tests
    console.log('Clearing and Hydrating Database Seeds...');
    const hydrateRes = await makeRequest(`${BASE_URL}/api/auth`, 'POST', {}, { action: 'hydrate' });
    if (hydrateRes.status === 200 && hydrateRes.body.success) {
      console.log('✔ Database seeds hydrated successfully.');
    } else {
      throw new Error('Database hydration failed.');
    }

    // ----------------------------------------------------
    // TEST 1: Verifying session behavior (Login Gate)
    // ----------------------------------------------------
    console.log('TEST 1: Verifying initial session is null (Login Gate active)...');
    const sessionRes = await makeRequest(`${BASE_URL}/api/auth`);
    if (sessionRes.status === 200 && sessionRes.body.user === null) {
      console.log('✔ Initial session is null. Login Gate is successfully blocking data.');
      
      // Log in as Admin to establish the base session
      console.log('Logging in as Super Admin to get administrative Cookie...');
      const adminLogin = await makeRequest(`${BASE_URL}/api/auth`, 'POST', {}, { userId: 'LOJ-STAF-2026-0E4B' });
      if (adminLogin.status === 200 && adminLogin.body.user?.role === 'Super Admin') {
        const setCookie = adminLogin.headers['set-cookie'];
        adminCookie = setCookie[0].split(';')[0];
        console.log('✔ Super Admin session established successfully.\n');
      } else {
        throw new Error('Failed to establish Super Admin session.');
      }
    } else {
      throw new Error(`Failed Test 1. Expected null user, got: ${JSON.stringify(sessionRes.body)}`);
    }

    // ----------------------------------------------------
    // TEST 2: Switch to Freelancer session
    // ----------------------------------------------------
    console.log('TEST 2: Switching session to Freelancer (usr-7)...');
    const switchRes = await makeRequest(`${BASE_URL}/api/auth`, 'POST', {}, { userId: 'LOJ-PART-2026-0001' });
    if (switchRes.status === 200 && switchRes.body.user?.role === 'Freelancer') {
      console.log('✔ Session switched to Freelancer.');
      const setCookie = switchRes.headers['set-cookie'];
      if (setCookie && setCookie[0]) {
        freelancerCookie = setCookie[0].split(';')[0];
        console.log(`✔ Freelancer Cookie acquired: ${freelancerCookie}\n`);
      }
    } else {
      throw new Error(`Failed Test 2. Status: ${switchRes.status}, Body: ${JSON.stringify(switchRes.body)}`);
    }

    // ----------------------------------------------------
    // TEST 3: Candidate Data Privacy Safeguard Protocol (Masking)
    // ----------------------------------------------------
    console.log('TEST 3: Checking PAN/Aadhaar data masking for Freelancer...');
    const listResFreelancer = await makeRequest(`${BASE_URL}/api/candidates`, 'GET', { 'Cookie': freelancerCookie });
    if (listResFreelancer.status === 200) {
      const candidates = listResFreelancer.body.candidates || [];
      const amit = candidates.find(c => c.name === 'Amit Verma');
      if (amit) {
        console.log(`Candidate Name: ${amit.name}`);
        console.log(`Raw PAN (Simulated Masked): ${amit.pan}`);
        console.log(`Raw Aadhaar (Simulated Masked): ${amit.aadhaar}`);
        if (amit.pan.includes('XXXX') && amit.aadhaar.includes('XXXX')) {
          console.log('✔ Data Privacy Safeguard Protocol verified: Aadhaar/PAN successfully masked!\n');
        } else {
          throw new Error(`Masking validation failed. PAN: ${amit.pan}, Aadhaar: ${amit.aadhaar}`);
        }
      } else {
        console.log('✔ No candidates returned or Amit Verma not found (filtered correctly or empty).\n');
      }
    } else {
      throw new Error(`Failed Test 3. Status: ${listResFreelancer.status}`);
    }

    // ----------------------------------------------------
    // TEST 4: Smart Duplicate Detection Engine
    // ----------------------------------------------------
    console.log('TEST 4: Submitting a new candidate...');
    const candidatePayload = {
      name: 'Rohan Deshmukh',
      email: 'rohan.desh@example.com',
      mobile: '+919900223344',
      skills: 'React, Redux, Node',
      experience: 3,
      currentCompany: 'Cognizant',
      salary: 900000,
      noticePeriod: 30,
      pan: 'ABCDE9876F',
      aadhaar: '987654321234',
      remarks: 'First submission'
    };

    const submitRes = await makeRequest(`${BASE_URL}/api/candidates`, 'POST', { 'Cookie': freelancerCookie }, candidatePayload);
    if (submitRes.status === 200 && submitRes.body.success) {
      console.log('✔ New candidate Rohan Deshmukh submitted successfully.\n');
    } else {
      throw new Error(`Failed Test 4. Status: ${submitRes.status}, Body: ${JSON.stringify(submitRes.body)}`);
    }

    // ----------------------------------------------------
    // TEST 5: Duplicate Collision Locking
    // ----------------------------------------------------
    console.log('TEST 5: Submitting duplicate candidate to test locking...');
    const duplicateRes = await makeRequest(`${BASE_URL}/api/candidates`, 'POST', { 'Cookie': freelancerCookie }, candidatePayload);
    if (duplicateRes.status === 409) {
      console.log('✔ Duplicate submission frozen as expected!');
      console.log(`✔ Error Message: "${duplicateRes.body.error}"\n`);
    } else {
      throw new Error(`Failed Test 5. Expected 409 Conflict, got ${duplicateRes.status}. Body: ${JSON.stringify(duplicateRes.body)}`);
    }

    // ----------------------------------------------------
    // TEST 6: Verify CRM and Jobs blocking for Freelancer
    // ----------------------------------------------------
    console.log('TEST 6: Testing CRM permissions for Freelancer...');
    const crmRes = await makeRequest(`${BASE_URL}/api/clients`, 'GET', { 'Cookie': freelancerCookie });
    if (crmRes.status === 403) {
      console.log('✔ Freelancer blocked from Clients CRM (403 Forbidden).');
    } else {
      throw new Error(`Failed Test 6. Expected 403 Forbidden, got ${crmRes.status}`);
    }

    const jobsRes = await makeRequest(`${BASE_URL}/api/jobs`, 'GET', { 'Cookie': freelancerCookie });
    if (jobsRes.status === 403) {
      console.log('✔ Freelancer blocked from Jobs CRM (403 Forbidden).\n');
    } else {
      throw new Error(`Failed Test 6. Expected 403 Forbidden, got ${jobsRes.status}`);
    }

    // ----------------------------------------------------
    // TEST 7: Verify Audit Logs for Super Admin
    // ----------------------------------------------------
    console.log('TEST 7: Resetting session to Super Admin and checking Audit Logs...');
    const resetRes = await makeRequest(`${BASE_URL}/api/auth`, 'POST', {}, { userId: 'LOJ-STAF-2026-0E4B' });
    let superCookie = '';
    if (resetRes.status === 200) {
      const setCookie = resetRes.headers['set-cookie'];
      superCookie = setCookie[0].split(';')[0];
    }
    
    const logsRes = await makeRequest(`${BASE_URL}/api/logs`, 'GET', { 'Cookie': superCookie });
    if (logsRes.status === 200) {
      const logs = logsRes.body.logs || [];
      const createLog = logs.find(l => l.action === 'CREATE_CANDIDATE' && l.details.includes('Rohan Deshmukh'));
      if (createLog) {
        console.log('✔ Audit Log verified!');
        console.log(`✔ Log Detail: "${createLog.details}" by ${createLog.userName} (${createLog.userRole})`);
        console.log(`✔ Log IP / UA: IP: ${createLog.ip} | User-Agent: ${createLog.userAgent}\n`);
      } else {
        throw new Error('Audit log for Rohan Deshmukh creation not found.');
      }
    } else {
      throw new Error(`Failed Test 7. Status: ${logsRes.status}`);
    }

    console.log('==================================================');
    console.log('✔ ALL INTEGRATION & VALIDATION TESTS PASSED');
    console.log('==================================================');

  } catch (err) {
    console.error('\n✖ TEST SUITE FAILED:');
    console.error(err);
    process.exit(1);
  }
}

runTests();
