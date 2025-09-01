
    function calculateReturn() {
      let buyPrice = parseFloat(document.getElementById('buyPrice').value);
      let currentPrice = parseFloat(document.getElementById('currentPrice').value);
      let quantity = parseFloat(document.getElementById('quantity').value);
      let years = parseFloat(document.getElementById('years').value);

      if (isNaN(buyPrice) || isNaN(currentPrice) || isNaN(quantity) || quantity <= 0) {
        document.getElementById('results').innerHTML = "<p style='color: #ff4444;'>⚠️ Please enter valid inputs!</p>";
        return;
      }

      let totalInvestment = buyPrice * quantity;
      let currentValue = currentPrice * quantity;
      let profitLoss = currentValue - totalInvestment;
      let roi = (profitLoss / totalInvestment) * 100;

      let cagr = years > 0 
        ? (Math.pow((currentValue / totalInvestment), (1 / years)) - 1) * 100 
        : null;

      let resultHTML = `
        <p>💰 Total Investment: <b>₹${totalInvestment.toFixed(2)}</b></p>
        <p>📊 Current Value: <b>₹${currentValue.toFixed(2)}</b></p>
        <p>${profitLoss >= 0 ? '✅ Profit' : '❌ Loss'}: <b>₹${profitLoss.toFixed(2)}</b></p>
        <p>📈 ROI: <b>${roi.toFixed(2)}%</b></p>
      `;

      if (cagr !== null) {
        resultHTML += `<p>📆 CAGR: <b>${cagr.toFixed(2)}%</b></p>`;
      }

      document.getElementById('results').innerHTML = resultHTML;
    }