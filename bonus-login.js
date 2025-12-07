const readline = require('readline');

class LoginError_2884 extends Error {
    constructor(message) {
        super(message);
        this.name = "LoginError_2884";
    }
}

class ValidationError_2884 extends LoginError_2884 {
    constructor(message) {
        super(message);
        this.name = "ValidationError_2884";
    }
}

class AuthError_2884 extends LoginError_2884 {
    constructor(message) {
        super(message);
        this.name = "AuthError_2884";
    }
}

class SystemError_2884 extends LoginError_2884 {
    constructor(message) {
        super(message);
        this.name = "SystemError_2884";
    }
}
const mockUserDB = {
    username: "afreeza",
    password: "password123"
};

function validateInput_2884(username, password) {
    if (!username || !password) {
        throw new ValidationError_2884("Username atau password tidak boleh kosong!");
    }
    if (username.length < 4) {
        throw new ValidationError_2884("Username terlalu pendek (min 4 karakter).");
    }
    if (password.length < 6) {
        throw new ValidationError_2884("Password terlalu pendek (min 6 karakter).");
    }
}

function authenticate_2884(username, password) {
    if (username !== mockUserDB.username) {
        throw new AuthError_2884("Username tidak terdaftar.");
    }
    if (password !== mockUserDB.password) {
        throw new AuthError_2884("Password salah.");
    }
}

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function promptLogin_2884() {
    console.log("\n--- LOGIN SYSTEM (NPM: 2884) ---");
    
    rl.question("Username: ", (username) => {
        rl.question("Password: ", (password) => {
            let shouldRetry = false;
            try {
                validateInput_2884(username, password);
                authenticate_2884(username, password);

                console.log(`\nLogin berhasil -> Selamat datang, ${username}!`);
                rl.close(); 

            } catch (error) {
                if (error instanceof ValidationError_2884) {
                    console.error(`[VALIDATION ERROR] ${error.message}`);
                } else if (error instanceof AuthError_2884) {
                    console.error(`[AUTH ERROR] ${error.message}`);
                } else if (error instanceof SystemError_2884) {
                    console.error(`[SYSTEM ERROR] ${error.message}`);
                } else {
                    console.error(`[UNKNOWN ERROR] ${error.message}`);
                }
                shouldRetry = true;

            } finally {
                console.log("--- Proses login selesai (Attempt finished) ---");
                
                if (shouldRetry) {
                    setTimeout(() => {
                        promptLogin_2884();
                    }, 100);
                }
            }
        });
    });
}

promptLogin_2884();