#!/bin/bash

# Base URL
BASE_URL="http://localhost:3000"

echo "--- Adding a job that will SUCCEED ---"
curl -X POST -H "Content-Type: application/json" \
     -d '{"shouldFail": false, "someData": "this job will succeed"}' \
     "$BASE_URL/add-test-job"
echo -e "\n"

sleep 2

echo "--- Adding a job that will FAIL (no retries) ---"
curl -X POST -H "Content-Type: application/json" \
     -d '{"shouldFail": true, "someData": "this job will fail"}' \
     "$BASE_URL/add-test-job"
echo -e "\n"

sleep 2

echo "--- Adding a job that will FAIL (with retries) ---"
curl -X POST -H "Content-Type: application/json" \
     -d '{"shouldFail": true, "withRetries": true, "someData": "this job will fail and retry"}' \
     "$BASE_URL/add-test-job"
echo -e "\n"

echo "--- Adding a regular email job ---"
curl -X POST -H "Content-Type: application/json" \
     -d '{"to": "test@example.com", "subject": "From script", "text": "This is a test email job."}' \
     "$BASE_URL/send-email"
echo -e "\n"

echo "All test jobs have been added. Check the console and the Bull Board at $BASE_URL/admin/queues"
