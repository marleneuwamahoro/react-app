
async function saveToLocal(data) {
    try {
        const jsonData = JSON.stringify(data)

        localStorage.setItem("userPosts", jsonData)

        console.log(data)

    } catch (error) {
        console.log(error)
    }
}
export default saveToLocal

// // storage.js

// // Default export
// export default async function saveToLocal(data) {

//     try {

//         // Convert array into string
//         const convertedData = JSON.stringify(data);

//         // Save into Local Storage
//         localStorage.setItem("userPosts", convertedData);

//         console.log("Posts saved successfully!");

//     } catch (err) {

//         // Handle storage errors
//         console.error("Storage Error:", err);

//     }

// }