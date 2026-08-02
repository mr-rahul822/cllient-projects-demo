// Google Sheets Integration Configuration
// Replace GOOGLE_SHEETS_SCRIPT_URL with Dr. Pratik Agrawal's Google Apps Script Web App URL once deployed.
// Instructions on how to generate this URL are included in GoogleSheetsSetupGuide.md

export const GOOGLE_SHEETS_SCRIPT_URL = ""; // e.g. "https://script.google.com/macros/s/.../exec"

export async function sendBookingToGoogleSheets(bookingData) {
  // Always save to localStorage backup so no booking is lost
  try {
    const existing = JSON.parse(localStorage.getItem('agrawal_clinic_bookings') || '[]');
    existing.unshift({
      ...bookingData,
      id: 'BOOK-' + Date.now(),
      createdAt: new Date().toISOString(),
    });
    localStorage.setItem('agrawal_clinic_bookings', JSON.stringify(existing));
  } catch (err) {
    console.warn('LocalStorage save error:', err);
  }

  // If Google Sheets Script URL is configured, post to Google Sheets
  if (GOOGLE_SHEETS_SCRIPT_URL && GOOGLE_SHEETS_SCRIPT_URL.trim() !== '') {
    try {
      await fetch(GOOGLE_SHEETS_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors', // Google Apps Script Web App requirement
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(bookingData),
      });
      return { success: true, method: 'google_sheets' };
    } catch (error) {
      console.error('Failed to post to Google Sheets:', error);
      return { success: false, method: 'local_backup' };
    }
  }

  return { success: true, method: 'local_backup' };
}
