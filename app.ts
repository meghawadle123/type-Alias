type A={
    name:string,
  age:number
  address:Tdependant[]|null
}

type Tdependant= {
    city: string,
    pincode: number
}

let A1:A={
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

let A2:A={
    name: "priya",
  age: 25,
  address: null
}


let a1=[A1,A2];
console.log(a1);



//2.

type pro={
     userId: number;
    id: number;
    title: string;
    body: string;
}
let products:Array<pro>=[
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
]

console.log(products);


//3
type blogs={
    postId: number;
  title: string;
  content: string;
  published: boolean;
  views: number;
  category: string;
  tags: Array<string>;
  comments:Array<com>;
   metadata:meta;
}

type com={
    userId: number;
      message: string;
      likes: number;
}
type meta={
    
    createdAt: string;
    updatedAt: string;
  
}
let blog :blogs= {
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


//4.

type eng={
    type: string;
    capacity: string;
    horsepower: number;
}

type features1={
    airbags: number;
    sunroof: boolean;
    infotainment: string;
}
type car1={
    
  model: string;
  year: number;
  price: number;
  isAvailable: boolean;
  engine: eng;
  features: features1;
  colors: Array<string>;
}



let car:car1 = {
  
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
const user:user1 = {
 name:"megha",
  id: 1,
  profile: {
    username: "arjun123",
    contact: {
      email: "arjun@gmail.com",
      phone: 9876543210
    }
  }
};

type user1={
    name:string;
  id: number;
  profile: prof
    
}


type prof={
    username:string;
    contact:data
}
type data={
     email: string;
      phone: number
}
console.log(user);



//6
let student :stu= {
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

type stu={
   
  rollNo: number;
  fullName: string;
  age: number;
  isEnrolled: boolean;
  course:string;
  marks:marks;
  hobbies: Array<string>;

}

type marks={
     math: number;
    science: number;
    english: number;
}

console.log(student);