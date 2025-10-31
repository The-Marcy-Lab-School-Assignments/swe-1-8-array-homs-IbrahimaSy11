const filterVipUsers = (users, vipUserIdsSet) =>
  users.filter(user => vipUserIdsSet.has(user.id));

const multiplicativeAverage = (nums) =>
  nums.reduce((product, num) => product * num, 1) / nums.length;

module.exports = {
  filterVipUsers,
  multiplicativeAverage,
};
