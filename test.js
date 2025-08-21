// chạy: node --expose-gc test.js
function test() {
  let data = new Array(1e7).fill("abc");
  console.log("Heap used after alloc:", process.memoryUsage().heapUsed / 1024 / 1024, "MB");

  data = null;
  global.gc(); // ép dọn

  console.log("Heap used after GC:", process.memoryUsage().heapUsed / 1024 / 1024, "MB");
}

test();
