import { mapCarDbModelToCar } from "./mappers.js";
import makes from "../database/manufacturers.js";
import cars from "../database/cars.js";
function getMakes() {
    return makes;
}
function getOne(exactName) {
    const found = cars.find(car => car.Name === exactName);
    if (!found) {
        return null;
    }
    return mapCarDbModelToCar(found);
}
function getMany(searchParams) {
    let result = [];
    switch (true) {
        case searchParams.name !== undefined:
            const filtered = cars.filter(car => car.Name.includes(searchParams.name));
            result = filtered.map(mapCarDbModelToCar);
        default:
            break;
    }
    return result;
}
export { getMakes, getOne, getMany };
