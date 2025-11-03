// print all the even numbers in a array

const numbers = [2, 3, 4, 5, 6, 2, 3, 4, 5, 6];

for (let i = 0; i < numbers.length; i++) {

    if (numbers[i] % 2 === 0) {
        console.log(numbers[i]);
    }
}