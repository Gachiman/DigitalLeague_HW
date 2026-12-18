/*
Task 1:
Сделать функцию, которая будет позволять вызывать себя последовательно для 
суммирования и/или при выводе и/или математической операции 
вернёт конечный результат func(2)(3)(5) = 10
*/

function func(firstArg) {
  let result = firstArg;

  function lol(nextArg) {
    result += nextArg;
    return lol;
  }

  lol.valueOf = () => result;
  lol.toString = () => String(result);

  return lol;
}

console.log(+func(2)(3)(5)); // 10
console.log(+func(2)(3)(5)(20)(15)(15)(9)); // 69
console.log(`func(2)(3)(5) = ${func(2)(3)(5)}`);

////////////////////////////////////////////////////////////////////////

/*
Task 2:
Преобразовать строку в объект, разделяя свойства по точке.

const str = 'one.two.three.four.five';

// RESULT
{
  one: {
    two: {
      three: {
        four: {
          five: {}
        }
      }
    }
  }
}
*/

function strToObj(str) {
  let obj = {};
  let current = obj;
  let words = str.split(".");

  for (let word of words) {
    current[word] = {};
    current = current[word];
  }

  return obj;
}

let str = "one.two.three.four.five";

console.log(JSON.stringify(strToObj(str)));
//console.log(strToObj(str));
