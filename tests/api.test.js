// const fetch = require("cross-fetch");

// const API_URL = "https://graphqlzero.almansi.me/api";

// async function graphqlRequest(query, variables = {}) {
//   const res = await fetch(API_URL, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({ query, variables }),
//   });
//   return res.json();
// }

// describe("GraphQL API - Users and Albums", () => {
//   // Query: Fetch all users
//   test("Fetch users list", async () => {
//     const query = `
//       query {
//         users {
//           data {
//             id
//             name
//             email
//           }
//         }
//       }
//     `;
//     const response = await graphqlRequest(query);
//     expect(response.data.users.data.length).toBeGreaterThan(0);
//     expect(response.data.users.data[0]).toHaveProperty("id");
//     expect(response.data.users.data[0]).toHaveProperty("email");
//   });

//   //Query: Fetch single user
//   test("Fetch user by ID", async () => {
//     const query = `
//       query($id: ID!) {
//         user(id: $id) {
//           id
//           name
//           email
//         }
//       }
//     `;
//     const response = await graphqlRequest(query, { id: 1 });
//     expect(response.data.user).toHaveProperty("id", "1");
//   });

//   // Query: Fetch albums
//   test("Fetch albums", async () => {
//     const query = `
//       query {
//         albums {
//           data {
//             id
//             title
//             user {
//               id
//               name
//             }
//           }
//         }
//       }
//     `;
//     const response = await graphqlRequest(query);
//     expect(response.data.albums.data.length).toBeGreaterThan(0);
//   });

//   // Mutation: Create album (simulated)
//   test("Create album (simulation)", async () => {
//     const mutation = `
//       mutation($input: CreateAlbumInput!) {
//         createAlbum(input: $input) {
//           id
//           title
//         }
//       }
//     `;
//     const variables = { input: { title: "Test Album", userId: 1 } };
//     const response = await graphqlRequest(mutation, variables);
//     expect(response.data.createAlbum).toHaveProperty("id");
//     expect(response.data.createAlbum.title).toBe("Test Album");
//   });

//   //Error handling
//   test("Error on invalid user ID", async () => {
//     const query = `
//       query($id: ID!) {
//         user(id: $id) {
//           id
//           name
//         }
//       }
//     `;
//     const response = await graphqlRequest(query, { id: "999999" });
//     expect(response.data.user).toBeNull();
//   });
// });
