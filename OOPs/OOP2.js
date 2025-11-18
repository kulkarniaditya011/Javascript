class Vehicle{
    constructor(VehicleBrand, VehicleModel){
        this.VehicleBrand=VehicleBrand,
        this.VehicleModel=VehicleModel;
    }

    startCar(){
        return `${this.VehicleBrand} ${this.VehicleModel} is starting`
    }
}

const bike=new Vehicle("Royal Enfield", "Continental GT650")
console.log(bike.startCar());
