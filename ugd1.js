class SeatNotAvailableError_2884 extends Error {
    constructor(seat) { 
        super(seat); 
        this.name = "SeatNotAvailableError_2884";
        this.seat = seat; }
}

class PaymentFailedError_2884 extends Error {
    constructor(reason) { 
        super(reason); 
        this.name = "PaymentFailedError_2884";
    }
}

class BookingService_2884 {
    static validateAge_2884(age, movieRating) { 
        if (age < 17 && movieRating === "R") {
            throw new SeatNotAvailableError_2884(`Umur ${age} tahun tidak boleh nonton film R`);
        }
    }

    static checkSeatAvailability_2884(seatNumber) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const bookedSeats = ["A1", "A2", "A3", "A4", "A5"];
                if (bookedSeats.includes(seatNumber)) {
                    reject(new SeatNotAvailableError_2884(seatNumber));
                } else {
                    resolve(true);
                }
            }, 100);
        });
    }

    static async processPayment_2884(amount) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (amount < 50000) {
                    reject(new PaymentFailedError_2884("Saldo tidak mencukupi (min. Rp50.000)"));
                } else {
                    resolve(true);
                }
            }, 100);
        });
    }

    static async bookTicket_2884(name, age, seat, movieRating, amount) {
        try {
            this.validateAge_2884(age, movieRating);
            await this.checkSeatAvailability_2884(seat);
            await this.processPayment_2884(amount);
            return {
                name: name,
                seat: seat,
                movieRating: movieRating,
                status: 'Tiket berhasil dipesan'
            };

        } catch (error) {
            throw error;
        } finally {
            console.log("Cleanup booking session");
        }
    }
}

async function testBooking_2884() {
    const tests = [
        { name: "Budi", age: 15, seat: "A3", rating: "R" },
        { name: "Andi", age: 20, seat: "A1", rating: "SU" },
        { name: "Cici", age: 25, seat: "B7", rating: "SU", amount: 30000 },
        { name: "Dedi", age: 22, seat: "C5", rating: "SU", amount: 75000 }
    ];
    
    for (const test of tests) {
        try {
            const result = await BookingService_2884.bookTicket_2884(
                test.name, 
                test.age, 
                test.seat, 
                test.rating, 
                test.amount 
            );
            console.log("Berhasil:", result);
        } catch (error) {
            if (error instanceof SeatNotAvailableError_2884) {
                console.log(`Kursi/Umur tidak tersedia: ${error.seat}`);
            } else if (error instanceof PaymentFailedError_2884) {
                console.log(`Pembayaran gagal: ${error.message}`);
            } else {
                console.log("Error:", error.message);
            }
        }
    }
}
//
testBooking_2884();