import React, { useState, useMemo } from 'react';
import { Send, CheckCircle2, MessageCircle, RefreshCw, FileText, Lock } from 'lucide-react';
import { SectionHeading } from './SmileMark';
import { sendBookingToGoogleSheets, GOOGLE_SHEETS_SCRIPT_URL } from '../GoogleSheetsConfig';

const TIME_SLOTS = [
  '10:00 AM',
  '10:45 AM',
  '11:30 AM',
  '12:15 PM',
  '5:00 PM',
  '5:45 PM',
  '6:30 PM',
  '7:15 PM'
];

const isSlotTaken = (dayIdx, slotIdx) => (dayIdx * 3 + slotIdx * 2) % 5 === 0;

export default function BookingSection({ t, lang }) {
  const [selectedService, setSelectedService] = useState(t.services.items[0].name);
  const [selectedDay, setSelectedDay] = useState(0);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showDoctorModal, setShowDoctorModal] = useState(false);

  // Generate next 7 days dynamically
  const days = useMemo(() => {
    const arr = [];
    const today = new Date();
    const locale = lang === 'hi' ? 'hi-IN' : 'en-IN';
    for (let i = 0; i < 7; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      arr.push({
        weekday: d.toLocaleDateString(locale, { weekday: 'short' }),
        date: d.toLocaleDateString(locale, { day: '2-digit', month: 'short' }),
        full: d.toLocaleDateString(locale, { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' }),
      });
    }
    return arr;
  }, [lang]);

  const handleDaySelect = (idx) => {
    setSelectedDay(idx);
    setSelectedSlot(null);
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    if (!selectedSlot) {
      setFormError(t.booking.errSlot);
      return;
    }
    if (!patientName.trim() || patientPhone.trim().replace(/\D/g, '').length < 10) {
      setFormError(t.booking.errNamePhone);
      return;
    }
    setFormError('');
    setIsSubmitting(true);

    const bookingPayload = {
      patientName: patientName.trim(),
      patientPhone: patientPhone.trim(),
      selectedService,
      appointmentDate: days[selectedDay]?.full,
      appointmentTime: selectedSlot,
      notes: notes.trim() || 'N/A',
      bookingTimestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
    };

    // Send to Google Sheets and local storage backup
    await sendBookingToGoogleSheets(bookingPayload);

    setIsSubmitting(false);
    setConfirmed(true);
  };

  const resetBooking = () => {
    setConfirmed(false);
    setSelectedSlot(null);
    setPatientName('');
    setPatientPhone('');
    setNotes('');
    setFormError('');
  };

  const whatsappMessage = encodeURIComponent(
    `Hi Smilecraft Dental Studio! I'd like to confirm my appointment:\n\n🏥 Studio: Smilecraft Dental Studio, Bhilwara\n🩺 Service: ${selectedService}\n📅 Date: ${days[selectedDay]?.full}\n⏰ Time: ${selectedSlot}\n👤 Name: ${patientName}\n📞 Phone: ${patientPhone}${notes ? `\n📝 Notes: ${notes}` : ''}`
  );

  const whatsappLink = `https://wa.me/919876543210?text=${whatsappMessage}`;

  // Get local bookings backup
  const getStoredBookings = () => {
    try {
      return JSON.parse(localStorage.getItem('smilecraft_clinic_bookings') || '[]');
    } catch (e) {
      return [];
    }
  };

  return (
    <section id="booking" className="py-16 sm:py-24 px-5 sm:px-8 lg:px-10 bg-[#E7F3EF]">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          eyebrow={t.booking.eyebrow}
          title={t.booking.title}
          center
        />

        {!confirmed ? (
          <form
            onSubmit={handleBooking}
            className="rounded-3xl p-6 sm:p-10 shadow-xl bg-white border-2 border-[#CFE8E0]"
          >
            {/* Step 1: Service */}
            <label className="block text-base sm:text-lg font-bold mb-2.5" style={{ color: '#0F3D3E' }}>
              {t.booking.step1}
            </label>
            <select
              value={selectedService}
              onChange={(e) => setSelectedService(e.target.value)}
              className="w-full rounded-xl px-4 py-3.5 mb-7 text-sm sm:text-base font-bold border-2 border-[#CFE8E0] outline-none focus:border-[#0F3D3E] bg-[#F7F8F6]"
              style={{ color: '#0F3D3E' }}
            >
              {t.services.items.map((s) => (
                <option key={s.name} value={s.name} style={{ color: '#0F3D3E', backgroundColor: '#FFFFFF' }}>
                  {s.name} ({s.price})
                </option>
              ))}
            </select>

            {/* Step 2: Day */}
            <label className="block text-base sm:text-lg font-bold mb-2.5" style={{ color: '#0F3D3E' }}>
              {t.booking.step2}
            </label>
            <div className="flex gap-2.5 sm:gap-3 mb-7 overflow-x-auto pb-2">
              {days.map((d, i) => {
                const isSelected = selectedDay === i;
                return (
                  <button
                    type="button"
                    key={d.full}
                    onClick={() => handleDaySelect(i)}
                    className="shrink-0 w-20 sm:w-24 py-3 rounded-xl text-center transition-all duration-200 border-2"
                    style={{
                      borderColor: isSelected ? '#D64550' : '#CFE8E0',
                      backgroundColor: isSelected ? '#FBE6E4' : '#F7F8F6',
                    }}
                  >
                    <p className="text-[11px] font-bold uppercase font-mono" style={{ color: isSelected ? '#D64550' : '#175655' }}>
                      {d.weekday}
                    </p>
                    <p className="text-sm sm:text-base font-extrabold" style={{ color: '#0F3D3E' }}>
                      {d.date}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Step 3: Time Slot */}
            <label className="block text-base sm:text-lg font-bold mb-2.5" style={{ color: '#0F3D3E' }}>
              {t.booking.step3}
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-7">
              {TIME_SLOTS.map((slot, i) => {
                const taken = isSlotTaken(selectedDay, i);
                const active = selectedSlot === slot;
                return (
                  <button
                    type="button"
                    key={slot}
                    disabled={taken}
                    onClick={() => setSelectedSlot(slot)}
                    className="py-3 rounded-xl text-sm font-extrabold border-2 transition-all duration-200"
                    style={{
                      borderColor: active ? '#0F3D3E' : taken ? '#E2E8E2' : '#CFE8E0',
                      backgroundColor: taken ? '#EEF2EE' : active ? '#0F3D3E' : '#F7F8F6',
                      color: taken ? '#7C8C88' : active ? '#FFFFFF' : '#0F3D3E',
                      opacity: taken ? 0.6 : 1,
                      cursor: taken ? 'not-allowed' : 'pointer',
                      textDecoration: taken ? 'line-through' : 'none',
                    }}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>

            {/* Step 4: Details */}
            <label className="block text-base sm:text-lg font-bold mb-2.5" style={{ color: '#0F3D3E' }}>
              {t.booking.step4}
            </label>
            <div className="grid sm:grid-cols-2 gap-4 mb-4">
              <input
                type="text"
                placeholder={t.booking.fullName}
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                className="rounded-xl px-4 py-3.5 text-sm sm:text-base font-bold border-2 border-[#CFE8E0] outline-none focus:border-[#0F3D3E] bg-[#F7F8F6] placeholder:font-normal placeholder:text-[#5C6B67]"
                style={{ color: '#0F3D3E' }}
              />
              <input
                type="tel"
                placeholder={t.booking.phone}
                value={patientPhone}
                onChange={(e) => setPatientPhone(e.target.value)}
                className="rounded-xl px-4 py-3.5 text-sm sm:text-base font-bold border-2 border-[#CFE8E0] outline-none focus:border-[#0F3D3E] bg-[#F7F8F6] placeholder:font-normal placeholder:text-[#5C6B67]"
                style={{ color: '#0F3D3E' }}
              />
            </div>
            <textarea
              placeholder={t.booking.notes}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              className="w-full rounded-xl px-4 py-3.5 text-sm sm:text-base font-bold border-2 border-[#CFE8E0] outline-none focus:border-[#0F3D3E] bg-[#F7F8F6] placeholder:font-normal placeholder:text-[#5C6B67] resize-none mb-3"
              style={{ color: '#0F3D3E' }}
            />

            {formError && (
              <p className="text-sm font-bold mb-4 text-[#B93743]">
                ⚠️ {formError}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full flex items-center justify-center gap-2.5 py-4 rounded-full font-bold text-base bg-[#D64550] text-white hover:bg-[#B93743] transition-all duration-300 shadow-lg shadow-[#D64550]/30 hover:-translate-y-0.5"
            >
              <Send size={18} />
              <span>{isSubmitting ? 'Submitting Request...' : t.booking.confirmBtn}</span>
            </button>
            
            <div className="flex items-center justify-between mt-4 text-xs font-bold" style={{ color: '#0F3D3E' }}>
              <span>{t.booking.guarantee}</span>
              <button
                type="button"
                onClick={() => setShowDoctorModal(true)}
                className="inline-flex items-center gap-1 text-[#175655] hover:text-[#D64550] underline font-mono"
              >
                <Lock size={12} /> Doctor Log ({getStoredBookings().length})
              </button>
            </div>
          </form>
        ) : (
          /* Confirmation State */
          <div className="rounded-3xl p-8 sm:p-12 shadow-xl bg-white text-center border-2 border-[#CFE8E0]">
            <div className="w-16 h-16 rounded-full mx-auto mb-5 flex items-center justify-center bg-[#E7F3EF]">
              <CheckCircle2 size={36} className="text-[#0F3D3E]" />
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold mb-3 font-display" style={{ color: '#0F3D3E' }}>
              {t.booking.receivedTitle}, {patientName.split(' ')[0]}!
            </h3>

            <div className="max-w-md mx-auto bg-[#F7F8F6] rounded-2xl p-5 mb-7 text-left border-2 border-[#CFE8E0]">
              <p className="text-xs font-mono uppercase font-bold mb-2" style={{ color: '#0F3D3E' }}>
                Appointment Summary:
              </p>
              <p className="text-sm font-bold mb-1" style={{ color: '#0F3D3E' }}>
                🩺 <strong>Service:</strong> {selectedService}
              </p>
              <p className="text-sm font-bold mb-1" style={{ color: '#0F3D3E' }}>
                📅 <strong>Date:</strong> {days[selectedDay]?.full}
              </p>
              <p className="text-sm font-bold mb-1" style={{ color: '#0F3D3E' }}>
                ⏰ <strong>Time:</strong> {selectedSlot}
              </p>
              <p className="text-sm font-bold" style={{ color: '#0F3D3E' }}>
                📞 <strong>Patient:</strong> {patientName} ({patientPhone})
              </p>
            </div>

            <p className="text-sm font-bold leading-relaxed mb-7 max-w-sm mx-auto" style={{ color: '#0F3D3E' }}>
              {t.booking.receivedDesc}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-bold text-sm bg-[#25D366] text-white hover:bg-[#20bd5a] transition-all shadow-md"
              >
                <MessageCircle size={18} />
                <span>{t.booking.whatsappBtn}</span>
              </a>

              <button
                onClick={resetBooking}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-bold text-sm border-2 border-[#0F3D3E] bg-white hover:bg-[#F7F8F6]"
                style={{ color: '#0F3D3E' }}
              >
                <RefreshCw size={16} />
                <span>{t.booking.resetBtn}</span>
              </button>
            </div>
          </div>
        )}

        {/* Doctor Admin View Modal */}
        {showDoctorModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
            <div className="bg-white rounded-3xl w-full max-w-2xl max-h-[85vh] flex flex-col p-6 shadow-2xl border-2 border-[#0F3D3E]">
              <div className="flex items-center justify-between pb-4 border-b border-[#EEF2EE] mb-4">
                <div className="flex items-center gap-2">
                  <FileText className="text-[#0F3D3E]" size={22} />
                  <h3 className="font-bold text-lg font-display" style={{ color: '#0F3D3E' }}>
                    Smilecraft Doctor Log
                  </h3>
                </div>
                <button
                  onClick={() => setShowDoctorModal(false)}
                  className="px-3 py-1 text-xs font-bold font-mono rounded-full bg-[#EEF2EE] text-[#0F3D3E]"
                >
                  Close
                </button>
              </div>

              <div className="overflow-y-auto flex-1 space-y-3 pr-1">
                {getStoredBookings().length === 0 ? (
                  <p className="text-center py-8 text-sm font-semibold text-[#5C6B67]">
                    No bookings logged yet. Submit a test booking above to see it here!
                  </p>
                ) : (
                  getStoredBookings().map((b, idx) => (
                    <div key={idx} className="p-4 rounded-xl border border-[#CFE8E0] bg-[#F7F8F6]">
                      <div className="flex justify-between items-start mb-1.5">
                        <p className="font-bold text-sm" style={{ color: '#0F3D3E' }}>
                          {b.patientName} ({b.patientPhone})
                        </p>
                        <span className="text-[11px] font-mono font-bold text-[#D64550] bg-[#FBE6E4] px-2 py-0.5 rounded-md">
                          {b.appointmentTime}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-[#175655]">
                        🩺 {b.selectedService} · 📅 {b.appointmentDate}
                      </p>
                      {b.notes && b.notes !== 'N/A' && (
                        <p className="text-xs italic text-[#5C6B67] mt-1">
                          Note: "{b.notes}"
                        </p>
                      )}
                      <p className="text-[10px] font-mono text-[#5C6B67] mt-2 pt-1 border-t border-[#EEF2EE]">
                        Logged: {b.bookingTimestamp || b.createdAt}
                      </p>
                    </div>
                  ))
                )}
              </div>

              <div className="pt-4 border-t border-[#EEF2EE] mt-2 flex justify-between items-center text-xs">
                <span className="text-[#5C6B67]">
                  Google Sheets Status: {GOOGLE_SHEETS_SCRIPT_URL ? 'Connected ✅' : 'Pending Webhook URL ⚙️'}
                </span>
                <button
                  onClick={() => setShowDoctorModal(false)}
                  className="px-4 py-2 rounded-full font-bold bg-[#0F3D3E] text-white"
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
