import assert from 'node:assert/strict';
import {calculateSGPA, calculateCGPA, calculateAttendance, calculatePercentage, calculateAge} from './src/assets/calculators.mjs';

assert.equal(calculateSGPA([{credits:4,gradePoint:10},{credits:4,gradePoint:6}]), 8);
assert.equal(calculateCGPA([{sgpa:8,credits:18},{sgpa:7,credits:22}]), 7.45);
assert.equal(calculateAttendance(30,50,75).requiredClasses, 30);
assert.equal(calculateAttendance(38,50,75).requiredClasses, 0);
assert.equal(calculatePercentage('of',20,500), 100);
assert.equal(calculatePercentage('what',25,100), 25);
assert.equal(calculatePercentage('change',50,75), 50);
const age=calculateAge('2000-01-15',new Date('2025-03-20T12:00:00Z'));
assert.equal(age.years,25);
assert.equal(age.months,2);
assert.equal(age.days,5);
assert.equal(age.daysToNextBirthday,301);
assert.throws(()=>calculateSGPA([]));
assert.throws(()=>calculateAttendance(60,50,75));
assert.throws(()=>calculatePercentage('what',4,0));
console.log('Core calculation checks passed.');
