"use strict";
let A1 = {
    name: "Megha",
    age: 20,
    address: [
        {
            city: "Mumbai",
            pincode: 400001
        },
        {
            city: "Pune",
            pincode: 413517
        }
    ]
};
let A2 = {
    name: "priya",
    age: 25,
    address: null
};
let a1 = [A1, A2];
console.log(a1);
let products = [
    {
        "userId": 1,
        "id": 1,
        "title": "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
        "body": "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto"
    },
    {
        "userId": 1,
        "id": 2,
        "title": "qui est esse",
        "body": "est rerum tempore vitae\nsequi sint nihil reprehenderit dolor beatae ea dolores neque\nfugiat blanditiis voluptate porro vel nihil molestiae ut reiciendis\nqui aperiam non debitis possimus qui neque nisi nulla"
    },
    {
        "userId": 1,
        "id": 3,
        "title": "ea molestias quasi exercitationem repellat qui ipsa sit aut",
        "body": "et iusto sed quo iure\nvoluptatem occaecati omnis eligendi aut ad\nvoluptatem doloribus vel accusantium quis pariatur\nmolestiae porro eius odio et labore et velit aut"
    }
];
console.log(products);
let blog = {
    postId: 1,
    title: "Learn TypeScript",
    content: "TypeScript is a superset of JavaScript...",
    published: true,
    views: 1200,
    category: "Programming",
    tags: ["JavaScript", "TypeScript", "Coding"],
    comments: [
        {
            userId: 101,
            message: "Great article!",
            likes: 10
        },
        {
            userId: 102,
            message: "Very helpful",
            likes: 7
        }
    ],
    metadata: {
        createdAt: "2026-03-30",
        updatedAt: "2026-03-31"
    }
};
console.log(blog);
let car = {
    model: "Fortuner",
    year: 2023,
    price: 3500000,
    isAvailable: true,
    engine: {
        type: "Diesel",
        capacity: "2.8L",
        horsepower: 201
    },
    features: {
        airbags: 6,
        sunroof: true,
        infotainment: "Touchscreen"
    },
    colors: ["Black", "White", "Silver"],
};
console.log(car);
//5.
const user = {
    name: "megha",
    id: 1,
    profile: {
        username: "arjun123",
        contact: {
            email: "arjun@gmail.com",
            phone: 9876543210
        }
    }
};
console.log(user);
//6
let student = {
    rollNo: 101,
    fullName: "Megha Wadle",
    age: 20,
    isEnrolled: true,
    course: "BSc IT",
    marks: {
        math: 85,
        science: 90,
        english: 88
    },
    hobbies: ["Reading", "Coding", "Traveling"]
};
console.log(student);
