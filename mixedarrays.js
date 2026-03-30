let profile = [
    "Jordan",                 // User name
    28,                       // Age
    true,                     // Subscription status
    "Chicago",                // Location
    ["Basketball", "Gaming"]  // Hobbies (array inside array)
];

console.log(profile[0]);
console.log(profile[4][1]);

profile[1] = 30;
profile[4].push("Music");

console.log(profile);