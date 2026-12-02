import { ENV } from '../config/env';

const commonData = {
    adminURL: `${ENV.BASE_URL}/wp-admin/`
}

export const authenticateData = {
    AUTH_001: {
        registerLink: `${ENV.BASE_URL}/wp-login.php?action=register`,
        lostPasswordLink: `${ENV.BASE_URL}/wp-login.php?action=lostpassword`,
        goToEcommerceDevLink: `${ENV.BASE_URL}`
    },
    AUTH_002: {
        ...commonData
    },
    AUTH_003: {
        ...commonData,
        nonExistentUser: {
            username: 'nonExistentUsername',
            password: 'landrover90'
        },
        lostPasswordLink: `${ENV.BASE_URL}/wp-login.php?action=lostpassword`
    }
}