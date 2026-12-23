export const MIN_PASSWORD_LENGTH = 8;
export const MAX_PASSWORD_LENGTH = 32;

export function getPasswordError(password, confirmPassword) {
    const pass = password ?? "";
    if(pass !== (confirmPassword ?? "")) {
        return "create_passwords_match";
    }

    if(pass.length < MIN_PASSWORD_LENGTH) {
        return "create_password_short";
    }

    if(!/[A-Z]/.test(pass) || !/[0-9]/.test(pass) || !/[^a-zA-Z0-9]/.test(pass)) {
        return "create_password_weak";
    }

    return null;
}
