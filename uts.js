class Karyawan {
    constructor(nama, sisaCuti) {
        this.nama = nama;
        this.sisaCuti = sisaCuti;
    }
    ajukanCuti(jumlahHari) {
        if (jumlahHari <= this.sisaCuti) {
            this.sisaCuti -= jumlahHari;
            console.log(`Cuti disetujui untuk ${this.nama} selama ${jumlahHari} hari`);
            console.log(`Sisa cuti sekarang ${this.sisaCuti} hari`);
        } else {
            console.log(`Kuota anda tidak mencukupi untuk mengajukan cuti ini ${this.nama}`);
        }
    }
}

class cutiTahunan extends Karyawan{
    constructor(nama) {
        super(nama, 12);// max kuota 12 hari
    }

    infoCuti() {
        console.log(`Cuti Tahunan - ${this.nama}, sisa ${this.sisaCuti} hari`);
    }
}

class cutiSakit extends Karyawan{
    constructor(nama) {
        super(nama, 2);// max kuota 2 hari
    }

    infoCuti() {
        console.log(`Cuti Sakit - ${this.nama}, sisa ${this.sisaCuti} hari`);
    }
}

class cutiMelahirkan extends Karyawan{
    constructor(nama) {
        super(nama, 90);// max kuota 90 hari
    }

    infoCuti() {
        console.log(`Cuti Melahirkan - ${this.nama}, sisa ${this.sisaCuti} hari`);
    }
}

const tahunan = new cutiTahunan("Budi");
const sakit = new cutiSakit("Wahyu");
const melahirkan = new cutiMelahirkan("Ema");

tahunan.infoCuti();
tahunan.ajukanCuti(5);
tahunan.ajukanCuti(10); // akan dotolak

sakit.infoCuti();
sakit.ajukanCuti(1);
sakit.ajukanCuti(2); // akan ditolak

melahirkan.infoCuti();
melahirkan.ajukanCuti(80);
melahirkan.ajukanCuti(10);// akan ditolak