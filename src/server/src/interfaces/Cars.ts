interface CarDbModel {
  Name: string;
  Miles_per_Gallon: number;
  Cylinders: number;
  Displacement: number;
  Horsepower: number;
  Weight_in_lbs: number;
  Acceleration: number;
  Year: string;
  Origin: string;
}

interface Car {
  manufacturer: string;
  model: string;
  year: number;
  horsePower: number;
  milePerGallon: number;
  origin: string;
}

export {
  CarDbModel,
  Car
}
