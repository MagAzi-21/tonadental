/**
 * Yenigist Speciality Dental Clinic - Central Appointment Store
 * Manages appointment data persistence in localStorage, integration with booking forms,
 * real-time cross-tab syncing with admin dashboard.
 */

(function (window) {
    const STORAGE_KEY = 'yenigist_dental_appointments';
    const PIN_KEY = 'yenigist_admin_pin';
    const DEFAULT_PIN = '1234';

    const INITIAL_APPOINTMENTS = [
        {
            id: 'APT-1001',
            name: 'Dinknesh Assefa',
            phone: '0911234567',
            email: 'dinknesh.a@gmail.com',
            service: 'Teeth Cleaning (Scaling)',
            date: new Date().toISOString().split('T')[0], // Today
            time: '09:30 AM',
            notes: 'Sensitive teeth, requested gentle scaling with Doctor Elshadey.',
            staffNotes: 'Confirmed by receptionist over phone.',
            status: 'Confirmed',
            createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
            source: 'Website Booking Wizard'
        },
        {
            id: 'APT-1002',
            name: 'Mohammed Gumma',
            phone: '0922345678',
            email: 'm.gumma@outlook.com',
            service: 'Dental Crowns & Bridges',
            date: new Date().toISOString().split('T')[0], // Today
            time: '11:00 AM',
            notes: 'Visiting from abroad, consultation for zirconia crown replacement.',
            staffNotes: 'Doctor Elshadey Tamiru assigned.',
            status: 'Confirmed',
            createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
            source: 'Website Booking Wizard'
        },
        {
            id: 'APT-1003',
            name: 'Asmamaw Mengistie',
            phone: '0933456789',
            email: 'asmamaw.m@yahoo.com',
            service: 'Dental Implants',
            date: new Date(Date.now() + 86400000).toISOString().split('T')[0], // Tomorrow
            time: '02:00 PM',
            notes: 'Follow-up implant checkup and routine cleaning.',
            staffNotes: '',
            status: 'Pending',
            createdAt: new Date(Date.now() - 3600000 * 8).toISOString(),
            source: 'Quick Booking Bar'
        },
        {
            id: 'APT-1004',
            name: 'Ruth Zewdu',
            phone: '0944567890',
            email: 'ruth.zewdu@gmail.com',
            service: 'Wisdom Tooth Extraction',
            date: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0],
            time: '10:00 AM',
            notes: 'Lower right wisdom tooth pain for 3 days.',
            staffNotes: '',
            status: 'Pending',
            createdAt: new Date(Date.now() - 3600000 * 12).toISOString(),
            source: 'Website Booking Wizard'
        },
        {
            id: 'APT-1005',
            name: 'Daniel Haile',
            phone: '0955678901',
            email: 'daniel.h@gmail.com',
            service: 'General Dental Checkup',
            date: new Date(Date.now() - 86400000).toISOString().split('T')[0],
            time: '03:30 PM',
            notes: 'Six-month routine checkup.',
            staffNotes: 'Completed successfully, advised follow-up in 6 months.',
            status: 'Completed',
            createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
            source: 'Quick Booking Bar'
        }
    ];

    const YenigistStore = {
        getAppointments: function () {
            try {
                const stored = localStorage.getItem(STORAGE_KEY);
                if (!stored) {
                    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_APPOINTMENTS));
                    return [...INITIAL_APPOINTMENTS];
                }
                const parsed = JSON.parse(stored);
                return Array.isArray(parsed) ? parsed : [...INITIAL_APPOINTMENTS];
            } catch (e) {
                console.error("Storage error:", e);
                return [...INITIAL_APPOINTMENTS];
            }
        },

        saveAppointments: function (appointments) {
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments));
                window.dispatchEvent(new CustomEvent('yenigist_appointment_updated', { detail: appointments }));
            } catch (e) {
                console.error("Failed to save appointments:", e);
            }
        },

        addAppointment: function (data) {
            const list = this.getAppointments();
            const id = 'APT-' + Math.floor(1000 + Math.random() * 9000);
            const newAppt = {
                id: id,
                name: (data.name && data.name.trim()) ? data.name.trim() : 'Patient',
                phone: (data.phone && data.phone.trim()) ? data.phone.trim() : '0938218888',
                email: data.email || '',
                service: data.service || 'General Dental Checkup',
                date: data.date || new Date().toISOString().split('T')[0],
                time: data.time || '10:00 AM',
                notes: data.notes || '',
                staffNotes: data.staffNotes || '',
                status: data.status || 'Pending',
                createdAt: new Date().toISOString(),
                source: data.source || 'Website'
            };
            list.unshift(newAppt);
            this.saveAppointments(list);
            console.log("YenigistStore: Appointment created successfully!", newAppt);
            return newAppt;
        },

        updateAppointment: function (id, updates) {
            const list = this.getAppointments();
            const index = list.findIndex(a => a.id === id);
            if (index !== -1) {
                list[index] = { ...list[index], ...updates };
                this.saveAppointments(list);
                return list[index];
            }
            return null;
        },

        deleteAppointment: function (id) {
            let list = this.getAppointments();
            list = list.filter(a => a.id !== id);
            this.saveAppointments(list);
            return list;
        },

        getPin: function () {
            return localStorage.getItem(PIN_KEY) || DEFAULT_PIN;
        },

        setPin: function (newPin) {
            localStorage.setItem(PIN_KEY, newPin);
        }
    };

    window.YenigistStore = YenigistStore;
})(window);
