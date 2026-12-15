const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();

const PORT = 5001;
const BASE_URL = `http://127.0.0.1:${PORT}`;

let server;

// Application liveness endpoint
app.get("/health", (req, res) => {
  return res.status(200).json({
    status: "UP",
    service: "MERN Resilience Test"
  });
});

// Database readiness endpoint
app.get("/ready", (req, res) => {
  const connected = mongoose.connection.readyState === 1;

  if (!connected) {
    return res.status(503).json({
      status: "NOT_READY",
      database: "DISCONNECTED"
    });
  }

  return res.status(200).json({
    status: "READY",
    database: "CONNECTED"
  });
});

// Simulated database-dependent API endpoint
app.get("/api/test", (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      error: "Database unavailable"
    });
  }

  return res.status(200).json({
    message: "Database connection available"
  });
});

// Connect to MongoDB
async function connectDatabase() {
  await mongoose.connect(process.env.DB, {
    serverSelectionTimeoutMS: 10000
  });
}

// Check an HTTP endpoint
async function checkEndpoint(path, expectedStatus) {
  const response = await fetch(`${BASE_URL}${path}`);

  const data = await response.json();

  console.log(`\nEndpoint: ${path}`);
  console.log(`HTTP Status: ${response.status}`);
  console.log("Response:", JSON.stringify(data));

  if (response.status !== expectedStatus) {
    throw new Error(
      `Expected HTTP ${expectedStatus}, ` +
      `received ${response.status}`
    );
  }

  console.log("TEST PASSED");
}

// Run resilience tests
async function runTests() {
  try {
    if (!process.env.DB) {
      throw new Error("MongoDB connection string missing");
    }

    console.log("=================================");
    console.log("MERN DATABASE RESILIENCE TEST");
    console.log("=================================");

    // Connect before starting the test server
    console.log("\nConnecting to MongoDB Atlas...");

    await connectDatabase();

    console.log("MongoDB connected successfully");

    server = app.listen(PORT, "127.0.0.1");

    await new Promise((resolve, reject) => {
      server.once("listening", resolve);
      server.once("error", reject);
    });

    console.log(`Test server running on port ${PORT}`);

    // TEST 1: Database connected
    console.log("\nTEST 1: DATABASE CONNECTED");

    await checkEndpoint("/health", 200);
    await checkEndpoint("/ready", 200);
    await checkEndpoint("/api/test", 200);

    // TEST 2: Database disconnected
    console.log("\nTEST 2: DATABASE DISCONNECTED");

    await mongoose.disconnect();

    console.log("Test database connection closed");

    await checkEndpoint("/health", 200);
    await checkEndpoint("/ready", 503);
    await checkEndpoint("/api/test", 503);

    // TEST 3: Database recovery
    console.log("\nTEST 3: DATABASE RECONNECTION");

    await connectDatabase();

    console.log("MongoDB reconnected successfully");

    await checkEndpoint("/health", 200);
    await checkEndpoint("/ready", 200);
    await checkEndpoint("/api/test", 200);

    console.log("\n=================================");
    console.log("ALL RESILIENCE TESTS PASSED");
    console.log("=================================");

  } catch (error) {
    console.error("\nRESILIENCE TEST FAILED:");
    console.error(error.message);

    process.exitCode = 1;

  } finally {
    // Close test server
    if (server) {
      await new Promise((resolve) => {
        server.close(resolve);
      });
    }

    // Close test database connection
    await mongoose.disconnect();

    console.log("\nTest environment cleaned up");
  }
}

runTests();
