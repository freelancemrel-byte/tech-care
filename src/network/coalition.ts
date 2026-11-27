import { Buffer } from "buffer";
const username = import.meta.env.VITE_USERNAME;
const password = import.meta.env.VITE_PASSWORD;

if (!username || !password) {
    throw new Error("USER_NAME or PASSWORD is missing in .env");
}

const authKey = Buffer
    .from(`${username}:${password}`)
    .toString("base64");

const headers = new Headers({
    Authorization: `Basic ${authKey}`,
});

const requestOptions: RequestInit = {
    method: "GET",
    headers,
    redirect: "follow",
};

async function fetchPatients() {
    try {
        const response = await fetch(
            "https://fedskillstest.coalitiontechnologies.workers.dev",
            requestOptions
        );

        if (!response.ok) {
            throw new Error(
                `Request failed: ${response.status} ${response.statusText}`
            );
        }

        const data = await response.json();

        console.log(data);
        return data;
    } catch (error) {
        console.error("Error:", error);
        throw error;
    }
}

export default fetchPatients;