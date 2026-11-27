import { createClient } from "tinacms/dist/client";
import { queries } from "./types.js";
export const client = createClient({ url: "http://localhost:4001/graphql", token: "f0228124a55440ac461652ec8f80a8eb6b09d06b", queries,  });
export default client;
  