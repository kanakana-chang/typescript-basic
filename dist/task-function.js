"use strict";
/*const getResultMessage = (student) => {
 if (student.score >= 60) {
   return `${student.name}さんは合格です。`;
 } else {
   return `${student.name}さんは不合格です。`;
 }
};*/
Object.defineProperty(exports, "__esModule", { value: true });
const getResultMessage = (name, score) => {
    if (typeof score === 'number' && score >= 60) {
        return `${name}さんは合格です。`;
    }
    else {
        return `${name}さんは不合格です。`;
    }
};
const studentA = {
    name: '侍太郎',
    score: 70,
};
let resultMessage = getResultMessage(studentA.name, studentA.score);
console.log(resultMessage);
//# sourceMappingURL=task-function.js.map