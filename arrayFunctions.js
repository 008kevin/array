function getOtosLotteryNumbers() {
  let nums = [];

  while (nums.length < 5) {
    let randomNum;
    do {
      randomNum = 1 + Math.floor(Math.random() * 90);
    } while (nums.includes(randomNum));
    nums.push(randomNum);
  }

  return nums;
}

function getSortedLotteryNumbers(nums) {
  return nums.toSorted((a, b) => a - b);
}

function getNumberOfHits(nums, tips) {
  let counter = 0;
  tips.forEach((e) => {
    if (nums.includes(e)) {
      counter++;
    }
  });
  return counter;
}

function getMonthlyLotteryArrayNumbers() {
  let monthlyNums = [];
  for (let i = 0; i < 4; i++) {
    monthlyNums.push(getOtosLotteryNumbers());
  }
  return monthlyNums;
}

function getMonthlyLotteryNumbers(numsArray) {
  let nums = [];
  for (let i = 0; i < numsArray.length; i++) {
    for (let j = 0; j < numsArray[i].length; j++) {
      if (!nums.includes(numsArray[i][j])) {
        nums.push(numsArray[i][j]);
      }
    }
  }
}

function monthlyStatistics(monthlyNums) {
  let result = [];
  for (let i = 0; i < monthlyNums.length; i++) {
    for (let j = 0; j < monthlyNums[i].length; j++) {
      let num = monthlyNums[i][j];
      let index = result.findIndex((e) => num in e);
      if (index !== -1) {
        result[index][num]++;
      } else {
        let obj = {};
        obj[num] = 1;
        result.push(obj);
      }
    }
  }
  return result;
}

console.log(getOtosLotteryNumbers());
console.log(getSortedLotteryNumbers(getOtosLotteryNumbers()));
console.log(getNumberOfHits(getOtosLotteryNumbers(), getOtosLotteryNumbers()));
console.log(getMonthlyLotteryArrayNumbers());
console.log(getMonthlyLotteryNumbers(getMonthlyLotteryArrayNumbers()));
console.log(monthlyStatistics(getMonthlyLotteryArrayNumbers()));
