'use strict';
function calculateAverage(data) {
  if (!data.length) return null;
  return data.reduce((s, row) => s + row.score, 0) / data.length;
}
function findTopStudent(data) {
  if (!data.length) return null;
  return data.reduce((a, b) => b.score > a.score ? b : a).name;
}
function filterFailed(data, passScore = 60) {
  return data.filter(r => r.score < passScore).map(r => r.name);
}
function addLetterGrade(data) {
  return data.map(r => ({
    ...r, letter: r.score >= 90 ? 'A' : r.score >= 75 ? 'B' : 'C'
  }));
}
module.exports = {calculateAverage, findTopStudent, filterFailed, addLetterGrade};
