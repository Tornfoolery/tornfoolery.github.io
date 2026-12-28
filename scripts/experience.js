const startYear = 2019; 
const startMonth = 12;

const startDate = new Date(startYear, startMonth);
const today = new Date();

let totalMonths = (today.getFullYear() - startDate.getFullYear()) * 12 + (today.getMonth() - startDate.getMonth());

const years = Math.floor(totalMonths / 12);
const months = totalMonths % 12;

let experienceText = '<span class="highlight-badge">';

if (years > 0) {
    experienceText += `${years} year${years > 1 ? 's' : ''}`;
}
if (months > 0) {
    if (years > 0) experienceText += " and ";
    experienceText += `${months} month${months > 1 ? 's' : ''}`;
}

experienceText += '</span>';

const profileElement = document.querySelector('#experience');
if (profileElement) {
    profileElement.innerHTML = experienceText;
}