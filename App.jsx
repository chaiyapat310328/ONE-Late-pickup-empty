const { useState } = window.React;
const { Ship, User, Building2, Mail, Anchor, Map, Calendar, Loader2, ClipboardList } = window.lucide;
// import { Input } from './components/Input.jsx';
// import { ResultCard } from './components/ResultCard.jsx';
// import { checkCutoffTime } from './services/api.js';
// import { BookingRequest, FormErrors, ApiResponse, SubmissionStatus } from './types';

// Initial state helpers
const initialFormState = {
  booking_number: '',
  contact_name: '',
  company_name: '',
  email: '',
  vessel_name: '',
  voyage: '',
  request_datetime: ''
};

const App = () => {
  const Input = window.Input;
  const ResultCard = window.ResultCard;

  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('IDLE');
  const [apiResult, setApiResult] = useState(null);

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  // Validation Logic
  const validate = () => {
    const newErrors = {};
    let isValid = true;

    // 1. Booking Number: 12 chars (6 letters + 6 digits)
    // Regex: ^[A-Za-z]{6}[0-9]{6}$
    const bookingRegex = /^[A-Za-z0-9]{12}$/;
    if (!formData.booking_number) {
      newErrors.booking_number = 'กรุณากรอก Booking Number';
      isValid = false;
    } else if (!bookingRegex.test(formData.booking_number)) {
      newErrors.booking_number = 'รูปแบบไม่ถูกต้อง (ต้องเป็นตัวอักษรหรือตัวเลข 12 หลัก)';
      isValid = false;
    }

    if (!formData.contact_name.trim()) {
      newErrors.contact_name = 'กรุณากรอกชื่อผู้ติดต่อ';
      isValid = false;
    }

    if (!formData.company_name.trim()) {
      newErrors.company_name = 'กรุณากรอกชื่อบริษัท';
      isValid = false;
    }

    if (!formData.email.trim()) {
      newErrors.email = 'กรุณากรอกอีเมล';
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'รูปแบบอีเมลไม่ถูกต้อง';
      isValid = false;
    }

    if (!formData.vessel_name.trim()) {
      newErrors.vessel_name = 'กรุณากรอกชื่อเรือ';
      isValid = false;
    }

    if (!formData.voyage.trim()) {
      newErrors.voyage = 'กรุณากรอกเที่ยวเรือ';
      isValid = false;
    }

    if (!formData.request_datetime) {
      newErrors.request_datetime = 'กรุณาระบุวัน-เวลา';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  // Form Submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    setStatus('LOADING');

    // Format date for API: HTML datetime-local is 'YYYY-MM-DDTHH:MM', API wants 'YYYY-MM-DD HH:MM'
    const formattedData = {
      ...formData,
      request_datetime: formData.request_datetime.replace('T', ' ')
    };

    try {
      const response = await window.checkCutoffTime(formattedData);
      setApiResult(response);
      setStatus('SUCCESS');
    } catch (error) {
      setApiResult({ result: 'ERROR', message: 'Unknown Error' });
      setStatus('ERROR');
    }
  };

  // Reset Flow
  const handleReset = () => {
    setFormData(initialFormState);
    setApiResult(null);
    setStatus('IDLE');
    setErrors({});
  };

  // Render View
  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8 font-sans text-slate-800">

      {/* Header / Persona Intro */}
      <div className="max-w-3xl mx-auto mb-8 text-center">
        <div className="inline-flex items-center justify-center p-3 bg-blue-600 rounded-2xl shadow-lg mb-4">
          <Ship className="text-white h-8 w-8" />
        </div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">บริการตรวจสอบ Cut-off Time ลากตู้เปล่า</h1>
        <p className="text-slate-600 text-lg">
          สวัสดีครับ! ผมคือผู้ช่วยตรวจสอบข้อมูลเรือและเวลาลากตู้เปล่า <br className="hidden sm:inline" />
          กรุณากรอกข้อมูลด้านล่างเพื่อให้ผมตรวจสอบสถานะให้นะครับ
        </p>
      </div>

      {/* Main Content Area */}
      <div className="max-w-3xl mx-auto">

        {/* Loading State */}
        {status === 'LOADING' && (
          <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl shadow-sm border border-slate-100">
            <Loader2 className="h-12 w-12 text-blue-600 animate-spin mb-4" />
            <p className="text-lg font-medium text-slate-700">กำลังตรวจสอบข้อมูลกับระบบ...</p>
            <p className="text-sm text-slate-500">กรุณารอสักครู่นะครับ</p>
          </div>
        )}

        {/* Result State */}
        {status === 'SUCCESS' && apiResult && (
          <ResultCard
            requestData={{
              ...formData,
              request_datetime: formData.request_datetime.replace('T', ' ')
            }}
            apiResponse={apiResult}
            onReset={handleReset}
          />
        )}

        {/* Form State (Idle or Error) */}
        {(status === 'IDLE' || status === 'ERROR') && (
          <form onSubmit={handleSubmit} className="bg-white shadow-xl rounded-2xl overflow-hidden border border-slate-100">
            {/* Form Header */}
            <div className="bg-slate-800 px-6 py-4">
              <h2 className="text-white font-semibold flex items-center">
                <span className="w-2 h-6 bg-blue-500 rounded-full mr-3"></span>
                แบบฟอร์มขอตรวจสอบข้อมูล
              </h2>
            </div>

            <div className="p-6 space-y-6">

              {/* Section 1: Contact Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  label="Booking Number"
                  name="booking_number"
                  placeholder="เช่น ABCDEF123456"
                  value={formData.booking_number}
                  onChange={handleChange}
                  error={errors.booking_number}
                  icon={ClipboardList}
                  maxLength={12}
                />
                <Input
                  label="ชื่อผู้ติดต่อ"
                  name="contact_name"
                  placeholder="ชื่อ-นามสกุล ของท่าน"
                  value={formData.contact_name}
                  onChange={handleChange}
                  error={errors.contact_name}
                  icon={User}
                />
                <Input
                  label="ชื่อบริษัท"
                  name="company_name"
                  placeholder="ชื่อบริษัทของท่าน"
                  value={formData.company_name}
                  onChange={handleChange}
                  error={errors.company_name}
                  icon={Building2}
                />
                <Input
                  label="อีเมล"
                  name="email"
                  type="email"
                  placeholder="yourname@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  error={errors.email}
                  icon={Mail}
                />
              </div>

              <div className="border-t border-slate-100 my-4"></div>

              {/* Section 2: Vessel Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  label="ชื่อเรือ (Vessel Name)"
                  name="vessel_name"
                  placeholder="ระบุชื่อเรือ"
                  value={formData.vessel_name}
                  onChange={handleChange}
                  error={errors.vessel_name}
                  icon={Anchor}
                />
                <Input
                  label="เที่ยวเรือ (Voyage)"
                  name="voyage"
                  placeholder="ระบุเที่ยวเรือ"
                  value={formData.voyage}
                  onChange={handleChange}
                  error={errors.voyage}
                  icon={Map}
                />
              </div>

              {/* Section 3: Time */}
              <div className="grid grid-cols-1">
                <Input
                  label="วัน-เวลา ที่ต้องการลากตู้เปล่า"
                  name="request_datetime"
                  type="datetime-local"
                  value={formData.request_datetime}
                  onChange={handleChange}
                  error={errors.request_datetime}
                  icon={Calendar}
                  min={new Date().toISOString().slice(0, 16)} // Optional: prevent past dates
                />
                <p className="text-xs text-slate-400 mt-2 ml-1">
                  * กรุณาระบุเวลาที่ท่านต้องการลากตู้เปล่า
                </p>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex justify-end">
              <button
                type="submit"
                className="w-full sm:w-auto inline-flex justify-center items-center py-3 px-8 border border-transparent shadow-md text-base font-medium rounded-xl text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98]"
              >
                ตรวจสอบข้อมูล
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Footer Credit */}
      <footer className="mt-12 text-center text-slate-400 text-sm">
        <p>© {new Date().getFullYear()} Shipping Logistics Assistant. All rights reserved.</p>
      </footer>
    </div>
  );
}

window.App = App;