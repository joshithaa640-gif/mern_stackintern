import request from "supertest"
import app from "../app.js"
import { connectTestDB,clearTestDB,closeTestDB } from "./setup.js"


beforeAll(async () =>{
    await connectTestDB();
});

beforeEach(async ()=>{
    await clearTestDB();
});

afterAll(async () =>{
    await closeTestDB();
});

describe("Student API Testing",()=>{
    //test case 1
    test("GET students", async () =>{
        const response = await request(app).get("/api/students");
        expect(response.statusCode).toBe(200);
    });

    //test case 2
    test("POST student", async()=>{
        const newStudent ={
           name : "Radha",
           email : "radha@gmail.com",
           department : "Computer Science",
           age : 22,
           password : "radha",
           imageUrl : "http://exemple.com/image.jpg",
           imagePublicId : "image123"
        };
        const response = await request(app).post("/api/students").send(newStudent);

        expect(response.statusCode).toBe(201);
        expect(response.body.message).toBe("Student created successfully");

    })

    //test case 3
    test("put student", async()=>{
        const newStudent ={
           name : "Radha",
           email : "radha@gmail.com",
           department : "Computer Science",
           age : 22,
           password : "radha",
           imageUrl : "http://exemple.com/image.jpg",
           imagePublicId : "image123"
        };
        const response = await request(app).post("/api/students").send(newStudent);

        let studentId = response.body.student._id;
        const updatedStudent = {
            name : "RadhaKutty",
            email : "radhakutty@gmail.com",
            department : "Computer Science",
            age : 22,
            password : "radha",
            imageUrl : "http://exemple.com/image.jpg",
            imagePublicId : "image123"
        };

        //update student
        const respons = await request(app).put(`/api/students/${studentId}`)
        .send(updatedStudent);

        expect(respons.statusCode).toBe(200);

        

    })
});



// import dotenv from "dotenv"
// dotenv.config()

// //Create an agent to maintain login cookies
// const agent = request.agent(app)

// let studentId

// //Unique email for every test run
// const testStudent = {
//     name : "Test Student",
//     email : "test@gmail.com",
//     department : "Computer Science",
//     age : 22,
//     password : "test123456",
//     imageUrl : "imageUrl",
//     imagePublicId : "imagePublicId"
// }

// beforeAll( async () => {
//     await connectDB()
//     const login = await agent
//     .post("/api/students/login")
//     .set("Content-Type","application/json; charset=utf-8")
//     .send({
//         email : process.env.TEST_EMAIL,
//         password : process.env.TEST_PASSWORD
//     })

//     console.log("Login status: ",login.status)
//     console.log("Login response: ", login.body)

//     expect(login.status).toBe(200)
// },30000)


// afterAll(async () => {
//     await mongoose.disconnect()
// },10000)

// describe("Student CRUD Testing", () => {
    
//     test("POST - Add student", async () => {
//         const response =await agent
//         .post("/api/students")
//         .send(testStudent)

//         expect(response.status).toBe(201)
//         expect(response.body.message).toBe("Student created successfully")

//         studentId = response.body.student._id
//     })


// })

// //Runs before all tests
// beforeAll(async () => {
//     await connectDB()
// },15000)

// //Runs after all tests
// afterAll(async () => {
//     await mongoose.disconnect()
// })

// describe("Student API Testing", () => {

//     test("GET /api/student should return success", async () =>{
//         const response = await request(app).get("/api/student")
//         expect(response.statusCode).toBe(200)
//         expect(response.body.message).toBe("Student API Routes")
//     })
    
//     //Test 2: api route should return 401 Unauthorized when no token is provided
//     test("GET /api/students should return 401" , async () => {
//         const response = await request(app).get("/api/students")
//         expect(response.status).toBe(401)
//     })


// })