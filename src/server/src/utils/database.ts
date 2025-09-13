import { Car, CarDbModel } from "../interfaces/Cars.js";
import { SearchParams } from "../interfaces/Search.js";
import { mapCarDbModelToCar } from "./mappers.js";

import makes from "../database/manufacturers.js";
import cars from "../database/cars.js";

function getMakes(): string[] {
  return makes;
}

function getOne(exactName: string): Car | null {
  const found = cars.find(car => car.Name === exactName) as CarDbModel;

  if(!found) {
    return null;
  }

  return mapCarDbModelToCar(found);
}

function getMany(searchParams: SearchParams): Car[] {
  let result: Car[] = [];

  switch(true) {
    case searchParams.name !== undefined:
      const filtered = cars.filter(car => car.Name.includes(searchParams.name!)) as CarDbModel[];
      result = filtered.map(mapCarDbModelToCar)
    default:
      break;
  }

  return result;
}

export {
  getMakes,
  getOne,
  getMany
}