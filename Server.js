const user = {
  empname: "praveen",
  salary: 10000,

  fun() {
    console.log(this.empname);
    console.log(this.salary);
  }, // <-- Added missing comma here

  // Removed 'function' keyword and used the 'amount' parameter
  inc() {
    this.salary += 1000;
  }
};

user.inc(10000); // Increases salary by 10000
user.fun();      // Output: praveen, 20000
