import { test, expect } from '@playwright/test';

const API_URL = "https://graphqlzero.almansi.me/api";

// Helper to send GraphQL requests
async function graphqlRequest(request, query, variables = {}) {
  const res = await request.post(API_URL, {
    data: { query, variables },
    headers: { "Content-Type": "application/json" }
  });
  return await res.json();
}

test.describe("GraphQL API - Users and Albums", () => {

  // Query: Fetch all users
  test("Fetch users list", async ({ request }) => {
    const query = `
      query {
        users {
          data {
            id
            name
            email
          }
        }
      }
    `;
    const response = await graphqlRequest(request, query);
    expect(response.data.users.data.length).toBeGreaterThan(0);
    expect(response.data.users.data[0]).toHaveProperty("id");
    expect(response.data.users.data[0]).toHaveProperty("email");
  });

  // Query: Fetch single user
  test("Fetch user by ID", async ({ request }) => {
    const query = `
      query($id: ID!) {
        user(id: $id) {
          id
          name
          email
        }
      }
    `;
    const response = await graphqlRequest(request, query, { id: 1 });
    expect(response.data.user).toHaveProperty("id", "1");
  });

  // Query: Fetch albums
  test("Fetch albums", async ({ request }) => {
    const query = `
      query {
        albums {
          data {
            id
            title
            user {
              id
              name
            }
          }
        }
      }
    `;
    const response = await graphqlRequest(request, query);
    expect(response.data.albums.data.length).toBeGreaterThan(0);
  });

  // Mutation: Create album (simulation)
  test("Create album (simulation)", async ({ request }) => {
    const mutation = `
      mutation($input: CreateAlbumInput!) {
        createAlbum(input: $input) {
          id
          title
        }
      }
    `;
    const variables = { input: { title: "Test Album", userId: 1 } };
    const response = await graphqlRequest(request, mutation, variables);
    expect(response.data.createAlbum).toHaveProperty("id");
    expect(response.data.createAlbum.title).toBe("Test Album");
  });

  // Error handling
  test("Error on invalid user ID", async ({ request }) => {
    const query = `
      query($id: ID!) {
        user(id: $id) {
          id
          name
        }
      }
    `;
    const response = await graphqlRequest(request, query, { id: "999999" });
    expect(response.data.user).toBeNull();
  });
});
