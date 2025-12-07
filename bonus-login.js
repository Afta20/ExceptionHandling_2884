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
        throw new ValidationError_2884("Username/password kosong");
    }
    if (typeof username !== 'string' || typeof password !== 'string') {
        throw new ValidationError_2884("Input harus berupa string");
    }
    if (username.length < 4) {
        throw new ValidationError_2884("Username terlalu pendek (<4 karakter)");
    }
    if (password.length < 6) {
        throw new ValidationError_2884("Password terlalu pendek (<6 karakter)");
    }
}

function authenticate_2884(username, password) {
    if (username !== mockUserDB.username) {
        throw new AuthError_2884("Username tidak terdaftar");
    }
    if (password !== mockUserDB.password) {
        throw new AuthError_2884("Password salah");
    }
}

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function promptLogin_2884() {
    console.log("\n--- LOGIN PAGE (NPM: 2884) ---");

    rl.question("Username: ", (username) => {
        rl.question("Password: ", (password) => {
            
            let isSuccess = false;

            try {
                validateInput_2884(username, password);
                authenticate_2884(username, password);

                console.log("Login berhasil -> selamat datang");
                isSuccess = true;
                rl.close();

            } catch (error) {
                if (error instanceof ValidationError_2884) {
                    console.log(`Error Validasi: ${error.message}`);
                } else if (error instanceof AuthError_2884) {
                    console.log(`Error Login: ${error.message}`);
                } else if (error instanceof SystemError_2884) {
                    console.log(`System Error: ${error.message}`);
                } else {
                    const sysErr = new SystemError_2884(error.message);
                    console.log(`Unexpected Error: ${sysErr.message}`);
                }

            } finally {
                console.log("Cleaning up login session...");

                if (!isSuccess) {
                    setTimeout(() => {
                        promptLogin_2884();
                    }, 100);
                }
            }
        });
    });
}
//
promptLogin_2884();