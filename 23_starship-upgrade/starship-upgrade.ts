class System {
  public name: string;
  public status: string;

  constructor(name: string, status: string) {
    this.name = name;
    this.status = status;
  }

  activate(): void {
    console.log('System activation: "' + this.name + ' system activated!"');
    this.status = "active";
  }
}

class Engine extends System {
  public powerOutput: number;
  private engineEfficiency: number;

  constructor(
    name: string,
    status: string,
    powerOutput: number,
    engineEfficiency: number
  ) {
    super(name, status);
    this.powerOutput = powerOutput;
    this.engineEfficiency = engineEfficiency;
  }

  increasePower(): void {
    console.log(
      'Engine power increase: "Increasing engine power! Current output: ' +
        this.powerOutput +
        '"'
    );
    this.powerOutput += 10;
  }

  getEngineEfficiency(): number {
    return this.engineEfficiency;
  }

  setEngineEfficiency(efficiency: number): void {
    this.engineEfficiency = efficiency;
  }
}

class Shield extends System {
  public capacity: number;
  protected shieldModulatorFrequency: number;

  constructor(
    name: string,
    status: string,
    capacity: number,
    shieldModulatorFrequency: number
  ) {
    super(name, status);
    this.capacity = capacity;
    this.shieldModulatorFrequency = shieldModulatorFrequency;
  }

  engageShields(): void {
    console.log(
      'Shield engagement: "Shields engaged! Capacity: ' + this.capacity + '"'
    );
  }
}

class SuperShield extends Shield {
  constructor(
    name: string,
    status: string,
    capacity: number,
    shieldModulatorFrequency: number
  ) {
    super(name, status, capacity, shieldModulatorFrequency);
  }

  logShieldFrequency(): void {
    console.log(
      'SuperShield frequency logging: "Current frequency: ' +
        this.shieldModulatorFrequency +
        '"'
    );
  }
}

const engine = new Engine("Main Engine", "standby", 100, 0.8);
const shield = new Shield("Deflector Shield", "inactive", 500, 3.14);

engine.activate();
engine.increasePower();

shield.activate();
shield.engageShields();

console.log(engine.getEngineEfficiency());
engine.setEngineEfficiency(0.9);
