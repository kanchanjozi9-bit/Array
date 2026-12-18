const TrafficLightCycler = function (lights) {
    let index = -1;
    return function () {
        index = index === lights.length - 1 ? 0 : index + 1;
        return lights[index];
    };
};

const rotate = TrafficLightCycler(["red", "yellow", "green"]);
console.log(rotate());
console.log(rotate());
console.log(rotate());
console.log(rotate());
console.log(rotate());
console.log(rotate());
