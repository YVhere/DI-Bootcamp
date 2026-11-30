export {};

interface User {
    readonly id: number;
    name: string;
    email: string;
}

interface PremiumUser extends User {
    membershipLevel?: string;
}

function printUserDetails(user: PremiumUser): void {
    console.log("ID: " + user.id);
    console.log("Name: " + user.name);
    console.log("Email: " + user.email);

    if (user.membershipLevel) {
        console.log("Membership level: " + user.membershipLevel);
    } else {
        console.log("Membership level: none");
    }
}

const user1: PremiumUser = {
    id: 1,
    name: "Yakov",
    email: "yakov@example.com",
    membershipLevel: "Gold"
};

const user2: PremiumUser = {
    id: 2,
    name: "Anna",
    email: "anna@example.com"
};

printUserDetails(user1);
printUserDetails(user2);