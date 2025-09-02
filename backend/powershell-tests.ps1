# PowerShell Test Commands for Backend Endpoints
# Run these commands one by one to test individual endpoints

Write-Host "PowerShell Endpoint Testing Commands" -ForegroundColor Green
Write-Host "Server URL: http://localhost:5000" -ForegroundColor Yellow
Write-Host ""

# Test 1: Register a new user
Write-Host "1. Testing Register Endpoint:" -ForegroundColor Cyan
$registerBody = @{
    name = "PowerShell User"
    email = "powershell@test.com"
} | ConvertTo-Json

try {
    $response = Invoke-RestMethod -Uri "http://localhost:5000/api/auth/register" -Method POST -Body $registerBody -ContentType "application/json"
    Write-Host "Register successful:" -ForegroundColor Green
    Write-Host $response | ConvertTo-Json -Depth 3
    $otp = $response.otp
    Write-Host "OTP: $otp" -ForegroundColor Yellow
} catch {
    Write-Host "Register failed:" -ForegroundColor Red
    Write-Host $_.Exception.Message
}

Write-Host ""
Write-Host "2. Testing Verify OTP Endpoint:" -ForegroundColor Cyan
$verifyBody = @{
    email = "powershell@test.com"
    otp = $otp
} | ConvertTo-Json

try {
    $response = Invoke-RestMethod -Uri "http://localhost:5000/api/auth/verify-otp" -Method POST -Body $verifyBody -ContentType "application/json"
    Write-Host "OTP verification successful:" -ForegroundColor Green
    Write-Host $response | ConvertTo-Json -Depth 3
} catch {
    Write-Host "OTP verification failed:" -ForegroundColor Red
    Write-Host $_.Exception.Message
}

Write-Host ""
Write-Host "3. Testing Login Endpoint:" -ForegroundColor Cyan
$loginBody = @{
    email = "powershell@test.com"
} | ConvertTo-Json

try {
    $response = Invoke-RestMethod -Uri "http://localhost:5000/api/auth/login" -Method POST -Body $loginBody -ContentType "application/json"
    Write-Host "Login OTP sent:" -ForegroundColor Green
    Write-Host $response | ConvertTo-Json -Depth 3
    $loginOtp = $response.otp
    Write-Host "Login OTP: $loginOtp" -ForegroundColor Yellow
} catch {
    Write-Host "Login failed:" -ForegroundColor Red
    Write-Host $_.Exception.Message
}

Write-Host ""
Write-Host "4. Testing Login Verify Endpoint:" -ForegroundColor Cyan
$loginVerifyBody = @{
    email = "powershell@test.com"
    otp = $loginOtp
} | ConvertTo-Json

try {
    $response = Invoke-RestMethod -Uri "http://localhost:5000/api/auth/login-verify" -Method POST -Body $loginVerifyBody -ContentType "application/json"
    Write-Host "Login verification successful:" -ForegroundColor Green
    Write-Host $response | ConvertTo-Json -Depth 3
    $token = $response.token
    Write-Host "JWT Token: $($token.Substring(0, 20))..." -ForegroundColor Yellow
} catch {
    Write-Host "Login verification failed:" -ForegroundColor Red
    Write-Host $_.Exception.Message
}

Write-Host ""
Write-Host "5. Testing Users List Endpoint:" -ForegroundColor Cyan
try {
    $response = Invoke-RestMethod -Uri "http://localhost:5000/api/test/users" -Method GET
    Write-Host "Users list retrieved:" -ForegroundColor Green
    Write-Host $response | ConvertTo-Json -Depth 3
} catch {
    Write-Host "Failed to get users list:" -ForegroundColor Red
    Write-Host $_.Exception.Message
}

Write-Host ""
Write-Host "All tests completed!" -ForegroundColor Green 