function formatUserProfile(user) {
    const fullName = user.firstName + " " + user.lastName;
    const city = user.address?.city ? user.address.city.toUpperCase() : "UNKNOWN";
    const role = user.role ? user.role : "Guest";

    return {
        name: fullName,
        location: city,
        accessLevel: role
    };
}

const users = [
    { firstName: "Leyla", lastName: "Aliyeva", address: { city: "Baku" }, role: "Admin" },
    { firstName: "Rashad", lastName: "Mammadov", address: null, role: "User" }
];

for (let i = 0; i < users.length; i++) {
    console.log("Processing user #" + (i + 1));
    const profile = formatUserProfile(users[i]);
    console.log(profile);
}
