// find second largest number in an array in unsorted array

const numbers = [4,9,0,4,3,2,3,5];

function secondLargest(numbers) {
    let largest = numbers[0];
    for (let i = 0; i < numbers.length; i++) {
        if (numbers[i] > largest) {
            largest = numbers[i];
        }
    }
    return largest;
}

console.log(secondLargest(numbers));