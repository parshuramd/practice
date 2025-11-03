// print all the even numbers in a array

const numbers = [2, 3, 4, 5, 6, 2, 3, 4, 5, 6];

for (let i = 0; i < numbers.length; i++) {

    if (numbers[i] % 2 === 0) {
        console.log(numbers[i]);
    }
}

// logic explanation:
// we are iterating through the array and checking if the number is even or not.
// if the number is even, we are printing it.
// if the number is not even, we are not printing it.
// this is a simple logic to print all the even numbers in a array.

// time complexity: O(n)
// space complexity: O(1)

// space complexity: O(1) because we are not using any extra space.