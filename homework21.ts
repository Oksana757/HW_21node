
abstract class Animal {

  abstract makeSound(): string;
}

class Dog extends Animal {
  makeSound(): string {
    return "Bark";
  }
}

class Cat extends Animal {
  makeSound(): string {
    return "Meow";
  }
}

abstract class Shape {
  abstract calculateArea(): number;
}

abstract class ColoredShape extends Shape {
  abstract color: string;
}

class ColoredCircle extends ColoredShape {
  color: string;
  radius: number;

  constructor(color: string, radius: number) {
    super();
    this.color = color;
    this.radius = radius;
  }

  calculateArea(): number {
    return Math.PI * this.radius * this.radius;
  }
}

class ColoredRectangle extends ColoredShape {
  color: string;
  width: number;
  height: number;

  constructor(color: string, width: number, height: number) {
    super();
    this.color = color;
    this.width = width;
    this.height = height;
  }

  calculateArea(): number {
    return this.width * this.height;
  }
}

abstract class Appliance {
  abstract turnOn(): void;
  abstract turnOff(): void;
}

class WashingMachine extends Appliance {
  turnOn(): void {
    console.log("Стиральная машина: Начинаю цикл стирки...");
  }
  turnOff(): void {
    console.log("Стиральная машина: Стирка завершена, отключаюсь.");
  }
}

class Refrigerator extends Appliance {
  turnOn(): void {
    console.log("Холодильник: Компрессор запущен, охлаждение активировано.");
  }
  turnOff(): void {
    console.log("Холодильник: Питание отключено, внимание: лед может растаять!");
  }
}

abstract class Account {
  protected balance: number; 

  constructor(initialBalance: number) {
    this.balance = initialBalance;
  }

  abstract deposit(amount: number): void;
  abstract withdraw(amount: number): void;
  
  getBalance(): number {
    return this.balance;
  }
}

class SavingsAccount extends Account {
  private interestRate: number; 

  constructor(initialBalance: number, interestRate: number) {
    super(initialBalance);
    this.interestRate = interestRate;
  }

  deposit(amount: number): void {
    this.balance += amount;
  }

  withdraw(amount: number): void {
    if (amount <= this.balance) {
      this.balance -= amount;
    } else {
      console.log("Сберегательный счет: Недостаточно средств.");
    }
  }

  applyInterest(): void {
    const interest = this.balance * this.interestRate;
    this.balance += interest;
    console.log(`Начислены проценты: +${interest} руб.`);
  }
}

class CheckingAccount extends Account {
  private fee: number = 50; // Фиксированная комиссия за снятие

  deposit(amount: number): void {
    this.balance += amount;
  }

  withdraw(amount: number): void {
    const totalDeduction = amount + this.fee;
    if (totalDeduction <= this.balance) {
      this.balance -= totalDeduction;
      console.log(`Снято: ${amount} руб. Комиссия: ${this.fee} руб.`);
    } else {
      console.log("Текущий счет: Недостаточно средств с учетом комиссии.");
    }
  }
}

abstract class Media {
  abstract play(): void;
}

class AudioTrack extends Media {
  play(): void {
    console.log("Playing audio ");
  }
}

class Video extends Media {
  play(): void {
    console.log("Playing video ");
  }
}
const animals: Animal[] = [new Dog(), new Cat()];
animals.forEach(animal => {
  console.log(`Животное говорит: ${animal.makeSound()}`);
});

const circle = new ColoredCircle("Красный", 5);
const rectangle = new ColoredRectangle("Синий", 4, 10);

console.log(`Круг -> Цвет: ${circle.color}, Площадь: ${circle.calculateArea().toFixed(2)}`);
console.log(`Прямоугольник -> Цвет: ${rectangle.color}, Площадь: ${rectangle.calculateArea()}`);

const appliances: Appliance[] = [new WashingMachine(), new Refrigerator()];
appliances.forEach(app => {
  app.turnOn();
  app.turnOff();
});


console.log("Работа со сберегательным счетом:");
const mySavings = new SavingsAccount(1000, 0.1); 
mySavings.deposit(500);
mySavings.applyInterest(); 
console.log(`Баланс сберегательного счета: ${mySavings.getBalance()} руб.`);

console.log("\nРабота с текущим счетом:");
const myChecking = new CheckingAccount(500);
myChecking.withdraw(200); 
console.log(`Баланс текущего счета: ${myChecking.getBalance()} руб.`);

const playlist: Media[] = [new AudioTrack(), new Video(), new AudioTrack()];
playlist.forEach(media => media.play());