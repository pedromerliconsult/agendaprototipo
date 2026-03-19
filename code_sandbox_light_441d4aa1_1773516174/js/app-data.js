(() => {
    const STORAGE_KEY = 'agendahealth_demo_db_v2';
    const originalFetch = window.fetch.bind(window);

    const today = new Date();
    const isoDate = (offsetDays = 0) => {
        const date = new Date(today);
        date.setDate(date.getDate() + offsetDays);
        return date.toISOString().slice(0, 10);
    };

    const isoDateTime = (offsetDays, time) => `${isoDate(offsetDays)}T${time}:00`;

    const seedDatabase = () => ({
        clinics: [
            {
                id: 'clinic_001',
                name: 'Clinica Modelo',
                slug: 'clinica-modelo',
                plan_id: 'plan_professional',
                status: 'active',
                specialty: 'Fisioterapia e bem-estar',
                city: 'Sao Paulo',
                created_at: '2025-12-10T09:00:00',
                phone: '(11) 4000-1234',
                email: 'contato@clinicamodelo.com.br',
                whatsapp_phone: '551140001234',
                address: 'Av. Paulista, 1200 - Bela Vista, Sao Paulo'
            },
            {
                id: 'clinic_002',
                name: 'Studio Coluna Viva',
                slug: 'coluna-viva',
                plan_id: 'plan_basic',
                status: 'active',
                specialty: 'Quiropraxia',
                city: 'Campinas',
                created_at: '2026-01-15T11:20:00',
                phone: '(19) 3333-1234',
                email: 'contato@colunaviva.com.br',
                whatsapp_phone: '551933331234',
                address: 'Rua das Flores, 45 - Cambui, Campinas'
            },
            {
                id: 'clinic_003',
                name: 'Espaco Equilibrio',
                slug: 'espaco-equilibrio',
                plan_id: 'plan_business',
                status: 'inactive',
                specialty: 'Massoterapia',
                city: 'Santos',
                created_at: '2026-02-02T08:30:00',
                phone: '(13) 3222-9876',
                email: 'oi@equilibrio.com.br',
                whatsapp_phone: '551332229876',
                address: 'Av. Ana Costa, 300 - Gonzaga, Santos'
            }
        ],
        users: [
            {
                id: 'user_superadmin',
                email: 'superadmin@agendahealth.com',
                password_hash: 'super123',
                name: 'Super Admin',
                role: 'super_admin',
                clinic_id: null,
                created_at: '2025-11-01T10:00:00'
            },
            {
                id: 'user_admin_001',
                email: 'admin@clinicamodelo.com.br',
                password_hash: 'admin123',
                name: 'Dr. Joao Silva',
                role: 'clinic_admin',
                clinic_id: 'clinic_001',
                created_at: '2025-12-10T09:30:00'
            }
        ],
        patients: [
            {
                id: 'patient_001',
                clinic_id: 'clinic_001',
                name: 'Maria',
                last_name: 'Oliveira',
                phone: '11987654321',
                email: 'maria@email.com',
                birth_date: '1989-04-12',
                status: 'active',
                cpf: '123.456.789-00',
                last_appointment: isoDate(-12),
                created_at: '2026-01-10T14:00:00'
            },
            {
                id: 'patient_002',
                clinic_id: 'clinic_001',
                name: 'Carlos',
                last_name: 'Souza',
                phone: '11991234567',
                email: 'carlos@email.com',
                birth_date: '1978-09-07',
                status: 'active',
                cpf: '987.654.321-00',
                last_appointment: isoDate(-45),
                created_at: '2026-01-20T15:00:00'
            },
            {
                id: 'patient_003',
                clinic_id: 'clinic_001',
                name: 'Ana',
                last_name: 'Costa',
                phone: '11999887766',
                email: 'ana@email.com',
                birth_date: '1995-06-18',
                status: 'inactive',
                cpf: '456.789.123-10',
                last_appointment: isoDate(-62),
                created_at: '2026-02-05T09:20:00'
            }
        ],
        services: [
            {
                id: 'service_001',
                clinic_id: 'clinic_001',
                name: 'Sessao de Fisioterapia',
                description: 'Atendimento individual com foco em reabilitacao.',
                category: 'fisioterapia',
                duration_minutes: 50,
                gap_minutes: 10,
                price: 150,
                status: 'active',
                created_at: '2025-12-10T09:00:00'
            },
            {
                id: 'service_002',
                clinic_id: 'clinic_001',
                name: 'Quiropraxia',
                description: 'Ajustes posturais e alivio de dores.',
                category: 'quiropraxia',
                duration_minutes: 45,
                gap_minutes: 15,
                price: 180,
                status: 'active',
                created_at: '2025-12-10T09:00:00'
            },
            {
                id: 'service_003',
                clinic_id: 'clinic_001',
                name: 'Massagem Relaxante',
                description: 'Sessao para relaxamento muscular.',
                category: 'massoterapia',
                duration_minutes: 60,
                gap_minutes: 15,
                price: 120,
                status: 'active',
                created_at: '2026-01-04T09:00:00'
            }
        ],
        appointments: [
            {
                id: 'appointment_001',
                clinic_id: 'clinic_001',
                patient_id: 'patient_001',
                service_id: 'service_001',
                scheduled_start: isoDateTime(0, '09:00'),
                scheduled_end: isoDateTime(0, '09:50'),
                status: 'confirmed',
                notes: 'Paciente em retorno',
                created_at: '2026-03-01T10:00:00'
            },
            {
                id: 'appointment_002',
                clinic_id: 'clinic_001',
                patient_id: 'patient_002',
                service_id: 'service_002',
                scheduled_start: isoDateTime(0, '10:00'),
                scheduled_end: isoDateTime(0, '10:45'),
                status: 'pending_confirmation',
                notes: '',
                created_at: '2026-03-03T11:00:00'
            },
            {
                id: 'appointment_003',
                clinic_id: 'clinic_001',
                patient_id: 'patient_003',
                service_id: 'service_003',
                scheduled_start: isoDateTime(1, '15:00'),
                scheduled_end: isoDateTime(1, '16:00'),
                status: 'confirmed',
                notes: '',
                created_at: '2026-03-05T16:00:00'
            },
            {
                id: 'appointment_004',
                clinic_id: 'clinic_001',
                patient_id: 'patient_002',
                service_id: 'service_001',
                scheduled_start: isoDateTime(-1, '16:00'),
                scheduled_end: isoDateTime(-1, '16:50'),
                status: 'no_show',
                notes: '',
                created_at: '2026-03-06T08:00:00'
            }
        ],
        packages: [
            {
                id: 'package_001',
                clinic_id: 'clinic_001',
                name: 'Pacote Reabilitacao 10',
                sessions: 10,
                price: 1200,
                validity_days: 90,
                discount_percent: 20,
                status: 'active',
                created_at: '2026-01-15T10:00:00'
            },
            {
                id: 'package_002',
                clinic_id: 'clinic_001',
                name: 'Pacote Postura 6',
                sessions: 6,
                price: 840,
                validity_days: 60,
                discount_percent: 10,
                status: 'active',
                created_at: '2026-02-02T10:00:00'
            }
        ],
        patient_packages: [
            {
                id: 'pp_001',
                clinic_id: 'clinic_001',
                patient_id: 'patient_001',
                package_id: 'package_001',
                sessions_total: 10,
                sessions_used: 4,
                remaining_sessions: 6,
                expires_at: isoDate(5),
                status: 'active',
                created_at: '2026-01-16T10:00:00'
            },
            {
                id: 'pp_002',
                clinic_id: 'clinic_001',
                patient_id: 'patient_002',
                package_id: 'package_002',
                sessions_total: 6,
                sessions_used: 5,
                remaining_sessions: 1,
                expires_at: isoDate(3),
                status: 'active',
                created_at: '2026-02-03T10:00:00'
            }
        ],
        financial_transactions: [
            {
                id: 'ft_001',
                clinic_id: 'clinic_001',
                type: 'income',
                category: 'appointment',
                amount: 150,
                date: isoDate(-2),
                description: 'Sessao Maria Oliveira',
                notes: ''
            },
            {
                id: 'ft_002',
                clinic_id: 'clinic_001',
                type: 'income',
                category: 'package',
                amount: 1200,
                date: isoDate(-12),
                description: 'Pacote Reabilitacao 10',
                notes: ''
            },
            {
                id: 'ft_003',
                clinic_id: 'clinic_001',
                type: 'expense',
                category: 'rent',
                amount: 2500,
                date: isoDate(-8),
                description: 'Aluguel da clinica',
                notes: ''
            }
        ],
        message_templates: [
            {
                id: 'template_001',
                clinic_id: 'clinic_001',
                name: 'Confirmacao',
                type: 'confirmation',
                message: 'Olá {patient_name}, sua sessão na {clinic_name} foi confirmada para {date} às {time}.',
                status: 'active',
                created_at: '2026-01-10T09:00:00'
            },
            {
                id: 'template_002',
                clinic_id: 'clinic_001',
                name: 'Lembrete',
                type: 'reminder',
                message: 'Olá {patient_name}, estamos passando para lembrar da sua sessão na {clinic_name}.',
                status: 'active',
                created_at: '2026-01-15T09:00:00'
            }
        ],
        message_logs: [
            {
                id: 'message_001',
                clinic_id: 'clinic_001',
                patient_id: 'patient_001',
                template_id: 'template_001',
                template_type: 'confirmation',
                type: 'whatsapp',
                message: 'Sua sessao foi confirmada para hoje as 09:00.',
                status: 'sent',
                created_at: '2026-03-13T08:00:00'
            }
        ],
        support_tickets: [
            {
                id: 'ticket_001',
                clinic_id: 'clinic_001',
                subject: 'Dificuldade para exportar relatorio',
                category: 'relatorios',
                priority: 'high',
                status: 'open',
                created_at: '2026-03-10T10:20:00'
            }
        ],
        support_messages: [
            {
                id: 'support_message_001',
                clinic_id: 'clinic_001',
                ticket_id: 'ticket_001',
                sender_name: 'Equipe AgendaHealth',
                message: 'Estamos analisando sua solicitacao.',
                created_at: '2026-03-10T11:00:00'
            }
        ]
    });

    const clone = (value) => JSON.parse(JSON.stringify(value));

    const loadDb = () => {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (!saved) {
            const seeded = seedDatabase();
            localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
            return seeded;
        }
        return JSON.parse(saved);
    };

    const saveDb = (db) => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
    };

    const generateId = (table) => `${table}_${Math.random().toString(36).slice(2, 10)}`;

    const normalizePath = (input) => {
        const raw = typeof input === 'string' ? input : input.url;
        const url = new URL(raw, window.location.href);
        return { url, raw };
    };

    const matchValue = (recordValue, filterValue) => {
        const record = String(recordValue ?? '');
        const filter = String(filterValue ?? '');

        if (!filter) return true;
        if (record === filter) return true;

        // Allows date-only filters such as 2026-03-14 to match ISO datetimes.
        if (record.includes('T') && /^\d{4}-\d{2}-\d{2}$/.test(filter)) {
            return record.startsWith(filter);
        }

        return false;
    };

    const sortRows = (rows, sortKey) => {
        if (!sortKey) return rows;
        const desc = sortKey.startsWith('-');
        const field = desc ? sortKey.slice(1) : sortKey;
        return rows.sort((a, b) => {
            const aValue = a[field] ?? '';
            const bValue = b[field] ?? '';
            if (aValue === bValue) return 0;
            return (aValue > bValue ? 1 : -1) * (desc ? -1 : 1);
        });
    };

    const enrichRows = (table, rows, db) => {
        if (table === 'appointments') {
            return rows.map((row) => {
                const patient = db.patients.find((item) => item.id === row.patient_id);
                const service = db.services.find((item) => item.id === row.service_id);
                return {
                    ...row,
                    patient_name: row.patient_name || [patient?.name, patient?.last_name].filter(Boolean).join(' '),
                    service_name: row.service_name || service?.name || 'Servico'
                };
            });
        }

        if (table === 'patients') {
            return rows.map((row) => {
                const patientPackages = db.patient_packages.filter((item) => item.patient_id === row.id && item.status === 'active');
                return {
                    ...row,
                    active_packages: patientPackages.length,
                    total_sessions: patientPackages.reduce((sum, item) => sum + Number(item.remaining_sessions || 0), 0)
                };
            });
        }

        if (table === 'patient_packages') {
            return rows.map((row) => {
                const patient = db.patients.find((item) => item.id === row.patient_id);
                const pack = db.packages.find((item) => item.id === row.package_id);
                return {
                    ...row,
                    patient_name: patient ? `${patient.name} ${patient.last_name || ''}`.trim() : 'Paciente',
                    package_name: pack?.name || 'Pacote'
                };
            });
        }

        if (table === 'message_templates') {
            return rows.map((row) => ({
                ...row,
                type: row.type || row.category || 'custom',
                message: row.message || row.content || '',
                status: row.status || 'active'
            }));
        }

        if (table === 'message_logs') {
            return rows.map((row) => ({
                ...row,
                type: row.type || row.channel || 'whatsapp',
                message: row.message || row.content || '',
                template_type: row.template_type || row.category || 'Personalizada'
            }));
        }

        return rows;
    };

    const makeJsonResponse = (payload, status = 200) => Promise.resolve(
        new Response(JSON.stringify(payload), {
            status,
            headers: {
                'Content-Type': 'application/json'
            }
        })
    );

    const queryTable = (table, searchParams, db) => {
        let rows = clone(db[table] || []);

        for (const [key, value] of searchParams.entries()) {
            if (['limit', 'sort'].includes(key)) {
                continue;
            }
            rows = rows.filter((row) => matchValue(row[key], value));
        }

        rows = enrichRows(table, rows, db);
        rows = sortRows(rows, searchParams.get('sort'));

        const limit = Number(searchParams.get('limit'));
        if (!Number.isNaN(limit) && limit > 0) {
            rows = rows.slice(0, limit);
        }

        return rows;
    };

    const upsertTimestamps = (row, previous = null) => ({
        ...previous,
        ...row,
        updated_at: new Date().toISOString(),
        created_at: previous?.created_at || row.created_at || new Date().toISOString()
    });

    const prepareAppointment = (body, db) => {
        const service = db.services.find((item) => item.id === body.service_id);
        const patient = db.patients.find((item) => item.id === body.patient_id);
        const scheduledStart = body.scheduled_start;
        const end = service?.duration_minutes
            ? new Date(new Date(scheduledStart).getTime() + service.duration_minutes * 60000).toISOString().slice(0, 19)
            : body.scheduled_end;

        return {
            ...body,
            scheduled_end: end,
            patient_name: body.patient_name || (patient ? `${patient.name} ${patient.last_name || ''}`.trim() : undefined),
            service_name: body.service_name || service?.name
        };
    };

    const api = {
        reset() {
            const db = seedDatabase();
            saveDb(db);
            return clone(db);
        },
        getDb() {
            return clone(loadDb());
        },
        getTable(table) {
            const db = loadDb();
            return enrichRows(table, clone(db[table] || []), db);
        }
    };

    window.AgendaHealthData = api;

    window.fetch = async (input, init = {}) => {
        const { url, raw } = normalizePath(input);
        const path = url.pathname.replace(/\\/g, '/');
        const isTablesRequest = /^\/?tables\//.test(path) || /^tables\//.test(raw);

        if (!isTablesRequest) {
            return originalFetch(input, init);
        }

        const db = loadDb();
        const method = (init.method || 'GET').toUpperCase();
        const cleanPath = path.replace(/^\/+/, '');
        const [, table, recordId] = cleanPath.split('/');

        if (!db[table]) {
            return makeJsonResponse({ message: `Tabela ${table} nao encontrada.` }, 404);
        }

        if (method === 'GET') {
            if (recordId) {
                const row = enrichRows(table, db[table].filter((item) => item.id === recordId), db)[0];
                return row
                    ? makeJsonResponse(row)
                    : makeJsonResponse({ message: 'Registro nao encontrado.' }, 404);
            }

            const rows = queryTable(table, url.searchParams, db);
            return makeJsonResponse({ data: rows, total: rows.length });
        }

        let body = {};
        if (init.body) {
            try {
                body = JSON.parse(init.body);
            } catch (error) {
                body = {};
            }
        }

        if (method === 'POST') {
            let row = { ...body, id: generateId(table) };
            if (table === 'appointments') {
                row = prepareAppointment(row, db);
            }
            const nextRow = upsertTimestamps(row);
            db[table].unshift(nextRow);
            saveDb(db);
            return makeJsonResponse(nextRow, 201);
        }

        if (method === 'PUT' || method === 'PATCH') {
            const index = db[table].findIndex((item) => item.id === recordId);
            if (index === -1) {
                return makeJsonResponse({ message: 'Registro nao encontrado.' }, 404);
            }

            let updated = upsertTimestamps(body, db[table][index]);
            if (table === 'appointments') {
                updated = prepareAppointment(updated, db);
            }
            db[table][index] = updated;
            saveDb(db);
            return makeJsonResponse(updated);
        }

        if (method === 'DELETE') {
            db[table] = db[table].filter((item) => item.id !== recordId);
            saveDb(db);
            return makeJsonResponse({ success: true });
        }

        return makeJsonResponse({ message: 'Metodo nao suportado.' }, 405);
    };
})();
