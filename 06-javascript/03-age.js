const REFERENCE_DATE = new Date('2026-05-18');

const calculateAge = function getAge(birthDateString) 
{
  const birth = new Date(birthDateString);

  if (typeof birthDateString !== 'string' || Number.isNaN(birth.getTime()))
  {
    return 'Error: Invalid date format';
  }

  if (birth > REFERENCE_DATE) 
  {
    return 'Error: Birth date cannot be in the future';
  }

  let age = REFERENCE_DATE.getUTCFullYear() - birth.getUTCFullYear();
  const hadBirthday =
    REFERENCE_DATE.getUTCMonth() > birth.getUTCMonth() || //check if greater than month
    (REFERENCE_DATE.getUTCMonth() === birth.getUTCMonth() && //or check if same month 
      REFERENCE_DATE.getUTCDate() >= birth.getUTCDate()); //and day is >= birthday
  if (!hadBirthday) age -= 1;

  if (age > 125) 
  {
    return 'Are you sure you are more than 125 years old?';
  }

  return `You are ${age} years old`;
};

console.log(calculateAge('2000-07-01'));
// You are 25 years old
console.log(calculateAge('1988-05-18'));
// You are 38 years old
console.log(calculateAge('2190-01-01'));
// Error: Birth date cannot be in the future
console.log(calculateAge('1800-01-01'));
// Are you sure you are more than 125 years old?
console.log(calculateAge('invalid-date'));
// Error: Invalid date format

// Note: These calculations were done on May 18, 2026.
