(function () {
    function getRootIndexPath() {
        const path = window.location.pathname.replace(/\\/g, '/');
        if (path.includes('/clinic-admin/') || path.includes('/super-admin/') || path.includes('/patient-portal/')) {
            return '../index.html';
        }
        return './index.html';
    }

    class AuthSystem {
        constructor() {
            this.currentUser = null;
            this.clinicId = null;
            this.userRole = null;
            this.checkExistingSession();
        }

        async login(email, password) {
            try {
                const users = window.AgendaHealthData?.getTable('users') || [];
                const user = users.find((item) => item.email === email && item.password_hash === password);

                if (!user) {
                    return { success: false, message: 'Credenciais invalidas.' };
                }

                this.currentUser = user;
                this.clinicId = user.clinic_id;
                this.userRole = user.role;

                localStorage.setItem('currentUser', JSON.stringify(user));
                if (user.clinic_id) {
                    localStorage.setItem('clinicId', user.clinic_id);
                } else {
                    localStorage.removeItem('clinicId');
                }

                return { success: true, user };
            } catch (error) {
                console.error('Erro no login:', error);
                return { success: false, message: 'Erro ao fazer login.' };
            }
        }

        checkExistingSession() {
            const savedUser = localStorage.getItem('currentUser');
            if (!savedUser) return;

            try {
                this.currentUser = JSON.parse(savedUser);
                this.clinicId = this.currentUser.clinic_id || localStorage.getItem('clinicId');
                this.userRole = this.currentUser.role;
            } catch (error) {
                this.logout(false);
            }
        }

        logout(redirect = true) {
            this.currentUser = null;
            this.clinicId = null;
            this.userRole = null;

            localStorage.removeItem('currentUser');
            localStorage.removeItem('clinicId');
            localStorage.removeItem('patientSession');
            localStorage.removeItem('patientAccessCode');

            if (redirect) {
                window.location.href = getRootIndexPath();
            }
        }

        isAuthenticated() {
            return Boolean(this.currentUser);
        }

        hasRole(role) {
            return this.userRole === role;
        }

        hasPermission(permission) {
            const permissions = {
                super_admin: ['all'],
                clinic_admin: ['clinic_manage', 'patients', 'appointments', 'reports', 'finance', 'messages', 'settings'],
                patient: ['appointments_own']
            };

            const userPermissions = permissions[this.userRole] || [];
            return userPermissions.includes('all') || userPermissions.includes(permission);
        }

        getCurrentClinicId() {
            return this.clinicId;
        }

        getCurrentUser() {
            return this.currentUser;
        }
    }

    const authSystem = new AuthSystem();

    function requireAuth(requiredRole = null) {
        if (!authSystem.isAuthenticated()) {
            window.location.href = getRootIndexPath();
            return false;
        }

        if (requiredRole && !authSystem.hasRole(requiredRole)) {
            alert('Acesso negado para este perfil.');
            window.location.href = getRootIndexPath();
            return false;
        }

        return true;
    }

    function checkPermission(permission) {
        return authSystem.hasPermission(permission);
    }

    function getCurrentClinicId() {
        return authSystem.getCurrentClinicId();
    }

    function getCurrentUser() {
        return authSystem.getCurrentUser();
    }

    window.authSystem = authSystem;
    window.requireAuth = requireAuth;
    window.checkPermission = checkPermission;
    window.getCurrentClinicId = getCurrentClinicId;
    window.getCurrentUser = getCurrentUser;
})();
