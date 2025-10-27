//kelas induk (1)
class karyawan {
  constructor() {
    this.salary = 0;
  }

  calculateBonus() {
    console.log();
  }
}

//kelas child 
class KaryawanTetap extends karyawan {
  constructor() {
    super();
    this.salary = 8000000; // gaji tetap bulanan
  }

  calculateBonus() {
    this.bonus = this.salary * 0.10; // 10% dari gaji
    console.log(`Karyawan tetap mendapat gaji Rp${this.salary} Bonus Budi adalah Rp${this.bonus}`);
  }
}

//kelas child 
class KaryawanContract extends karyawan {
  constructor() {
    super();
    this.salary = 6000000; // gaji tetap bulanan
  }

  calculateBonus() {
    this.bonus = this.salary * 0.05; // 5% dari gaji
    console.log(`Karyawan kontrak mendapat gaji Rp${this.salary} Bonus Sita adalah Rp${this.bonus}`);
  }
}

//output total bonus 
const budi = new KaryawanTetap();
budi.calculateBonus();
const sita = new KaryawanContract ();
sita.calculateBonus();

//total semua bonus 
const totalBonus = budi.bonus + sita.bonus;
console.log(`Total bonus seluruh karyawan adalah Rp${totalBonus}`);