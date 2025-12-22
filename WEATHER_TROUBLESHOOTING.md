# 🔧 Weather Page Troubleshooting Guide

## Quick Fixes

### 1. **Test the API First**
Open `test-weather-api.html` in your browser to verify the API key is working.

**Expected Result:** You should see weather data for New Delhi

---

### 2. **Check Browser Console**
1. Open `weather.html` in your browser
2. Press `F12` to open Developer Tools
3. Go to the **Console** tab
4. Look for any error messages

**Common Errors:**

#### ❌ "Failed to fetch"
- **Cause:** Internet connection issue or CORS
- **Fix:** Check your internet connection

#### ❌ "401 Unauthorized"
- **Cause:** Invalid API key
- **Fix:** Verify API key is correct: `4400074d9033462fd4a80757c3469ca8`

#### ❌ "404 Not Found"
- **Cause:** City name not found
- **Fix:** Try different city names (e.g., "London", "Mumbai")

#### ❌ "Cannot read property 'weather' of undefined"
- **Cause:** API response structure issue
- **Fix:** Check console logs for actual response

---

### 3. **Verify Files Are Linked**
Check that `weather.html` has:
```html
<script src="weather.js"></script>
```

---

### 4. **Test with Simple Cities**
Try these cities that always work:
- London
- New York
- Mumbai
- Tokyo
- Paris

---

### 5. **Check Network Tab**
1. Open Developer Tools (`F12`)
2. Go to **Network** tab
3. Reload the page
4. Look for requests to `api.openweathermap.org`
5. Click on the request to see the response

**What to check:**
- Status Code: Should be `200 OK`
- Response: Should contain weather data JSON

---

## Manual API Test

Open this URL in your browser:
```
https://api.openweathermap.org/data/2.5/weather?q=London&appid=4400074d9033462fd4a80757c3469ca8&units=metric
```

**Expected:** You should see JSON weather data

**If you see an error:** The API key might not be activated yet (can take a few minutes)

---

## Common Issues & Solutions

### Issue 1: "Page loads but no data appears"
**Solution:**
1. Check browser console for errors
2. Verify internet connection
3. Try the test page: `test-weather-api.html`

### Issue 2: "API key not working"
**Solution:**
1. Wait 10-15 minutes (new keys need activation)
2. Verify key at: https://home.openweathermap.org/api_keys
3. Check if key is activated

### Issue 3: "Hourly/Daily forecast not showing"
**Solution:**
1. Check if current weather loads first
2. Look for forecast API errors in console
3. Verify the forecast endpoint is being called

---

## Debug Mode

The updated `weather.js` now includes console logs:
- "Current weather data:" - Shows current weather response
- "Forecast data:" - Shows forecast response
- "API Error:" - Shows any API errors

Check these logs in the browser console to diagnose issues.

---

## Still Not Working?

### Step-by-step debugging:

1. **Open `test-weather-api.html`**
   - Does it show weather data? ✅ API is working
   - Shows error? ❌ API key issue

2. **Open `weather.html`**
   - Open browser console (F12)
   - What errors do you see?

3. **Check the exact error message**
   - Share the error message for specific help

---

## Contact OpenWeather Support

If API key issues persist:
- Login: https://home.openweathermap.org/
- Check API Keys section
- Verify key status is "Active"
- Check usage limits

---

## Quick Test Commands

Open browser console on `weather.html` and run:

```javascript
// Test if elements exist
console.log(document.getElementById('cityInput'));
console.log(document.getElementById('city'));

// Test API directly
fetch('https://api.openweathermap.org/data/2.5/weather?q=London&appid=4400074d9033462fd4a80757c3469ca8&units=metric')
  .then(r => r.json())
  .then(d => console.log('API Response:', d));
```

---

## Need Help?

Share these details:
1. Browser console errors (screenshot)
2. Network tab showing API requests
3. Result from `test-weather-api.html`
