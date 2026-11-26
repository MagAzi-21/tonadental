/**
 * Dr. Selamawit Specialized Dental Clinic - Central Appointment Store
 * Manages appointment data persistence in localStorage, integration with booking forms,
 * real-time cross-tab syncing with admin dashboard.
 */

(function (window) {
    const STORAGE_KEY = 'selamawit_dental_appointments';
    const PIN_KEY = 'selamawit_admin_pin';
    const DEFAULT_PIN = '1234';

    const INITIAL_APPOINTMENTS = [
        {
            id: 'APT-1001',
            name: 'Sample Patient 1',
            phone: '0911000001',
            email: 'patient1@example.com',
            service: 'Teeth Whitening',
            date: new Date().toISOString().split('T')[0], // Today
            time: '09:30 AM',
            notes: 'Sample booking: teeth whitening consultation with Dr. Selamawit.',
            staffNotes: 'Example placeholder — replace with live patient bookings.',
            status: 'Confirmed',
            createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
            source: 'Website Booking Wizard'
        },
        {
            id: 'APT-1002',
            name: 'Sample Patient 2',
            phone: '0911000002',
            email: 'patient2@example.com',
            service: 'Fixed Prosthetics (Crowns & Bridges)',
            date: new Date().toISOString().split('T')[0], // Today
            time: '11:00 AM',
            notes: 'Sample booking: crown consultation.',
            staffNotes: 'Dr. Selamawit assigned.',
            status: 'Confirmed',
            createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
            source: 'Website Booking Wizard'
        },
        {
            id: 'APT-1003',
            name: 'Sample Patient 3',
            phone: '0911000003',
            email: 'patient3@example.com',
            service: 'Dental Implants',
            date: new Date(Date.now() + 86400000).toISOString().split('T')[0], // Tomorrow
            time: '02:00 PM',
            notes: 'Sample booking: dental implant evaluation.',
            staffNotes: '',
            status: 'Pending',
            createdAt: new Date(Date.now() - 3600000 * 8).toISOString(),
            source: 'Quick Booking Bar'
        },
        {
            id: 'APT-1004',
            name: 'Sample Patient 4',
            phone: '0911000004',
            email: 'patient4@example.com',
            service: 'Orthodontics / Braces',
            date: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0],
            time: '10:00 AM',
            notes: 'Sample booking: braces consultation.',
            staffNotes: '',
            status: 'Pending',
            createdAt: new Date(Date.now() - 3600000 * 12).toISOString(),
            source: 'Website Booking Wizard'
        },
        {
            id: 'APT-1005',
            name: 'Sample Patient 5',
            phone: '0911000005',
            email: 'patient5@example.com',
            service: 'Digital Dental X-ray',
            date: new Date(Date.now() - 86400000).toISOString().split('T')[0],
            time: '03:30 PM',
            notes: 'Sample booking: routine checkup and digital X-ray.',
            staffNotes: 'Completed successfully.',
            status: 'Completed',
            createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
            source: 'Quick Booking Bar'
        }
    ];

    const ClinicStore = {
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
                phone: (data.phone && data.phone.trim()) ? data.phone.trim() : '0988757575',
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
            console.log("ClinicStore: Appointment created successfully!", newAppt);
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

    window.ClinicStore = ClinicStore;
    window.YenigistStore = ClinicStore;
})(window);
