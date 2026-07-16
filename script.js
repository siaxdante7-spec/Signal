/**
 * Calculates execution details including SL and TP with precise pip logic.
 * @param {string} symbol - The trading instrument (e.g., 'XAUUSD', 'EURUSD', 'USDJPY')
 * @param {string} direction - '// Listen for the form submission
document.querySelector('form').addEventListener('submit', function(e) {
  e.preventDefault(); // Stop the page from refreshing
  
  // Get the values entered by the user
  const usernameInput = document.querySelector('input[type="text"]').value;
  const passwordInput = document.querySelector('input[type="password"]').value;
  const errorBox = document.querySelector('.error-msg') || createErrorBox();

  // Validate the credentials
  if (usernameInput === 'admin' && passwordInput === '1234') {
    alert('Access Granted! Launching Milo Signal Dashboard...');
    // If you have a dashboard view container, you would remove the 'hidden' class here:
    // document.getElementById('dashboard-view').classList.remove('hidden');
  } else {
    errorBox.textContent = 'Invalid Username or Unlock Code. Try admin / 1234';
  }
});

// Helper function to show errors on the screen if they don't exist
function createErrorBox() {
  const div = document.createElement('div');
  div.className = 'error-msg';
  document.querySelector('form').appendChild(div);
  return div;
}
BUY' or 'SELL'
 * @param {number} entryPrice - The entry price of the trade
 */
function generateSignalWithPips(symbol, direction, entryPrice) {
    const asset = symbol.toUpperCase();
    let pipValue = 0.0001; // Default for standard Forex pairs (e.g. EURUSD)

    // 1. Determine pip sizing dynamically based on the asset class
    if (asset.includes("JPY")) {
        pipValue = 0.01; // JPY pairs use 2 decimal places for pips
    } else if (asset.includes("XAU") || asset.includes("GOLD")) {
        // NOTE: On standard XAUUSD, 1 pip = 0.01 price move. 
        // If your broker defines 1 pip as a 0.10 move, change this value to 0.10.
        pipValue = 0.01; 
    }

    // 2. Define our fixed gaps
    const slPips = 100;
    const tpPips = 1000;

    // Convert pips to raw price multipliers
    const slGap = slPips * pipValue;
    const tpGap = tpPips * pipValue;

    let slPrice = 0;
    let tpPrice = 0;

    // 3. Apply math based on trade direction
    if (direction.toUpperCase() === "BUY") {
        tpPrice = entryPrice + tpGap; // TP is above entry for BUY
        slPrice = entryPrice - slGap; // SL is below entry for BUY
    } else if (direction.toUpperCase() === "SELL") {
        tpPrice = entryPrice - tpGap; // TP is below entry for SELL
        slPrice = entryPrice + slGap; // SL is above entry for SELL
    } else {
        throw new Error("Invalid trade direction. Use 'BUY' or 'SELL'.");
    }

    // 4. Format decimal places based on asset requirements
    const decimalPlaces = (asset.includes("XAU") || asset.includes("GOLD") || asset.includes("JPY")) ? 2 : 5;

    return {
        symbol: asset,
        direction: direction.toUpperCase(),
        entry: entryPrice.toFixed(decimalPlaces),
        sl: slPrice.toFixed(decimalPlaces),
        tp: tpPrice.toFixed(decimalPlaces),
        slPips: slPips,
        tpPips: tpPips
    };
}

// ==================== LIVE EXAMPLES ====================

// Example 1: Gold Buy Trade at $2,650.00
const goldBuySignal = generateSignalWithPips("XAUUSD", "BUY", 2650.00);
console.log("--- GOLD BUY SIGNAL ---");
console.log(goldBuySignal);
/* 
Output:
{
  symbol: 'XAUUSD',
  direction: 'BUY',
  entry: '2650.00',
  sl: '2649.00',   <-- Exactly 100 pips ($1.00) below entry
  tp: '2660.00',   <-- Exactly 1000 pips ($10.00) above entry
  slPips: 100,
  tpPips: 1000
}
*/

// Example 2: EURUSD Sell Trade at 1.08500
const forexSellSignal = generateSignalWithPips("EURUSD", "SELL", 1.08500);
console.log("\n--- FOREX SELL SIGNAL ---");
console.log(forexSellSignal);
/*
Output:
{
  symbol: 'EURUSD',
  direction: 'SELL',
  entry: '1.08500',
  sl: '1.09500',   <-- Exactly 100 pips (0.0100) above entry
  tp: '0.98500',   <-- Exactly 1000 pips (0.1000) below entry
  slPips: 100,
  tpPips: 1000
}
*/
