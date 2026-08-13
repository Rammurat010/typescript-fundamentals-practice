//// without Generic

function showData(data: string): string {
  return data;
}

console.log(showData("Rammurat"));
///show error
// console.log(showData(28));

//// with Generic

function genricData<t>(genric_data: t): t {
  return genric_data;
}
console.log(genricData("murat"));
console.log(genricData(28));
console.log(genricData(false));
