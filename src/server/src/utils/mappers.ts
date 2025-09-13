import { Car, CarDbModel } from "../interfaces/Cars.js";

function mapCarDbModelToCar(dbModel: CarDbModel): Car {
  const yearString = dbModel.Year.split("-")[0];
  const firstSpaceInName = dbModel.Name.indexOf(" ");
  const manufacturer = dbModel.Name.slice(0, firstSpaceInName);
  const model = dbModel.Name.slice(firstSpaceInName + 1);

  return {
    manufacturer,
    model,
    horsePower: dbModel.Horsepower,
    milePerGallon: dbModel.Miles_per_Gallon,
    year: parseInt(yearString),
    origin: dbModel.Origin
  }
}

export {
  mapCarDbModelToCar
}
