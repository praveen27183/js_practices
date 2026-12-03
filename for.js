num=[2,3,4,]
for (const a of num) {
    b=a*a
  console.log(b); // 'a', 'b', 'c'
}
const user = { name: 'Sam', role: 'Admin' };

for (const key in user) {
  const value = user[key]; // Looks up the value inside 'user'
  console.log(key); 
}
// Output:
// 'name' 'Sam'
// 'role' 'Admin'
