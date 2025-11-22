//It's all modular!
const findCircleArea = (radius) => {
    return Math.PI * radius * radius;
}
const findSquareArea = (side) => {
    return side * side;
}
const displayMenu = () => {
    console.log ("C. Circle");
    console.log ("S. Square");
    console.log ("Q. Quit this app");
}
modules.exports = {
    findCircleArea,
    findSquareArea
};