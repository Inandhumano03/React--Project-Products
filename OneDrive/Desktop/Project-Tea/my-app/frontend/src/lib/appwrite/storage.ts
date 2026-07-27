import { Storage } from "appwrite";

import client from "./appwrite";

const storage = new Storage(client);

export default storage;