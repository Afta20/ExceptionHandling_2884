class InvalidSeatFormatError_2884 extends Error {
    constructor(seat, message) {
        super(message);
        this.name = "InvalidSeatFormatError_2884";
        this.seat = seat;
    }
}

class RowNotExistError_2884 extends Error {
    constructor(row, message) {
        super(message);
        this.name = "RowNotExistError_2884";
        this.row = row;
    }
}

class SeatManager_2884 {
    static parseSeat_2884(seat) {
        const regex = /^[A-J]\d+$/;
        
        if (!regex.test(seat)) {
            throw new InvalidSeatFormatError_2884(seat, `Format kursi ${seat} tidak valid. Gunakan huruf+nomer (contoh: A12)`);
        }
        
        return seat.charAt(0);
    }

    static loadLayout_2884(row) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (row > 'J') {
                    reject(new RowNotExistError_2884(row, `Baris ${row} tidak ada di layout`));
                } else {
                    resolve(true);
                }
            }, 300);
        });
    }

    static async reserveSeat_2884(seat) {
        try {
            const row = this.parseSeat_2884(seat);
            await this.loadLayout_2884(row);
            console.log(`Kursi ${seat} berhasil di-reserve`);

        } catch (error) {
            if (error instanceof InvalidSeatFormatError_2884) {
                console.log(`Gagal reserve: ${error.message}`);
            } else if (error instanceof RowNotExistError_2884) {
                console.log(`Gagal reserve: ${error.message}`); 
            } else {
                console.log(`Error: ${error.message}`);
            }
            throw error;
        } finally {
            console.log("Release seat lock");
        }
    }
}

async function testSeatManager_2884() {
    const testCases = ["A12", "K5", "Z99", "B10", "A1"]; 
    for (const seat of testCases) {
        try {
            await SeatManager_2884.reserveSeat_2884(seat);
        } catch (error) {
            if (error instanceof InvalidSeatFormatError_2884) {
                console.log(`Format salah: ${error.seat}`);
            } else if (error instanceof RowNotExistError_2884) {
                console.log(`Baris tidak tersedia: ${error.row}`);
            }
        }
    }
}

testSeatManager_2884();