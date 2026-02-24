const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

for(let i = 0; i < numbers.length; i++) {
    if (numbers[i] === 9) {
        break;
    }
    console.log(numbers[i]);
}

// Sử dụng forback
numbers.forEach((number, index, array) => {
    console.log(number, index, array);
});

// Bài toán: Lọc các phần tử trong mảng numbers có giá trị chẵn, trả về mảng chứa các phần tử chẵn
let newArray = [];
for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 === 0) {
        newArray.push(numbers[i]);
    }
}
console.log("Danh sách các phần tử chẵn: ", newArray);

// Sử dung filter: Sử dụng để duyệt qua các phần tử của mảng; xử lý logic theo điều kiện và trả về "1 mảng mới"
// Có các phần tử thoả mãn điều kiện
// const newNumbers = numbers.filter((element) => {
//     return element % 2 === 0;
// });

const newNumbers = numbers.filter((element) => element % 2 !== 0);

console.log("newNumbers: ", newNumbers);

// Bài toán: Biến đổi mảng numbers thành 1 mảng mới có format: ['Số thứ tự 1', 'Số thứ tự 2', ....]
let convertNumbers = [];
for(let i = 0; i < numbers.length; i++) {
    convertNumbers.push(`Số thứ tự $(numbers[i])`);
}

console.log("convertNumbers: ", convertNumbers);

// Sử dụng map(): Sử dụng để duyệt qua các phần tử của mảng: Trả về 1 mảng mới có số lượng phần tử "bằng với" số lượng
// phần tử của mảng cũ (Tuy nhiên đã được địng dạng hoặc chỉnh sửa)
// const mapNumbers = numbers.map((element) => {
//     return `Số thứ tự $(element)`;
// });

const mapNumbers = numbers.map((element) => `Số thứ tự $(element)`);

console.log("mapNumbers: ", mapNumbers);

// Bài toán: Kiểm tra xem lớp CNTT4 có phải là lớp học tốt không? (Điều kiện tất cả điểm >= 8)

const scores = [8, 9, 10, 8];
const checkResult = (scores) => {
    for(let i = 0; i < scores.length; i++) {
        if (scores[i] < 8) {
            return false;
        }
    }
    return true;
};

console.log("checkResult: ", checkResult(scores));

// every: Duyệt qua các phần tử của mảng; Kiểm tra điều kiện
// (Nếu chỉ cần 1 phần tử sai thì trả về false, tất cả đều đúng trả về true)

const resultCheck = numbers.every((element) => element >= 8);
console.log("resultCheck: ", resultCheck);

// some: Duyệt qua các phần tử của mảng; Kiểm tra điều kiện
// (Nếu chỉ cần 1 phần tử đúng thì trả về true, trả về false khi tất cả điều kiện đều sai)
scores.some((element) => element < 8);

//reduce

let total = 0;
for (let i = 0; i < numbers.length; i++) {
    total += numbers[i];
}

// Khi i = 0 => total = 0 + 1 = 1
// Khi i = 1 => total = 1 + 2 = 3

// Công thức: result = Giá trị trước + Giá trị sau

console.log("total: ", total);

const newTotal = numbers.reduce((preciousValue, currentValue) => {
    return preciousValue + currentValue;
}, 0);

console.log("newTotal: ", newTotal);
