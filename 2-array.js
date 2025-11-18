const marvel_heros = ["loki", "ironman"
  ,"thor" , "captain america"];
const dc_heros = ["batman", "superman", "wonderwomen"];

marvel_heros.push(dc_heros)
//console.log(marvel_heros);
// Output: [ 'loki', 'ironman', 'thor', 'captain america', [ 'batman', 'superman  ', 'wonderwomen' ] ]

const all_new_heros = [...marvel_heros, ...dc_heros];
// ... bole toh spread operator
console.log(all_new_heros);


console.log(Array.from("Krishna"));
// Output: [ 'K', 'r', 'i', 's', 'h', 'n', 'a' ]