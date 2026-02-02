// Test koneksi API - VERSION YANG DIPERBAIKI
async function testApiConnection() {
  const statusText = document.getElementById('apiStatusText');
  const statusIndicator = document.querySelector('.status-indicator');
  
  if (!statusText || !statusIndicator) return;
  
  try {
    if (CONFIG.TEST_MODE) {
      statusText.textContent = 'API (Simulasi Mode)';
      statusIndicator.style.backgroundColor = '#ff9800';
      return;
    }
    
    // Test dengan GET request sederhana
    const testUrl = CONFIG.API_URL + '?test=1';
    console.log('🔗 Testing API connection to:', testUrl);
    
    const response = await fetch(testUrl);
    const result = await response.text();
    
    try {
      const data = JSON.parse(result);
      if (data.status === 'OK' || data.success) {
        statusText.textContent = 'API Terhubung';
        statusIndicator.style.backgroundColor = '#4caf50';
        console.log('✅ API Connection: OK');
      } else {
        statusText.textContent = 'API Error';
        statusIndicator.style.backgroundColor = '#f44336';
        console.warn('⚠️ API Response Error:', data);
      }
    } catch (parseError) {
      // Jika response bukan JSON, cek jika mengandung teks OK
      if (result.includes('OK') || result.includes('success')) {
        statusText.textContent = 'API Terhubung';
        statusIndicator.style.backgroundColor = '#4caf50';
        console.log('✅ API Connection: OK (non-JSON response)');
      } else {
        statusText.textContent = 'API Error';
        statusIndicator.style.backgroundColor = '#f44336';
        console.warn('⚠️ API Invalid Response:', result.substring(0, 100));
      }
    }
    
  } catch (error) {
    console.warn('⚠️ API Connection Test Failed:', error);
    statusText.textContent = 'API Tidak Terhubung';
    statusIndicator.style.backgroundColor = '#f44336';
    
    // Coba lagi dalam 3 detik
    setTimeout(testApiConnection, 3000);
  }
}