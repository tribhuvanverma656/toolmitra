export const AKTU_GRADES = [
  {letter:'A+', points:10, range:'90–100'},
  {letter:'A', points:9, range:'80–89'},
  {letter:'B+', points:8, range:'70–79'},
  {letter:'B', points:7, range:'60–69'},
  {letter:'C', points:6, range:'50–59'},
  {letter:'D', points:5, range:'45–49'},
  {letter:'E', points:4, range:'40–44'},
  {letter:'F', points:0, range:'below 40'}
];

const round2 = n => Math.round((n + Number.EPSILON) * 100) / 100;
export function calculateSGPA(courses) {
  if (!Array.isArray(courses) || !courses.length) throw new Error('Add at least one course.');
  let credits=0, weighted=0;
  for (const item of courses) {
    const c=Number(item.credits), g=Number(item.gradePoint);
    if (!Number.isFinite(c) || c<=0) throw new Error('Credits must be greater than zero.');
    if (!Number.isFinite(g) || g<0 || g>10) throw new Error('Grade points must be between 0 and 10.');
    credits+=c; weighted+=c*g;
  }
  return round2(weighted/credits);
}
export function calculateCGPA(semesters) {
  if (!Array.isArray(semesters) || !semesters.length) throw new Error('Add at least one semester.');
  let credits=0, weighted=0;
  for (const item of semesters) {
    const c=Number(item.credits), s=Number(item.sgpa);
    if (!Number.isFinite(c) || c<=0) throw new Error('Semester credits must be greater than zero.');
    if (!Number.isFinite(s) || s<0 || s>10) throw new Error('SGPA must be between 0 and 10.');
    credits+=c; weighted+=c*s;
  }
  return round2(weighted/credits);
}
export function calculateAttendance(attended, total, target=75) {
  const a=Number(attended), t=Number(total), goal=Number(target);
  if (!Number.isFinite(a) || !Number.isFinite(t) || t<=0 || a<0 || a>t) throw new Error('Enter valid attended and total class counts.');
  if (!Number.isFinite(goal) || goal<=0 || goal>100) throw new Error('Target must be greater than 0 and at most 100.');
  const percentage=(a/t)*100;
  const required=goal===100 ? (percentage>=100 ? 0 : null) : Math.max(0,Math.ceil((goal*t/100-a)/(1-goal/100)));
  const maxMiss=percentage>=goal ? Math.floor((a*100/goal)-t) : 0;
  return {percentage:round2(percentage), requiredClasses:required, maxAdditionalAbsences:Math.max(0,maxMiss)};
}
export function calculatePercentage(mode, first, second) {
  const a=Number(first), b=Number(second);
  if (!Number.isFinite(a) || !Number.isFinite(b)) throw new Error('Enter valid numbers.');
  if (mode==='of') return round2((a/100)*b);
  if (mode==='what') {
    if (b===0) throw new Error('The total cannot be zero.');
    return round2((a/b)*100);
  }
  if (mode==='change') {
    if (a===0) throw new Error('The starting value cannot be zero.');
    return round2(((b-a)/Math.abs(a))*100);
  }
  throw new Error('Choose a percentage calculation.');
}
const utc = (y,m,d) => new Date(Date.UTC(y,m-1,d));
const daysInMonth = (y,m) => new Date(Date.UTC(y,m,0)).getUTCDate();
export function calculateAge(dob, today=new Date()) {
  if (!dob || !/^\d{4}-\d{2}-\d{2}$/.test(dob)) throw new Error('Choose a valid date of birth.');
  const parts=dob.split('-').map(Number), birth=utc(parts[0],parts[1],parts[2]);
  const now=utc(today.getFullYear(),today.getMonth()+1,today.getDate());
  if (Number.isNaN(birth.getTime()) || birth>now) throw new Error('Date of birth must not be in the future.');
  const bday=(year)=>utc(year,parts[1],Math.min(parts[2],daysInMonth(year,parts[1])));
  let years=now.getUTCFullYear()-parts[0];
  if (now<bday(now.getUTCFullYear())) years--;
  const last=bday(parts[0]+years), next=bday(parts[0]+years+1);
  let months=now.getUTCMonth()-last.getUTCMonth();
  let days=now.getUTCDate()-last.getUTCDate();
  if (days<0) { const prevMonth=now.getUTCMonth(); const year=now.getUTCFullYear()-(prevMonth===0?1:0); const month=prevMonth===0?12:prevMonth; days+=daysInMonth(year,month); months--; }
  if (months<0) months+=12;
  return {years,months,days,daysLived:Math.floor((now-birth)/86400000),daysToNextBirthday:Math.ceil((next-now)/86400000)};
}
